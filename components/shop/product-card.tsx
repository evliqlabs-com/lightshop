"use client";

import * as React from "react";
import Image from "next/image";
import { Bookmark, Check, Eye } from "lucide-react";
import { formatLkr, type LightingProduct } from "@/data/lighting";
import { useShortlist } from "@/components/shortlist-provider";
import { cn } from "@/lib/utils";

interface ProductCardProps {
  product: LightingProduct;
  onInspect: (product: LightingProduct) => void;
}

export function ProductCard({ product, onInspect }: ProductCardProps) {
  const { addItem, hasItem, openDrawer } = useShortlist();
  const [justAdded, setJustAdded] = React.useState(false);
  const inList = hasItem(product.id);

  const handleAdd = () => {
    addItem(product);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1400);
  };

  return (
    <article className="group flex min-w-0 flex-col overflow-hidden rounded-xl border border-border/80 bg-card transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-lg sm:rounded-2xl">
      {/* Compact Photo Stage */}
      <div
        onClick={() => onInspect(product)}
        className={cn(
          "relative aspect-[4/3] cursor-pointer overflow-hidden border-b border-border/60",
          product.isCutout
            ? "bg-gradient-to-b from-zinc-900 via-zinc-950 to-black"
            : "bg-muted",
        )}
      >
        {product.isCutout && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(242,180,99,0.24),transparent_68%)]"
          />
        )}
        <Image
          src={product.image}
          alt={product.name}
          fill
          unoptimized={
            product.image.startsWith("data:") ||
            product.image.startsWith("/uploads/")
          }
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 33vw"
          className={cn(
            "transition-transform duration-700 group-hover:scale-105",
            product.isCutout
              ? "object-contain p-3 drop-shadow-[0_10px_20px_rgba(0,0,0,0.6)] sm:p-5"
              : "object-cover",
          )}
        />

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onInspect(product);
          }}
          aria-label={`Quick inspect ${product.name}`}
          className="absolute right-3 bottom-3 hidden items-center gap-1.5 rounded-full bg-black/75 px-3 py-1.5 text-[11px] font-medium text-white opacity-0 backdrop-blur-md transition-opacity duration-200 sm:inline-flex sm:group-hover:opacity-100 focus-visible:opacity-100"
        >
          <Eye className="size-3.5" />
          Quick Inspect
        </button>
      </div>

      {/* Compact Details on Mobile, Full Details on >= sm */}
      <div className="flex flex-1 flex-col justify-between gap-2.5 p-3 sm:gap-4 sm:p-5">
        <div className="space-y-1 sm:space-y-1.5">
          <div className="flex items-center justify-between gap-1.5 text-[11px] text-muted-foreground sm:text-xs">
            <span className="truncate font-medium text-primary">
              {product.brand}
            </span>
            <span className="hidden font-mono text-[11px] sm:inline">
              {product.wattage} · {product.ipRating}
            </span>
          </div>

          <h3 className="line-clamp-2 font-sans text-sm font-semibold leading-snug tracking-tight text-foreground sm:text-base">
            <button
              type="button"
              onClick={() => onInspect(product)}
              className="text-left transition-colors hover:text-primary outline-none"
            >
              {product.name}
            </button>
          </h3>

          <p className="hidden text-xs leading-relaxed text-muted-foreground sm:line-clamp-2 sm:block">
            {product.description}
          </p>
        </div>

        <div className="flex flex-col gap-2 border-t border-border/70 pt-2.5 sm:flex-row sm:items-center sm:justify-between sm:gap-3 sm:pt-3.5">
          <div className="min-w-0">
            <p className="hidden text-[11px] text-muted-foreground sm:block">
              {product.kelvin}
            </p>
            <p className="truncate font-mono text-xs font-semibold tabular-nums text-foreground sm:text-sm">
              {formatLkr(product.priceLkr)}
            </p>
          </div>

          {inList ? (
            <button
              type="button"
              onClick={openDrawer}
              className="inline-flex h-8 w-full items-center justify-center gap-1 rounded-full border border-primary/40 bg-primary/10 px-2.5 text-[11px] font-medium text-primary transition-colors hover:bg-primary/15 sm:h-9 sm:w-auto sm:gap-1.5 sm:px-3.5 sm:text-xs"
            >
              <Check className="size-3 sm:size-3.5" />
              <span>In Quote List</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={handleAdd}
              className="inline-flex h-8 w-full items-center justify-center gap-1 rounded-full bg-primary px-2.5 text-[11px] font-medium text-primary-foreground transition-opacity hover:opacity-90 sm:h-9 sm:w-auto sm:gap-1.5 sm:px-3.5 sm:text-xs"
            >
              {justAdded ? (
                <>
                  <Check className="size-3 sm:size-3.5" />
                  <span>Added</span>
                </>
              ) : (
                <>
                  <Bookmark className="size-3 sm:size-3.5" />
                  <span>Add to Quote</span>
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
