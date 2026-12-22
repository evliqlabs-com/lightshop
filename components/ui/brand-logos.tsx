import * as React from "react";
import { cn } from "@/lib/utils";

export function BrandLogo({
  brandId,
  brandName,
  logoUrl,
  className,
}: {
  brandId: string;
  brandName?: string;
  logoUrl?: string;
  className?: string;
}) {
  const baseClass = cn(
    "h-8 w-auto select-none transition-all duration-300",
    className,
  );

  if (logoUrl) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={logoUrl}
        alt={brandName ?? brandId}
        className={cn("h-8 w-auto max-w-[160px] object-contain select-none", className)}
      />
    );
  }

  switch (brandId) {
    case "orange":
      return (
        <svg
          role="img"
          aria-label="Orange Electric"
          viewBox="0 0 185 40"
          className={baseClass}
          fill="none"
        >
          <circle cx="18" cy="20" r="12" fill="#F36F21" />
          <circle cx="18" cy="20" r="5" fill="#FAF8F4" />
          <text
            x="38"
            y="24"
            fill="#1B1917"
            fontFamily="system-ui, -apple-system, sans-serif"
            fontWeight="800"
            fontSize="19"
            letterSpacing="0.06em"
          >
            ORANGE
          </text>
          <text
            x="39"
            y="34"
            fill="#F36F21"
            fontFamily="system-ui, -apple-system, sans-serif"
            fontWeight="700"
            fontSize="7.5"
            letterSpacing="0.28em"
          >
            ELECTRIC
          </text>
        </svg>
      );

    case "philips":
      return (
        <svg
          role="img"
          aria-label="Philips"
          viewBox="0 0 165 40"
          className={baseClass}
          fill="none"
        >
          <path
            d="M12 7h14a3 3 0 0 1 3 3v11c0 6.8-10 11.8-10 11.8S9 27.8 9 21V10a3 3 0 0 1 3-3Z"
            fill="#0B5ED7"
          />
          <circle cx="19" cy="17" r="4" fill="#FAF8F4" />
          <path d="M10 23.5c5.5-2 12.5-2 18 0" stroke="#FAF8F4" strokeWidth="1.8" />
          <text
            x="38"
            y="26"
            fill="#0B5ED7"
            fontFamily="system-ui, -apple-system, sans-serif"
            fontWeight="900"
            fontSize="20"
            letterSpacing="0.08em"
          >
            PHILIPS
          </text>
        </svg>
      );

    case "osram":
      return (
        <svg
          role="img"
          aria-label="OSRAM"
          viewBox="0 0 162 40"
          className={baseClass}
          fill="none"
        >
          <circle cx="17" cy="20" r="7" fill="#FF6600" />
          <path
            d="M17 6v4M17 30v4M3 20h4M27 20h4M7.2 10.2l2.8 2.8M24 27l2.8 2.8M26.8 10.2 24 13M10 27l-2.8 2.8"
            stroke="#FF6600"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <text
            x="39"
            y="26.5"
            fill="#1B1917"
            fontFamily="system-ui, -apple-system, sans-serif"
            fontWeight="800"
            fontSize="20"
            letterSpacing="0.1em"
          >
            OSRAM
          </text>
        </svg>
      );

    case "kevilton":
      return (
        <svg
          role="img"
          aria-label="Kevilton"
          viewBox="0 0 175 40"
          className={baseClass}
          fill="none"
        >
          <path
            d="M10 31V9h4v9.5L23.5 9h5l-9.5 10.2L29 31h-5.2l-8.2-9.2-1.6 1.7V31h-4Z"
            fill="#C2410C"
          />
          <text
            x="36"
            y="26"
            fill="#1B1917"
            fontFamily="system-ui, -apple-system, sans-serif"
            fontWeight="800"
            fontSize="18.5"
            letterSpacing="0.08em"
          >
            KEVILTON
          </text>
        </svg>
      );

    case "opple":
      return (
        <svg
          role="img"
          aria-label="OPPLE"
          viewBox="0 0 155 40"
          className={baseClass}
          fill="none"
        >
          <circle
            cx="17"
            cy="20"
            r="9.5"
            stroke="#005BAC"
            strokeWidth="3.5"
          />
          <circle cx="17" cy="20" r="3.2" fill="#F59E0B" />
          <text
            x="35"
            y="26.5"
            fill="#005BAC"
            fontFamily="system-ui, -apple-system, sans-serif"
            fontWeight="800"
            fontSize="20"
            letterSpacing="0.08em"
          >
            OPPLE
          </text>
        </svg>
      );

    case "eglo":
      return (
        <svg
          role="img"
          aria-label="EGLO"
          viewBox="0 0 132 40"
          className={baseClass}
          fill="none"
        >
          <rect
            x="4"
            y="6"
            width="116"
            height="28"
            rx="2"
            stroke="#1B1917"
            strokeWidth="2.4"
          />
          <text
            x="62"
            y="26.5"
            textAnchor="middle"
            fill="#1B1917"
            fontFamily="system-ui, -apple-system, sans-serif"
            fontWeight="900"
            fontSize="20"
            letterSpacing="0.2em"
          >
            EGLO
          </text>
        </svg>
      );

    case "panasonic":
      return (
        <svg
          role="img"
          aria-label="Panasonic"
          viewBox="0 0 175 40"
          className={baseClass}
          fill="none"
        >
          <text
            x="6"
            y="26.5"
            fill="#004098"
            fontFamily="system-ui, -apple-system, sans-serif"
            fontWeight="900"
            fontSize="22"
            letterSpacing="-0.02em"
          >
            Panasonic
          </text>
        </svg>
      );

    case "schneider":
      return (
        <svg
          role="img"
          aria-label="Schneider Electric"
          viewBox="0 0 198 40"
          className={baseClass}
          fill="none"
        >
          <text
            x="4"
            y="23"
            fill="#1E8E3E"
            fontFamily="system-ui, -apple-system, sans-serif"
            fontWeight="800"
            fontSize="19"
            letterSpacing="-0.01em"
          >
            Schneider
          </text>
          <text
            x="105"
            y="23"
            fill="#1B1917"
            fontFamily="system-ui, -apple-system, sans-serif"
            fontWeight="600"
            fontSize="16"
            letterSpacing="0.01em"
          >
            Electric
          </text>
          <rect x="4" y="28.5" width="94" height="2.4" rx="1.2" fill="#1E8E3E" />
        </svg>
      );

    default: {
      const display = (brandName || brandId).toUpperCase();
      return (
        <span
          className={cn(
            "inline-flex items-center font-sans text-lg font-extrabold tracking-[0.14em] text-foreground select-none sm:text-xl",
            className,
          )}
        >
          {display}
        </span>
      );
    }
  }
}
