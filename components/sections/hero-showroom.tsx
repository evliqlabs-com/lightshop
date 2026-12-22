"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PendantLampRail, {
  type PendantLamp,
} from "@/components/ui/pendant-lamp-rail";
import { HERO_PENDANT_LAMPS } from "@/data/lighting";

export function HeroShowroom({
  items = HERO_PENDANT_LAMPS,
  brandName = "Final Touch",
}: {
  items?: PendantLamp[];
  brandName?: string;
}) {
  return (
    <section className="dark relative w-full overflow-hidden bg-[#0b0a09] text-foreground">
      {/* Subtle warm ceiling-wash aura behind the hero showcase */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(65%_55%_at_50%_62%,rgba(242,180,99,0.08),transparent_70%)]"
      />

      {/* Full-bleed 100% width PendantLampRail Hero starting cleanly from the top ceiling line */}
      <div className="relative z-10 w-full">
        <PendantLampRail
          items={items}
          caption="Brush along the track to light a pendant, or slide it along."
          autoplay
          interval={2800}
          enableDetail={false}
          className="bg-transparent [&_[data-stage]]:mt-0"
          showcaseSlot={
            <header className="mx-auto flex max-w-4xl flex-col items-center">
              <h1 className="bg-gradient-to-b from-[#FFFDF8] via-[#F6DDB0] to-[#C88E4B] bg-clip-text font-serif text-5xl font-semibold tracking-tight text-transparent drop-shadow-[0_4px_28px_rgba(242,180,99,0.25)] sm:text-6xl lg:text-[74px] lg:leading-[1.02]">
                {brandName}
              </h1>
              <div className="mt-2 flex items-center gap-2.5 sm:gap-3.5">
                <span
                  aria-hidden="true"
                  className="h-px w-7 bg-gradient-to-r from-transparent to-primary/75 sm:w-12"
                />
                <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-amber-100/75 sm:text-xs">
                  Architectural &amp; Home Lighting
                </p>
                <span
                  aria-hidden="true"
                  className="h-px w-7 bg-gradient-to-l from-transparent to-primary/75 sm:w-12"
                />
              </div>
            </header>
          }
          action={
            <div className="flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-2.5 text-sm font-medium text-primary-foreground shadow-sm transition-all hover:-translate-y-px hover:opacity-95 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                <span>Shop Lighting</span>
                <ArrowRight className="size-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-white/40 hover:bg-white/5 focus-visible:ring-2 focus-visible:ring-ring"
              >
                <span>Visit Showroom</span>
              </Link>
            </div>
          }
        />
      </div>
    </section>
  );
}
