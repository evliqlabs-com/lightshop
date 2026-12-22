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
  const [dim, setDim] = React.useState(90);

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
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
      />
      <div className="relative z-10 grid max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-border bg-card text-card-foreground shadow-2xl md:grid-cols-12">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close fixture inspection"
          className="absolute right-4 top-4 z-20 inline-flex size-9 items-center justify-center rounded-full border border-border bg-background/90 text-foreground transition-colors hover:border-primary/50"
        >
          <X className="size-4" />
        </button>

        {/* Left Lit Stage */}
        <div
          className={cn(
            "relative flex min-h-[230px] items-center justify-center overflow-hidden sm:min-h-[280px] md:col-span-6 md:min-h-[440px]",
            product.isCutout
              ? "bg-gradient-to-b from-zinc-900 via-zinc-950 to-black"
              : "bg-black",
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
              "transition-all duration-300",
              product.isCutout ? "object-contain p-8" : "object-cover",
            )}
            style={{
              filter: `brightness(${(0.35 + (dim / 100) * 0.72).toFixed(2)})`,
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at 50% 45%, rgba(242,180,99,0.28), transparent 70%)",
              opacity: dim / 100,
            }}
          />
          <div className="absolute inset-x-4 bottom-4 rounded-xl border border-white/15 bg-black/75 px-4 py-3 text-white backdrop-blur-md">
            <div className="mb-1.5 flex items-center justify-between text-xs">
              <span className="font-medium">Brightness Preview</span>
              <span className="font-mono tabular-nums">{dim}%</span>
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
        <div className="flex flex-col justify-between gap-6 p-6 md:col-span-6 md:p-8">
          <div className="space-y-4">
            <p className="text-xs font-medium text-primary">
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

          <div className="flex flex-col items-stretch justify-between gap-4 border-t border-border pt-5 sm:flex-row sm:items-center">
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
                className="inline-flex h-11 items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-5 text-sm font-medium text-primary transition-colors hover:bg-primary/15"
              >
                <Check className="size-4" />
                View in Quote List
              </button>
            ) : (
              <button
                type="button"
                onClick={() => addItem(product)}
                className="inline-flex h-11 items-center gap-2 rounded-full bg-primary px-5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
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
