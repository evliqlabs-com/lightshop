"use client";

import * as React from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { RotateCcw, Search, SlidersHorizontal } from "lucide-react";
import {
  BRAND_PARTNERS,
  LIGHTING_CATEGORIES,
  LIGHTING_PRODUCTS,
  type BrandPartner,
  type LightingCategory,
  type LightingCategorySlug,
  type LightingProduct,
} from "@/data/lighting";
import { ProductCard } from "@/components/shop/product-card";
import { ProductInspectModal } from "@/components/shop/product-inspect-modal";
import { cn } from "@/lib/utils";

type SortOption = "featured" | "price-asc" | "price-desc";

export function ShopCatalog({
  products = LIGHTING_PRODUCTS,
  categories = LIGHTING_CATEGORIES,
  brands = BRAND_PARTNERS,
}: {
  products?: LightingProduct[];
  categories?: LightingCategory[];
  brands?: BrandPartner[];
}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const urlCategory = searchParams.get("category") as
    | LightingCategorySlug
    | null;

  const selectedCategory: LightingCategorySlug | "all" =
    urlCategory && categories.some((c) => c.slug === urlCategory)
      ? urlCategory
      : "all";

  const [selectedBrand, setSelectedBrand] = React.useState<string>("all");
  const [selectedKelvin, setSelectedKelvin] = React.useState<string>("all");
  const [query, setQuery] = React.useState("");
  const [sortBy, setSortBy] = React.useState<SortOption>("featured");
  const [inspecting, setInspecting] = React.useState<LightingProduct | null>(
    null,
  );

  const handleCategoryChange = (slug: LightingCategorySlug | "all") => {
    if (slug === "all") {
      router.replace("/shop", { scroll: false });
    } else {
      router.replace(`/shop?category=${slug}`, { scroll: false });
    }
  };

  const resetFilters = () => {
    setSelectedBrand("all");
    setSelectedKelvin("all");
    setQuery("");
    setSortBy("featured");
    handleCategoryChange("all");
  };

  const activeCategoryMeta = categories.find(
    (c) => c.slug === selectedCategory,
  );

  const filteredProducts = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = products.filter((product) => {
      if (selectedCategory !== "all" && product.category !== selectedCategory) {
        return false;
      }
      if (selectedBrand !== "all" && product.brand !== selectedBrand) {
        return false;
      }
      if (selectedKelvin !== "all" && product.kelvin !== selectedKelvin) {
        return false;
      }
      if (q) {
        const haystack =
          `${product.name} ${product.brand} ${product.description} ${product.finish} ${product.applications.join(" ")}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    if (sortBy === "price-asc") {
      return [...list].sort((a, b) => a.priceLkr - b.priceLkr);
    }
    if (sortBy === "price-desc") {
      return [...list].sort((a, b) => b.priceLkr - a.priceLkr);
    }
    return list;
  }, [products, selectedCategory, selectedBrand, selectedKelvin, query, sortBy]);

  const kelvinOptions = [
    "2700K Warm",
    "3000K Warm White",
    "4000K Neutral",
    "6500K Daylight",
    "Tri-Tone CCT",
  ];

  const availableBrands = React.useMemo(
    () =>
      brands.filter((brand) =>
        products.some((p) => p.brand === brand.name),
      ),
    [brands, products],
  );

  return (
    <div className="space-y-8">
      {/* Category Pills */}
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => handleCategoryChange("all")}
          className={cn(
            "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium transition-all outline-none focus-visible:ring-2 focus-visible:ring-ring sm:text-sm",
            selectedCategory === "all"
              ? "border-primary bg-primary text-primary-foreground shadow-sm"
              : "border-border bg-card/70 text-muted-foreground hover:border-primary/40 hover:text-foreground",
          )}
        >
          <span>All Lighting</span>
          <span className="font-mono text-[11px] opacity-80">
            {products.length}
          </span>
        </button>

        {categories.map((category) => {
          const active = selectedCategory === category.slug;
          return (
            <button
              key={category.slug}
              type="button"
              onClick={() => handleCategoryChange(category.slug)}
              className={cn(
                "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium transition-all outline-none focus-visible:ring-2 focus-visible:ring-ring sm:text-sm",
                active
                  ? "border-primary bg-primary text-primary-foreground shadow-sm"
                  : "border-border bg-card/70 text-muted-foreground hover:border-primary/40 hover:text-foreground",
              )}
            >
              <span>{category.shortLabel}</span>
              <span className="font-mono text-[11px] opacity-80">
                {
                  products.filter((p) => p.category === category.slug)
                    .length
                }
              </span>
            </button>
          );
        })}
      </div>

      {/* Active Category Editorial Banner */}
      {activeCategoryMeta && (
        <div className="flex flex-col justify-between gap-4 rounded-2xl border border-border bg-card p-6 sm:flex-row sm:items-center">
          <div className="space-y-1">
            <p className="text-xs font-medium text-primary">
              {activeCategoryMeta.featuredRoom}
            </p>
            <h2 className="font-heading text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
              {activeCategoryMeta.name}
            </h2>
            <p className="max-w-2xl text-sm text-muted-foreground">
              {activeCategoryMeta.description}
            </p>
          </div>
          <span className="shrink-0 self-start font-mono text-xs text-muted-foreground sm:self-center">
            {filteredProducts.length} fixtures
          </span>
        </div>
      )}

      {/* Search & Filter Controls */}
      <div className="grid gap-3 rounded-2xl border border-border/80 bg-card/50 p-3.5 sm:p-4 sm:grid-cols-2 md:grid-cols-12">
        <div className="relative sm:col-span-2 md:col-span-5">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search chandeliers, Orange LED, mirror, rattan, IP65..."
            aria-label="Search lighting catalog"
            className="h-10 w-full rounded-xl border border-input bg-background/80 pl-10 pr-3 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:border-primary"
          />
        </div>

        <div className="md:col-span-3">
          <select
            value={selectedBrand}
            onChange={(e) => setSelectedBrand(e.target.value)}
            aria-label="Filter by manufacturer brand"
            className="h-10 w-full rounded-xl border border-input bg-background/80 px-3 text-sm text-foreground outline-none focus:border-primary"
          >
            <option value="all">All Partner Brands</option>
            {availableBrands.map((brand) => (
              <option key={brand.id} value={brand.name}>
                {brand.name}
              </option>
            ))}
          </select>
        </div>

        <div className="md:col-span-2">
          <select
            value={selectedKelvin}
            onChange={(e) => setSelectedKelvin(e.target.value)}
            aria-label="Filter by color temperature"
            className="h-10 w-full rounded-xl border border-input bg-background/80 px-3 text-sm text-foreground outline-none focus:border-primary"
          >
            <option value="all">All Color Temps</option>
            {kelvinOptions.map((kelvin) => (
              <option key={kelvin} value={kelvin}>
                {kelvin}
              </option>
            ))}
          </select>
        </div>

        <div className="md:col-span-2">
          <div className="relative flex items-center">
            <SlidersHorizontal className="pointer-events-none absolute left-3 size-3.5 text-muted-foreground" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              aria-label="Sort fixtures"
              className="h-10 w-full rounded-xl border border-input bg-background/80 pl-8 pr-3 text-sm text-foreground outline-none focus:border-primary"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low–High</option>
              <option value="price-desc">Price: High–Low</option>
            </select>
          </div>
        </div>
      </div>

      {/* Results Grid */}
      {filteredProducts.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-border bg-card/50 px-6 py-16 text-center">
          <p className="font-heading text-xl font-semibold text-foreground">
            No matching luminaires found
          </p>
          <p className="max-w-md text-sm text-muted-foreground">
            Try clearing your brand or color-temperature filters, or visit Final
            Touch in Dharga Town to order custom fixture dimensions.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-2 inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-xs font-medium text-foreground hover:border-primary/50"
          >
            <RotateCcw className="size-3.5" />
            Reset All Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-3">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onInspect={setInspecting}
            />
          ))}
        </div>
      )}

      <ProductInspectModal
        product={inspecting}
        onClose={() => setInspecting(null)}
      />
    </div>
  );
}
