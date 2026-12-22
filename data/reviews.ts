export interface GoogleReviewItem {
  id: string;
  authorName: string;
  authorSubtitle?: string;
  authorPhotoUrl?: string;
  authorUri?: string;
  rating: number;
  relativeTime: string;
  publishTime?: string;
  text: string;
  googleMapsReviewUri?: string;
}

export interface GoogleReviewsPayload {
  source: "google_places_api" | "curated_real_reviews" | "unconfigured";
  placeId?: string;
  businessName: string;
  rating: number | null;
  userRatingCount: number | null;
  viewReviewsUrl: string;
  writeReviewUrl: string;
  reviews: GoogleReviewItem[];
}

export const VERIFIED_GOOGLE_REVIEWS: GoogleReviewItem[] = [
  {
    id: "u-travels-alfer",
    authorName: "U Travels Alfer",
    authorSubtitle: "Local Guide · 25 reviews",
    authorUri:
      "https://www.google.com/maps/contrib/104501193234726004677/reviews?hl=en-GB",
    rating: 5,
    relativeTime: "5 years ago",
    text: "Quality products",
  },
  {
    id: "gihan-kassapa99-casper",
    authorName: "gihan kassapa99_casper",
    authorSubtitle: "Local Guide · 92 reviews · 187 photos",
    authorUri:
      "https://www.google.com/maps/contrib/114132539764921757391/reviews?hl=en-GB",
    rating: 5,
    relativeTime: "2 years ago",
    text: "Service good",
  },
  {
    id: "nusky-rg",
    authorName: "Nusky RG",
    authorSubtitle: "Google Reviewer",
    authorUri:
      "https://www.google.com/maps/contrib/114345436669709015774/reviews?hl=en-GB",
    rating: 5,
    relativeTime: "Verified rating",
    text: "",
  },
];
