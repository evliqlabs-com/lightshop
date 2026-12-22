import {
  type GoogleReviewItem,
  type GoogleReviewsPayload,
} from "@/data/reviews";
import { readUncachedSiteStore } from "@/lib/site-store";

interface PlacesTextSearchResponse {
  places?: Array<{
    id?: string;
    displayName?: { text?: string };
    rating?: number;
    userRatingCount?: number;
    googleMapsUri?: string;
  }>;
}

interface PlacesDetailsResponse {
  id?: string;
  displayName?: { text?: string };
  rating?: number;
  userRatingCount?: number;
  googleMapsUri?: string;
  reviews?: Array<{
    name?: string;
    relativePublishTimeDescription?: string;
    publishTime?: string;
    rating?: number;
    text?: { text?: string };
    originalText?: { text?: string };
    authorAttribution?: {
      displayName?: string;
      uri?: string;
      photoUri?: string;
    };
    googleMapsUri?: string;
  }>;
}

function buildWriteReviewUrl(
  fallbackUrl: string,
  placeId?: string | null,
): string {
  const configuredPlaceId =
    placeId ||
    process.env.NEXT_PUBLIC_GOOGLE_PLACE_ID ||
    process.env.GOOGLE_PLACE_ID;
  if (configuredPlaceId) {
    return `https://search.google.com/local/writereview?placeid=${encodeURIComponent(configuredPlaceId)}`;
  }
  return fallbackUrl;
}

function sortBestReviews(reviews: GoogleReviewItem[]): GoogleReviewItem[] {
  return [...reviews].sort((a, b) => {
    if (b.rating !== a.rating) return b.rating - a.rating;
    const ta = a.publishTime ? new Date(a.publishTime).getTime() : 0;
    const tb = b.publishTime ? new Date(b.publishTime).getTime() : 0;
    return tb - ta;
  });
}

async function resolvePlaceId(
  apiKey: string,
  query: string,
): Promise<string | null> {
  if (process.env.GOOGLE_PLACE_ID) {
    return process.env.GOOGLE_PLACE_ID;
  }

  const res = await fetch("https://places.googleapis.com/v1/places:searchText", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Goog-Api-Key": apiKey,
      "X-Goog-FieldMask": "places.id,places.displayName",
    },
    body: JSON.stringify({
      textQuery: query,
      maxResultCount: 1,
    }),
    cache: "no-store",
  });

  if (!res.ok) return null;
  const data = (await res.json()) as PlacesTextSearchResponse;
  return data.places?.[0]?.id ?? null;
}

export async function fetchLiveGoogleReviews(): Promise<GoogleReviewsPayload> {
  const store = await readUncachedSiteStore();
  const apiKey = process.env.GOOGLE_PLACES_API_KEY;

  if (apiKey) {
    try {
      const query = `${store.showroom.brandName} ${store.showroom.addressLine1} ${store.showroom.country}`;
      const placeId = await resolvePlaceId(apiKey, query);
      if (placeId) {
        const res = await fetch(
          `https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}`,
          {
            headers: {
              "X-Goog-Api-Key": apiKey,
              "X-Goog-FieldMask":
                "id,displayName,rating,userRatingCount,googleMapsUri,reviews",
            },
            cache: "no-store",
          },
        );

        if (res.ok) {
          const data = (await res.json()) as PlacesDetailsResponse;
          const mapped: GoogleReviewItem[] = (data.reviews ?? [])
            .filter((r) => Boolean(r.text?.text || r.originalText?.text || r.rating))
            .map((r, index) => ({
              id: r.name ?? `google-review-${index}`,
              authorName: r.authorAttribution?.displayName ?? "Google Customer",
              authorPhotoUrl: r.authorAttribution?.photoUri,
              authorUri: r.authorAttribution?.uri,
              rating: r.rating ?? 5,
              relativeTime: r.relativePublishTimeDescription ?? "Recently",
              publishTime: r.publishTime,
              text: r.originalText?.text ?? r.text?.text ?? "",
              googleMapsReviewUri: r.googleMapsUri,
            }));

          return {
            source: "google_places_api",
            placeId: data.id ?? placeId,
            businessName: data.displayName?.text ?? store.showroom.brandName,
            rating: typeof data.rating === "number" ? data.rating : null,
            userRatingCount:
              typeof data.userRatingCount === "number"
                ? data.userRatingCount
                : null,
            viewReviewsUrl:
              data.googleMapsUri ?? store.showroom.googleReviewsUrl,
            writeReviewUrl: buildWriteReviewUrl(
              store.showroom.googleWriteReviewUrl,
              data.id ?? placeId,
            ),
            reviews: sortBestReviews(mapped),
          };
        }
      }
    } catch {
      // Fall through cleanly to store reviews
    }
  }

  if (store.reviews.length > 0) {
    const avg =
      store.reviews.reduce((sum, item) => sum + item.rating, 0) /
      store.reviews.length;
    return {
      source: "curated_real_reviews",
      businessName: store.showroom.brandName,
      rating: Number(avg.toFixed(1)),
      userRatingCount: store.reviews.length,
      viewReviewsUrl: store.showroom.googleReviewsUrl,
      writeReviewUrl: buildWriteReviewUrl(store.showroom.googleWriteReviewUrl),
      reviews: store.reviews,
    };
  }

  return {
    source: "unconfigured",
    businessName: store.showroom.brandName,
    rating: null,
    userRatingCount: null,
    viewReviewsUrl: store.showroom.googleReviewsUrl,
    writeReviewUrl: buildWriteReviewUrl(store.showroom.googleWriteReviewUrl),
    reviews: [],
  };
}
