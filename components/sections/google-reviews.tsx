"use client";

import * as React from "react";
import { ExternalLink, MessageSquarePlus, Star } from "lucide-react";
import { SHOWROOM_INFO, type ShowroomInfo } from "@/data/lighting";
import {
  VERIFIED_GOOGLE_REVIEWS,
  type GoogleReviewItem,
  type GoogleReviewsPayload,
} from "@/data/reviews";
import { cn } from "@/lib/utils";

function GoogleGMark({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className={cn("size-4 shrink-0", className)}
    >
      <path
        fill="#4285F4"
        d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.3 0 6.08-1.09 8.11-2.96l-3.88-3.05c-1.1.74-2.51 1.18-4.23 1.18-3.25 0-6-2.19-6.98-5.14H1.01v3.14C3.05 21.22 7.21 24 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.02 14.03a7.17 7.17 0 0 1 0-4.06V6.83H1.01a11.98 11.98 0 0 0 0 10.34l4.01-3.14Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.8 0 3.41.62 4.68 1.83l3.51-3.51C18.07 1.19 15.29 0 12 0 7.21 0 3.05 2.78 1.01 6.83l4.01 3.14C6 6.94 8.75 4.75 12 4.75Z"
      />
    </svg>
  );
}

function StarRow({
  rating,
  compact = false,
}: {
  rating: number;
  compact?: boolean;
}) {
  const filled = Math.round(rating);
  return (
    <div
      className="flex items-center gap-0.5"
      aria-label={`${rating} out of 5 stars`}
    >
      {Array.from({ length: 5 }).map((_, index) => (
        <Star
          key={index}
          className={cn(
            compact ? "size-2.5 sm:size-3.5" : "size-3.5",
            index < filled
              ? "fill-amber-400 text-amber-400"
              : "fill-muted text-muted",
          )}
        />
      ))}
    </div>
  );
}

interface GoogleReviewsProps {
  /** Max reviews to display (e.g. 3 on homepage, omitted on About Us to show all). */
  limit?: number;
  initialReviews?: GoogleReviewItem[];
  showroom?: ShowroomInfo;
  className?: string;
}

