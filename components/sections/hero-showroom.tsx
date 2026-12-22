"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PendantLampRail from "@/components/ui/pendant-lamp-rail";
import { HERO_PENDANT_LAMPS } from "@/data/lighting";

export function HeroShowroom() {
  return (
    <section className="dark relative overflow-hidden bg-[#0b0a09] pt-5 text-foreground sm:pt-8">
      {/* Bold Hero Brand Title above the Pendant Rail */}
      <header className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-4 text-center">
        <p className="font-mono text-[11px] font-medium uppercase tracking-[0.26em] text-primary">
          Dharga Town, Sri Lanka
        </p>
        <h1 className="mt-1.5 font-serif text-5xl font-semibold tracking-tight text-foreground sm:text-6xl lg:text-[68px] lg:leading-[1.02]">
          Final Touch
        </h1>
        <p className="mt-1.5 text-sm font-medium text-muted-foreground sm:text-base">
          Architectural &amp; Home Lighting
        </p>
      </header>

      {/* Interactive 21st.dev PendantLampRail Hero inside dark showroom stage */}
      <div className="relative z-10 mx-auto max-w-7xl">
        <PendantLampRail
          items={HERO_PENDANT_LAMPS}
          caption="Brush along the track to light a pendant, slide it along, or lift to dim."
          autoplay
          interval={2800}
          className="bg-transparent"
          labels={{
            close: "Close",
            dimmer: "Dimmer",
            open: "Lift to dim",
          }}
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
