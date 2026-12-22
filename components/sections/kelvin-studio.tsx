"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface KelvinPreset {
  id: string;
  kelvin: string;
  label: string;
  mood: string;
  bestFor: string;
  tintOverlay: string;
  glowColor: string;
  badgeColor: string;
}

const KELVIN_PRESETS: KelvinPreset[] = [
  {
    id: "2700k",
    kelvin: "2700K",
    label: "Warm Amber",
    mood: "Evening warmth",
    bestFor: "Chandeliers, bedrooms, living rooms & garden walkways",
    tintOverlay: "rgba(255, 166, 77, 0.24)",
    glowColor: "rgba(255, 180, 92, 0.52)",
    badgeColor: "#F2A65A",
  },
  {
    id: "3000k",
    kelvin: "3000K",
    label: "Soft Warm White",
    mood: "Living & dining balance",
    bestFor: "Cove ceilings, wall sconces, veranda & dining shades",
    tintOverlay: "rgba(255, 206, 138, 0.16)",
    glowColor: "rgba(255, 214, 153, 0.44)",
    badgeColor: "#F5C47D",
  },
  {
    id: "4000k",
    kelvin: "4000K",
    label: "Natural Neutral",
    mood: "True-colour clarity",
    bestFor: "Kitchen islands, vanity mirrors, studies & pantries",
    tintOverlay: "rgba(248, 245, 238, 0.08)",
    glowColor: "rgba(255, 249, 235, 0.38)",
    badgeColor: "#EFE6D5",
  },
  {
    id: "6500k",
    kelvin: "6500K",
    label: "Crisp Daylight",
    mood: "High-clarity workspace",
    bestFor: "Utility rooms, garages, security floodlights & workspaces",
    tintOverlay: "rgba(186, 218, 255, 0.2)",
    glowColor: "rgba(214, 234, 255, 0.42)",
    badgeColor: "#BBD9FF",
  },
];

export function KelvinStudio() {
  const [selectedId, setSelectedId] = React.useState("2700k");
  const [dimmer, setDimmer] = React.useState(88);

  const activePreset =
    KELVIN_PRESETS.find((item) => item.id === selectedId) ?? KELVIN_PRESETS[0];

  const brightnessFactor = 0.35 + (dimmer / 100) * 0.72;

  return (
    <section className="border-b border-border/70 bg-secondary/35 py-12 sm:py-16 lg:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 sm:gap-10 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        {/* Interactive Room Preview */}
        <div className="min-w-0 lg:col-span-7">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-border bg-black shadow-lg sm:aspect-[16/10]">
            <Image
              src="/images/led-ceiling-living.jpg"
              alt="Interactive Kelvin and dimmer preview inside a modern living room"
              fill
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-cover transition-all duration-500"
              style={{
                filter: `brightness(${brightnessFactor.toFixed(2)}) saturate(${selectedId === "6500k" ? 0.92 : 1.08})`,
              }}
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 transition-all duration-500 mix-blend-soft-light"
              style={{
                background: activePreset.tintOverlay,
                opacity: dimmer / 100,
              }}
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-1/2 transition-all duration-500"
              style={{
                background: `radial-gradient(65% 75% at 50% 8%, ${activePreset.glowColor}, transparent 78%)`,
                opacity: (dimmer / 100) * 0.85,
              }}
            />

            {/* Clean bottom readout */}
            <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-2 rounded-xl bg-black/70 px-4 py-2.5 text-white backdrop-blur-md">
              <div className="flex items-center gap-2.5">
                <span
                  aria-hidden="true"
                  className="size-2.5 rounded-full"
                  style={{ backgroundColor: activePreset.badgeColor }}
                />
                <span className="text-xs font-medium">
                  {activePreset.kelvin} · {activePreset.label}
                </span>
              </div>
              <span className="font-mono text-xs tabular-nums text-white/85">
                {dimmer}%
              </span>
            </div>
          </div>
        </div>

        {/* Controls & Showroom Guidance */}
        <div className="min-w-0 space-y-5 sm:space-y-6 lg:col-span-5">
          <div className="space-y-2">
            <p className="text-sm font-medium text-primary">
              Colour Temperature Preview
            </p>
            <h2 className="font-heading text-2xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Test warmth before you wire your home.
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground">
              The same ceiling reads very differently at 2700K versus 6500K.
              Preview how amber, soft warm white, neutral, and daylight shift
              timber and stone tones—or compare real Tri-Tone LEDs in Dharga Town.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            {KELVIN_PRESETS.map((preset) => {
              const active = preset.id === selectedId;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => setSelectedId(preset.id)}
                  className={cn(
                    "flex flex-col items-start rounded-xl border p-3.5 text-left transition-all outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    active
                      ? "border-primary bg-card shadow-xs"
                      : "border-border bg-card/60 hover:border-primary/40 hover:bg-card",
                  )}
                >
                  <div className="flex w-full items-center justify-between">
                    <span className="font-mono text-xs font-semibold text-foreground">
                      {preset.kelvin}
                    </span>
                    <span
                      aria-hidden="true"
                      className="size-2.5 rounded-full border border-black/15"
                      style={{ backgroundColor: preset.badgeColor }}
                    />
                  </div>
                  <span className="mt-1 text-xs text-muted-foreground">
                    {preset.label}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="rounded-xl border border-border bg-card p-4">
            <div className="mb-2 flex items-center justify-between text-xs">
              <label
                htmlFor="kelvin-dimmer"
                className="font-medium text-foreground"
              >
                Dimmer Level
              </label>
              <span className="font-mono tabular-nums text-muted-foreground">
                {dimmer}%
              </span>
            </div>
            <input
              id="kelvin-dimmer"
              type="range"
              min={15}
              max={100}
              value={dimmer}
              onChange={(e) => setDimmer(Number(e.target.value))}
              className="h-2 w-full cursor-pointer accent-primary"
            />
            <p className="mt-2.5 text-xs text-muted-foreground">
              <span className="font-medium text-foreground">Best for:</span>{" "}
              {activePreset.bestFor}
            </p>
          </div>

          <Link
            href="/shop"
            className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
          >
            <span>Browse dimmable &amp; Tri-Tone fixtures</span>
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
