import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Clock, MapPin, Phone } from "lucide-react";
import {
  LIGHTING_CATEGORIES,
  SHOWROOM_INFO,
  type LightingCategory,
  type ShowroomInfo,
} from "@/data/lighting";

export function SiteFooter({
  categories = LIGHTING_CATEGORIES,
  showroom = SHOWROOM_INFO,
}: {
  categories?: LightingCategory[];
  showroom?: ShowroomInfo;
}) {
  return (
    <footer className="border-t border-border/80 bg-secondary/55 text-foreground">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Summary */}
          <div className="space-y-4 lg:col-span-4">
            <div>
              <Link
                href="/"
                className="font-heading text-2xl font-bold tracking-tight text-foreground"
              >
                {showroom.brandName}
              </Link>
              <p className="mt-1 text-xs font-medium text-primary">
                {showroom.tagline}
              </p>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
              Curating chandeliers, house LED systems, designer light shades,
              kitchen task luminaires, mirror vanity lights, and coastal-rated
              garden lighting in {showroom.town}, {showroom.country}.
            </p>
          </div>

          {/* Navigation */}
          <div className="space-y-3 lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Showroom
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  href="/"
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  Home Showcase
                </Link>
              </li>
              <li>
                <Link
                  href="/shop"
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  Shop Collection
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  About Final Touch
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  Contact & Visit
                </Link>
              </li>
            </ul>
          </div>

          {/* Lighting Categories */}
          <div className="space-y-3 lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Lighting Ranges
            </h3>
            <ul className="grid grid-cols-1 gap-2.5 text-sm">
              {categories.map((category) => (
                <li key={category.slug}>
                  <Link
                    href={`/shop?category=${category.slug}`}
                    className="inline-flex items-center gap-1.5 text-muted-foreground transition-colors hover:text-primary"
                  >
                    <span>{category.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Dharga Town Details */}
          <div className="space-y-3.5 lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Visit {showroom.town}
            </h3>
            <div className="space-y-3 text-sm text-muted-foreground">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 size-4 shrink-0 text-primary" />
                <div>
                  <p className="font-medium text-foreground">
                    {showroom.addressLine1}
                  </p>
                  <p className="text-xs">{showroom.addressLine2}</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Clock className="mt-0.5 size-4 shrink-0 text-primary" />
                <div className="space-y-0.5 text-xs">
                  {showroom.hours.map((slot) => (
                    <p key={slot.days}>
                      <span className="text-foreground">{slot.days}:</span>{" "}
                      {slot.time}
                    </p>
                  ))}
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="size-4 shrink-0 text-primary" />
                <a
                  href={`tel:+${showroom.whatsappNumber}`}
                  className="font-mono text-xs text-foreground hover:text-primary"
                >
                  {showroom.phoneDisplay}
                </a>
              </div>
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 pt-1 text-xs font-medium text-primary hover:underline"
              >
                <span>Request site lighting consultation</span>
                <ArrowUpRight className="size-3.5" />
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-border/70 pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <p>© 2026 Final Touch Lighting · Dharga Town, Sri Lanka.</p>
          <div className="flex flex-wrap items-center gap-1.5">
            <span>Designed and developed by</span>
            <a
              href="https://www.evliqlabs.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="EvliqLabs (www.evliqlabs.com)"
              className="inline-flex cursor-pointer items-center rounded-sm outline-none transition-opacity hover:opacity-75 focus-visible:ring-2 focus-visible:ring-ring"
            >
              <Image
                src="/images/evliqlabs-logo.png"
                alt="EvliqLabs"
                width={1850}
                height={405}
                className="h-3.5 w-auto translate-y-[0.5px]"
              />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
