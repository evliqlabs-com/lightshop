import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BrandTicker } from "@/components/sections/brand-ticker";
import { GoogleReviews } from "@/components/sections/google-reviews";
import { ShowroomCta } from "@/components/sections/showroom-cta";
import { BrandLogo } from "@/components/ui/brand-logos";
import { getSiteStore } from "@/lib/site-store";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Discover Final Touch in Dharga Town, Sri Lanka — our lighting showroom, authorized brand partners like Orange Electric, Philips, and OSRAM, and how we help light homes.",
};

const LIGHTING_LAYERS = [
  {
    title: "Ambient Illumination",
    subtitle: "House LEDs, Recessed Panels & Cove Strips",
    description:
      "Even, glare-free base illumination calibrated for Sri Lankan ceiling heights—using surge-protected downlights and seamless ceiling coves.",
  },
  {
    title: "Task Lighting",
    subtitle: "Kitchen Islands, Mirrors & Workspaces",
    description:
      "High-CRI linear pendants over kitchen counters, anti-fog vanity mirrors, and study illumination engineered for true colour clarity.",
  },
  {
    title: "Accent & Outdoor",
    subtitle: "Chandeliers, Light Shades & Garden Bollards",
    description:
      "Crystal chandeliers, handwoven rattan shades, fluted sconces, and monsoon-sealed IP65 pathway lights that give architecture depth after dark.",
  },
];

const SHOWROOM_STEPS = [
  {
    title: "Bring Your Floor Plan",
    detail:
      "Share your room dimensions, paint colours, or electrician wiring points at our Dharga Town showroom or on WhatsApp.",
  },
  {
    title: "Compare Fixtures Live",
    detail:
      "Switch chandeliers, shades, and LED colour temperatures on side by side so there are zero surprises after installation.",
  },
  {
    title: "Genuine Partner Stock",
    detail:
      "Every fixture comes with manufacturer-backed warranty coverage from Orange Electric, Philips, OSRAM, Kevilton, EGLO, and Panasonic.",
  },
];

export default async function AboutPage() {
  const store = await getSiteStore();

  return (
    <>
      {/* Hero Intro */}
      <section className="mx-auto max-w-7xl px-4 pb-16 pt-12 sm:px-6 lg:px-8 lg:pt-20">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="min-w-0 space-y-5 lg:col-span-6">
            <p className="text-sm font-medium text-primary">
              About {store.showroom.brandName} · {store.showroom.town},{" "}
              {store.showroom.country}
            </p>

            <h1 className="font-heading text-3xl font-bold leading-[1.08] tracking-tight text-foreground sm:text-5xl">
              Lighting is the final touch that turns a house into home.
            </h1>

            <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
              Based in {store.showroom.town}, {store.showroom.country},{" "}
              <strong className="font-medium text-foreground">
                {store.showroom.brandName}
              </strong>{" "}
              was built so homeowners, architects, and builders along our coastal
              belt can experience chandeliers, house LEDs, kitchen bars, mirror
              lights, and outdoor garden fixtures switched on side by side.
            </p>

            <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
              Whether you are finishing a family residence in{" "}
              {store.showroom.town}, upgrading a kitchen in Aluthgama, or
              illuminating a villa garden in Bentota or Beruwala, we pair
              lasting design with Sri Lankan grid protection and coastal weather
              durability.
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
              >
                <span>Explore Collections</span>
                <ArrowRight className="size-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-3 text-sm font-medium text-foreground transition-colors hover:border-primary/50"
              >
                <span>Visit Our Showroom</span>
              </Link>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-6">
            <div className="relative mx-auto aspect-[4/5] w-full max-w-lg overflow-hidden rounded-2xl border border-border bg-card shadow-sm lg:ml-auto">
              <Image
                src="/images/final-touch-showroom.jpg"
                alt="Final Touch lighting showroom exterior in Dharga Town, Sri Lanka"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 512px"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <BrandTicker brands={store.brands} />

      {/* 3 Layers of Light */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mb-10 max-w-2xl space-y-1.5">
          <p className="text-sm font-medium text-primary">How We Light Homes</p>
          <h2 className="font-heading text-2xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Three balanced layers across every space.
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {LIGHTING_LAYERS.map((layer) => (
            <div
              key={layer.title}
              className="rounded-2xl border border-border bg-card p-6"
            >
              <p className="text-xs font-medium text-primary">{layer.title}</p>
              <h3 className="mt-1 font-heading text-lg font-semibold text-foreground sm:text-xl">
                {layer.subtitle}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                {layer.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Brand Partner Directory */}
      <section className="border-y border-border/70 bg-secondary/35 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="space-y-1.5">
              <p className="text-sm font-medium text-primary">
                Manufacturing Partners
              </p>
              <h2 className="font-heading text-2xl font-semibold tracking-tight text-foreground sm:text-4xl">
                Brands we supply &amp; warrant.
              </h2>
            </div>
            <p className="max-w-md text-sm text-muted-foreground">
              Led by trusted Sri Lankan leaders like Orange Electric and
              Kevilton alongside Philips, OSRAM, Opple, Panasonic, and EGLO.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {store.brands.map((brand) => (
              <div
                key={brand.id}
                className="flex flex-col justify-between rounded-2xl border border-border bg-card p-5"
              >
                <div>
                  <div className="mb-3">
                    <BrandLogo
                      brandId={brand.id}
                      brandName={brand.name}
                      logoUrl={brand.logoUrl}
                      className="h-7"
                    />
                  </div>
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    {brand.specialty}
                  </p>
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-border/60 pt-3 text-[11px] text-muted-foreground">
                  <span className="font-medium text-foreground">
                    {brand.origin}
                  </span>
                  <span>{brand.warranty}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Showroom Process */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mb-10 space-y-1.5">
          <p className="text-sm font-medium text-primary">
            Visit {store.showroom.town}
          </p>
          <h2 className="font-heading text-2xl font-semibold tracking-tight text-foreground sm:text-4xl">
            From ceiling wiring to final switch-on.
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {SHOWROOM_STEPS.map((item, idx) => (
            <div
              key={item.title}
              className="rounded-2xl border border-border bg-card p-6"
            >
              <span className="font-mono text-xs text-primary">
                0{idx + 1}
              </span>
              <h3 className="mt-2 font-heading text-lg font-semibold text-foreground sm:text-xl">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      <GoogleReviews initialReviews={store.reviews} showroom={store.showroom} />

      <ShowroomCta showroom={store.showroom} />
    </>
  );
}
