"use client";

import * as React from "react";
import Image from "next/image";
import { Bookmark, Check, X } from "lucide-react";
import { formatLkr, type LightingProduct } from "@/data/lighting";
import { useShortlist } from "@/components/shortlist-provider";
import { cn } from "@/lib/utils";

interface ProductInspectModalProps {
  product: LightingProduct | null;
  onClose: () => void;
}

function InspectDialogContent({
  product,
  onClose,
}: {
  product: LightingProduct;
  onClose: () => void;
}) {
  const { addItem, hasItem, openDrawer } = useShortlist();
  const [dim, setDim] = React.useState(100);

  React.useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  const inList = hasItem(product.id);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={product.name}
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
    >
      <div
        aria-hidden="true"
        onClick={onClose}
        className="absolute inset-0 bg-black/65 backdrop-blur-sm"
      />
      <div className="relative z-10 flex max-h-[92dvh] w-full max-w-4xl flex-col overflow-y-auto rounded-2xl border border-border bg-card text-card-foreground shadow-2xl md:grid md:max-h-[88dvh] md:grid-cols-12 md:overflow-hidden">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close fixture inspection"
          className="absolute right-3 top-3 z-20 inline-flex size-9 items-center justify-center rounded-full border border-white/25 bg-black/70 text-white backdrop-blur-md transition-colors hover:bg-black/90 md:border-border md:bg-background/95 md:text-foreground md:hover:border-primary/50"
        >
          <X className="size-4" />
        </button>

        {/* Left Lit Stage + Separate Brightness Bar Below Photo */}
        <div className="flex shrink-0 flex-col bg-[#0d0c0b] md:col-span-6 md:min-h-0">
          <div
            className={cn(
              "relative aspect-[4/3] w-full overflow-hidden md:aspect-auto md:min-h-[380px] md:flex-1",
              product.isCutout
                ? "bg-gradient-to-b from-zinc-900 via-zinc-950 to-black"
                : "bg-[#0d0c0b]",
            )}
          >
            <Image
              src={product.image}
              alt={product.name}
              fill
              unoptimized={
                product.image.startsWith("data:") ||
                product.image.startsWith("/uploads/")
              }
              sizes="(max-width: 768px) 100vw, 50vw"
              className={cn(
                "object-contain transition-all duration-300",
                product.isCutout ? "p-6 sm:p-8" : "p-2 sm:p-3",
              )}
              style={{
                filter: `brightness(${(0.35 + (dim / 100) * 0.65).toFixed(2)})`,
              }}
            />
            {product.isCutout && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "radial-gradient(circle at 50% 45%, rgba(242,180,99,0.26), transparent 68%)",
                  opacity: dim / 100,
                }}
              />
            )}
          </div>

          <div className="border-t border-white/10 bg-[#141210] px-4 py-3 text-white sm:px-5">
            <div className="mb-1.5 flex items-center justify-between text-xs">
              <span className="font-medium text-white/90">Brightness Preview</span>
              <span className="font-mono tabular-nums text-amber-300">
                {dim}%
              </span>
            </div>
            <input
              type="range"
              min={15}
              max={100}
              value={dim}
              aria-label="Preview fixture brightness"
              onChange={(e) => setDim(Number(e.target.value))}
              className="h-2 w-full cursor-pointer accent-amber-400"
            />
          </div>
        </div>

        {/* Right Architectural Spec Sheet */}
        <div className="flex flex-col justify-between gap-5 p-5 sm:p-6 md:col-span-6 md:min-h-0 md:overflow-y-auto md:p-8">
          <div className="space-y-4">
            <p className="pr-10 text-xs font-medium text-primary">
              {product.brand}
              {product.inShowroom ? " · Available in Dharga Town" : ""}
            </p>

            <div>
              <h3 className="font-heading text-xl font-semibold tracking-tight sm:text-2xl">
                {product.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {product.description}
              </p>
            </div>

            <dl className="grid grid-cols-2 gap-3 rounded-xl border border-border bg-background/60 p-4 text-xs">
              <div>
                <dt className="text-muted-foreground">Wattage</dt>
                <dd className="mt-0.5 font-medium text-foreground">
                  {product.wattage}
                </dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Colour Temperature</dt>
                <dd className="mt-0.5 font-medium text-foreground">
                  {product.kelvin}
                </dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Ingress Rating</dt>
                <dd className="mt-0.5 font-medium text-foreground">
                  {product.ipRating}
                </dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Warranty</dt>
                <dd className="mt-0.5 font-medium text-foreground">
                  {product.warranty}
                </dd>
              </div>
              <div className="col-span-2 border-t border-border/70 pt-2">
                <dt className="text-muted-foreground">Finish &amp; Dimensions</dt>
                <dd className="mt-0.5 font-medium text-foreground">
                  {product.finish} · {product.dimensions}
                </dd>
              </div>
            </dl>

            <p className="text-xs text-muted-foreground">
              <span className="font-medium text-foreground">Recommended for:</span>{" "}
              {product.applications.join(", ")}
            </p>
          </div>

          <div className="flex flex-col items-stretch justify-between gap-4 border-t border-border pt-4 sm:flex-row sm:items-center">
            <div>
              <p className="text-xs text-muted-foreground">Showroom Price</p>
              <p className="font-mono text-xl font-semibold tabular-nums text-foreground">
                {formatLkr(product.priceLkr)}
              </p>
            </div>

            {inList ? (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  openDrawer();
                }}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-5 text-sm font-medium text-primary transition-colors hover:bg-primary/15"
              >
                <Check className="size-4" />
                View in Quote List
              </button>
            ) : (
              <button
                type="button"
                onClick={() => addItem(product)}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-primary px-5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
              >
                <Bookmark className="size-4" />
                Add to Quote List
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export function ProductInspectModal({
  product,
  onClose,
}: ProductInspectModalProps) {
  if (!product) return null;
  return (
    <InspectDialogContent
      key={product.id}
      product={product}
      onClose={onClose}
    />
  );
}
