import {
  VERIFIED_GOOGLE_REVIEWS,
  type GoogleReviewItem,
  type GoogleReviewsPayload,
} from "@/data/reviews";
import { SHOWROOM_INFO } from "@/data/lighting";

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

function buildWriteReviewUrl(placeId?: string | null): string {
  const configuredPlaceId =
    placeId || process.env.NEXT_PUBLIC_GOOGLE_PLACE_ID || process.env.GOOGLE_PLACE_ID;
  if (configuredPlaceId) {
    return `https://search.google.com/local/writereview?placeid=${encodeURIComponent(configuredPlaceId)}`;
  }
  return SHOWROOM_INFO.googleWriteReviewUrl;
}

function sortBestReviews(reviews: GoogleReviewItem[]): GoogleReviewItem[] {
  return [...reviews].sort((a, b) => {
    if (b.rating !== a.rating) return b.rating - a.rating;
    const ta = a.publishTime ? new Date(a.publishTime).getTime() : 0;
    const tb = b.publishTime ? new Date(b.publishTime).getTime() : 0;
    return tb - ta;
  });
}

async function resolvePlaceId(apiKey: string): Promise<string | null> {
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
      textQuery: "Final Touch Mathugama Road Dharga Town Sri Lanka",
      maxResultCount: 1,
    }),
    cache: "no-store",
  });

  if (!res.ok) return null;
  const data = (await res.json()) as PlacesTextSearchResponse;
  return data.places?.[0]?.id ?? null;
}

export async function fetchLiveGoogleReviews(): Promise<GoogleReviewsPayload> {
  const apiKey = process.env.GOOGLE_PLACES_API_KEY;

  if (apiKey) {
    try {
      const placeId = await resolvePlaceId(apiKey);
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
            businessName: data.displayName?.text ?? "Final Touch",
            rating: typeof data.rating === "number" ? data.rating : null,
            userRatingCount:
              typeof data.userRatingCount === "number"
                ? data.userRatingCount
                : null,
            viewReviewsUrl:
              data.googleMapsUri ?? SHOWROOM_INFO.googleReviewsUrl,
            writeReviewUrl: buildWriteReviewUrl(data.id ?? placeId),
            reviews: sortBestReviews(mapped),
          };
        }
      }
    } catch {
      // Fall through cleanly to verified fallback or unconfigured state
    }
  }

  if (VERIFIED_GOOGLE_REVIEWS.length > 0) {
    const avg =
      VERIFIED_GOOGLE_REVIEWS.reduce((sum, item) => sum + item.rating, 0) /
      VERIFIED_GOOGLE_REVIEWS.length;
    return {
      source: "curated_real_reviews",
      businessName: "Final Touch",
      rating: Number(avg.toFixed(1)),
      userRatingCount: VERIFIED_GOOGLE_REVIEWS.length,
      viewReviewsUrl: SHOWROOM_INFO.googleReviewsUrl,
      writeReviewUrl: buildWriteReviewUrl(),
      reviews: VERIFIED_GOOGLE_REVIEWS,
    };
  }

  return {
    source: "unconfigured",
    businessName: "Final Touch",
    rating: null,
    userRatingCount: null,
    viewReviewsUrl: SHOWROOM_INFO.googleReviewsUrl,
    writeReviewUrl: buildWriteReviewUrl(),
    reviews: [],
  };
}
