import * as React from "react";
import type { Metadata } from "next";
import { ShopCatalog } from "@/components/shop/shop-catalog";
import { BrandTicker } from "@/components/sections/brand-ticker";
import { getSiteStore } from "@/lib/site-store";

export const metadata: Metadata = {
  title: "Shop Lighting",
  description:
    "Browse chandeliers, house LEDs, pendant light shades, kitchen island bars, mirror vanity lights, and garden bollards at Final Touch, Dharga Town.",
};

function ShopFallback() {
  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-3">
      {Array.from({ length: 6 }).map((_, index) => (
        <div
          key={index}
          className="h-[250px] animate-pulse rounded-xl border border-border/70 bg-card/50 sm:h-[390px] sm:rounded-2xl"
        />
      ))}
    </div>
  );
}

export default async function ShopPage() {
  const store = await getSiteStore();

  return (
    <>
      <section className="mx-auto max-w-7xl px-4 pb-16 pt-12 sm:px-6 lg:px-8 lg:pt-16">
        <header className="mb-10 max-w-2xl space-y-2.5 border-b border-border/70 pb-8">
          <p className="text-sm font-medium text-primary">
            {store.showroom.brandName} · {store.showroom.town}
          </p>
          <h1 className="font-serif text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
            Lighting Collection
          </h1>
          <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
            Explore chandeliers, house LEDs, light shades, kitchen bars, mirror
            lights, and outdoor garden fixtures. Add items to your Quote List
            for showroom pricing and availability.
          </p>
        </header>

        <React.Suspense fallback={<ShopFallback />}>
          <ShopCatalog
            products={store.products}
            categories={store.categories}
            brands={store.brands}
          />
        </React.Suspense>
      </section>

      <BrandTicker brands={store.brands} />
    </>
  );
}