export function GoogleReviews({
  limit,
  initialReviews = VERIFIED_GOOGLE_REVIEWS,
  showroom = SHOWROOM_INFO,
  className,
}: GoogleReviewsProps) {
  const initialRating = React.useMemo(() => {
    if (initialReviews.length === 0) return null;
    const avg =
      initialReviews.reduce((sum, item) => sum + item.rating, 0) /
      initialReviews.length;
    return Number(avg.toFixed(1));
  }, [initialReviews]);

  const [data, setData] = React.useState<GoogleReviewsPayload>(() => ({
    source:
      initialReviews.length > 0 ? "curated_real_reviews" : "unconfigured",
    businessName: showroom.brandName,
    rating: initialRating,
    userRatingCount: initialReviews.length > 0 ? initialReviews.length : null,
    viewReviewsUrl: showroom.googleReviewsUrl,
    writeReviewUrl: showroom.googleWriteReviewUrl,
    reviews: initialReviews,
  }));

  React.useEffect(() => {
    let active = true;
    fetch("/api/reviews")
      .then((res) => (res.ok ? res.json() : null))
      .then((json: GoogleReviewsPayload | null) => {
        if (active && json && json.reviews.length > 0) {
          setData(json);
        }
      })
      .catch(() => {
        // Keep verified reviews fallback cleanly
      });
    return () => {
      active = false;
    };
  }, []);

  const visibleReviews =
    typeof limit === "number" ? data.reviews.slice(0, limit) : data.reviews;

  return (
    <section
      aria-label="Customer Google Reviews"
      className={cn(
        "border-t border-border/70 bg-secondary/25 py-12 sm:py-16 lg:py-20",
        className,
      )}
    >
      <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8">
        {/* Header Row */}
        <div className="mb-6 flex flex-col items-start justify-between gap-4 sm:mb-10 sm:gap-5 lg:flex-row lg:items-end">
          <div className="space-y-1.5">
            <p className="inline-flex items-center gap-2 text-sm font-medium text-primary">
              <GoogleGMark />
              <span>Google Reviews · Dharga Town</span>
            </p>
            <h2 className="font-heading text-2xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Trusted by homeowners &amp; builders across Sri Lanka.
            </h2>
            {data.rating !== null && data.userRatingCount !== null && (
              <div className="flex flex-wrap items-center gap-2 pt-1 text-xs text-muted-foreground sm:gap-2.5 sm:text-sm">
                <span className="font-mono font-semibold text-foreground">
                  {data.rating.toFixed(1)}
                </span>
                <StarRow rating={data.rating} />
                <span>
                  {data.source === "google_places_api"
                    ? `Based on ${data.userRatingCount} Google reviews`
                    : "Verified reviews on Google Maps"}
                </span>
              </div>
            )}
          </div>

          {/* Header actions: compact 2-up on mobile */}
          <div className="grid w-full grid-cols-2 gap-2 sm:flex sm:w-auto sm:flex-row sm:items-center sm:gap-2.5">
            <a
              href={data.writeReviewUrl}
              target="_blank"
              rel="noopener noreferrer"
              title="Share your experience — it helps us grow"
              className="inline-flex items-center justify-center gap-1.5 rounded-full bg-primary px-3 py-2.5 text-xs font-medium text-primary-foreground shadow-xs transition-opacity hover:opacity-90 sm:gap-2 sm:px-5 sm:text-sm"
            >
              <MessageSquarePlus className="size-3.5 shrink-0 sm:size-4" />
              <span className="truncate">Write a Review</span>
            </a>
            <a
              href={data.viewReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 rounded-full border border-border bg-card px-3 py-2.5 text-xs font-medium text-foreground transition-colors hover:border-primary/50 sm:gap-2 sm:px-4 sm:text-sm"
            >
              <GoogleGMark className="size-3.5 sm:size-4" />
              <span className="truncate">Read on Google</span>
              <ExternalLink className="hidden size-3.5 text-muted-foreground sm:inline" />
            </a>
          </div>
        </div>

        {/* 3 Real Google Review Cards in One Row on Mobile & Desktop */}
        <div
          className={cn(
            "grid gap-2 sm:gap-4 lg:gap-5",
            visibleReviews.length <= 3
              ? "grid-cols-3"
              : "grid-cols-2 sm:grid-cols-2 lg:grid-cols-3",
          )}
        >
          {visibleReviews.map((review) => {
            const initials = review.authorName
              .split(/[\s_]+/)
              .filter(Boolean)
              .map((part) => part[0])
              .join("")
              .slice(0, 2)
              .toUpperCase();

            return (
              <article
                key={review.id}
                className="flex min-w-0 flex-col justify-between gap-2.5 rounded-xl border border-border bg-card p-2.5 transition-colors hover:border-primary/35 sm:gap-5 sm:rounded-2xl sm:p-5 lg:p-6"
              >
                <div className="space-y-2 sm:space-y-4">
                  <div className="flex items-center justify-between gap-1 sm:gap-2">
                    <StarRow rating={review.rating} compact />
                    <span className="hidden text-xs text-muted-foreground sm:inline">
                      {review.relativeTime}
                    </span>
                  </div>

                  {review.text ? (
                    <p className="font-heading text-sm font-semibold leading-snug text-foreground sm:text-lg lg:text-xl">
                      &ldquo;{review.text}&rdquo;
                    </p>
                  ) : (
                    <p className="text-xs font-medium leading-snug text-muted-foreground sm:text-sm">
                      <span className="sm:hidden">5-star Google rating</span>
                      <span className="hidden sm:inline">
                        Rated {review.rating} out of 5 stars on Google Maps.
                      </span>
                    </p>
                  )}
                </div>

                <div className="flex items-center justify-between gap-1.5 border-t border-border/70 pt-2 sm:gap-3 sm:pt-4">
                  <div className="flex min-w-0 items-center gap-2 sm:gap-3">
                    {review.authorPhotoUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={review.authorPhotoUrl}
                        alt={review.authorName}
                        referrerPolicy="no-referrer"
                        className="hidden size-9 shrink-0 rounded-full object-cover sm:block"
                      />
                    ) : (
                      <span className="hidden size-9 shrink-0 items-center justify-center rounded-full bg-secondary font-mono text-xs font-semibold text-foreground sm:flex">
                        {initials}
                      </span>
                    )}
                    <div className="min-w-0">
                      {review.authorUri ? (
                        <a
                          href={review.authorUri}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="block truncate text-[11px] font-semibold text-foreground hover:text-primary sm:text-xs"
                        >
                          {review.authorName}
                        </a>
                      ) : (
                        <p className="truncate text-[11px] font-semibold text-foreground sm:text-xs">
                          {review.authorName}
                        </p>
                      )}
                      <p className="truncate text-[9px] text-muted-foreground sm:text-[11px]">
                        {review.authorSubtitle ?? "Verified Google Review"}
                      </p>
                    </div>
                  </div>
                  <GoogleGMark className="hidden size-4 opacity-85 sm:block" />
                </div>
              </article>
            );
          })}
        </div>

        <p className="mt-4 text-xs text-muted-foreground sm:mt-5">
          Visited Final Touch on Mathugama Road? Your Google review helps local
          families and builders discover our showroom.
        </p>
      </div>
    </section>
  );
}
