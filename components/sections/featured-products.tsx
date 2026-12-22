"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { LIGHTING_PRODUCTS, type LightingProduct } from "@/data/lighting";
import { ProductCard } from "@/components/shop/product-card";
import { ProductInspectModal } from "@/components/shop/product-inspect-modal";

export function FeaturedProducts({
  products = LIGHTING_PRODUCTS,
}: {
  products?: LightingProduct[];
}) {
  const [inspecting, setInspecting] = React.useState<LightingProduct | null>(
    null,
  );

  const featured = React.useMemo(() => {
    const marked = products.filter((item) => item.featured);
    if (marked.length > 0) return marked.slice(0, 6);
    return products.slice(0, 6);
  }, [products]);

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-24">
      <div className="mb-7 flex flex-col items-start justify-between gap-4 sm:mb-10 sm:flex-row sm:items-end">
        <div className="space-y-1.5">
          <p className="text-sm font-medium text-primary">
            Showroom Highlights
          </p>
          <h2 className="font-serif text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Signature fixtures stocked in Dharga Town.
          </h2>
        </div>
        <Link
          href="/shop"
          className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-primary/50"
        >
          <span>View Full Catalog ({products.length})</span>
          <ArrowRight className="size-4 text-primary" />
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-3">
        {featured.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onInspect={setInspecting}
          />
        ))}
      </div>

      <ProductInspectModal
        product={inspecting}
        onClose={() => setInspecting(null)}
      />
    </section>
  );
}
