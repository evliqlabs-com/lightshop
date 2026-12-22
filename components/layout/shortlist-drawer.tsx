"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Bookmark,
  Check,
  Copy,
  Minus,
  Plus,
  Trash2,
  X,
} from "lucide-react";
import { useShortlist } from "@/components/shortlist-provider";
import { formatLkr, SHOWROOM_INFO, type ShowroomInfo } from "@/data/lighting";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";

export function ShortlistDrawer({
  showroom = SHOWROOM_INFO,
}: {
  showroom?: ShowroomInfo;
}) {
  const {
    items,
    isOpen,
    closeDrawer,
    updateQuantity,
    removeItem,
    clearItems,
    totalCount,
    totalEstimateLkr,
  } = useShortlist();
  const [copied, setCopied] = React.useState(false);

  React.useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeDrawer();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, closeDrawer]);

  if (!isOpen) return null;

  const scheduleSummary = items
    .map(
      (entry, index) =>
        `${index + 1}. ${entry.product.name} (${entry.product.brand}) × ${entry.quantity} — ${formatLkr(entry.product.priceLkr * entry.quantity)}`,
    )
    .join("\n");

  const whatsappText = encodeURIComponent(
    `Hello ${showroom.brandName} (${showroom.town}),\nI would like availability and a showroom quote for the following lighting fixtures:\n\n${scheduleSummary}\n\nEstimated Total: ${formatLkr(totalEstimateLkr)}`,
  );

  const handleCopy = async () => {
    if (!items.length) return;
    try {
      await navigator.clipboard.writeText(
        `${showroom.brandName} — Lighting Quote List\n${scheduleSummary}\n\nEstimated Total: ${formatLkr(totalEstimateLkr)}`,
      );
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Lighting Quote Shortlist"
      className="fixed inset-0 z-50 flex justify-end"
    >
      <div
        aria-hidden="true"
        onClick={closeDrawer}
        className="absolute inset-0 bg-background/75 backdrop-blur-sm transition-opacity"
      />
      <aside className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-border bg-card text-card-foreground shadow-2xl">
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <div>
            <p className="text-xs font-medium text-primary">
              Final Touch · Dharga Town
            </p>
            <h2 className="font-heading text-xl font-semibold tracking-tight">
              Showroom Quote List ({totalCount})
            </h2>
          </div>
          <button
            type="button"
            onClick={closeDrawer}
            aria-label="Close shortlist drawer"
            className="inline-flex size-8 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:text-foreground"
          >
            <X className="size-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center gap-3 text-center">
              <div className="flex size-12 items-center justify-center rounded-full border border-border bg-background text-primary">
                <Bookmark className="size-5" />
              </div>
              <div className="space-y-1">
                <p className="text-sm font-medium text-foreground">
                  Your lighting schedule is empty
                </p>
                <p className="max-w-xs text-xs leading-relaxed text-muted-foreground">
                  Browse chandeliers, LEDs, kitchen bars, mirror halos, and
                  garden bollards in our shop to build a quick showroom estimate.
                </p>
              </div>
              <Link
                href="/shop"
                onClick={closeDrawer}
                className="mt-2 inline-flex items-center rounded-full bg-primary px-4 py-2 text-xs font-medium text-primary-foreground transition-opacity hover:opacity-90"
              >
                Explore Lighting Catalog
              </Link>
            </div>
          ) : (
            <ul className="space-y-3">
              {items.map(({ product, quantity }) => (
                <li
                  key={product.id}
                  className="flex gap-3 rounded-2xl border border-border/80 bg-background/60 p-3"
                >
                  <div className="relative size-18 shrink-0 overflow-hidden rounded-xl bg-muted">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      unoptimized={
                        product.image.startsWith("data:") ||
                        product.image.startsWith("/uploads/")
                      }
                      sizes="72px"
                      className={product.isCutout ? "object-contain p-1.5" : "object-cover"}
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <p className="line-clamp-2 text-sm font-medium leading-snug text-foreground">
                        {product.name}
                      </p>
                      <button
                        type="button"
                        onClick={() => removeItem(product.id)}
                        aria-label={`Remove ${product.name}`}
                        className="text-muted-foreground transition-colors hover:text-destructive"
                      >
                        <Trash2 className="size-3.5" />
                      </button>
                    </div>
                    <p className="mt-0.5 font-mono text-[11px] text-muted-foreground">
                      {product.brand} · {product.wattage}
                    </p>
                    <div className="mt-2.5 flex items-center justify-between">
                      <div className="inline-flex items-center rounded-full border border-border bg-card">
                        <button
                          type="button"
                          onClick={() => updateQuantity(product.id, quantity - 1)}
                          aria-label={`Decrease quantity for ${product.name}`}
                          className="flex size-7 items-center justify-center text-muted-foreground hover:text-foreground"
                        >
                          <Minus className="size-3" />
                        </button>
                        <span className="min-w-6 text-center font-mono text-xs tabular-nums">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(product.id, quantity + 1)}
                          aria-label={`Increase quantity for ${product.name}`}
                          className="flex size-7 items-center justify-center text-muted-foreground hover:text-foreground"
                        >
                          <Plus className="size-3" />
                        </button>
                      </div>
                      <span className="font-mono text-xs font-medium tabular-nums text-foreground">
                        {formatLkr(product.priceLkr * quantity)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="space-y-3 border-t border-border bg-background/50 px-5 py-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Estimated Showroom Total</span>
              <span className="font-mono text-base font-semibold tabular-nums text-foreground">
                {formatLkr(totalEstimateLkr)}
              </span>
            </div>
            <p className="text-[11px] text-muted-foreground">
              Demo guide pricing. Visit Final Touch in Dharga Town for whole-house
              project discounts &amp; contractor packages.
            </p>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex h-10 items-center justify-center gap-1.5 rounded-full border border-border bg-card px-3 text-xs font-medium text-foreground transition-colors hover:border-primary/50"
              >
                {copied ? (
                  <>
                    <Check className="size-3.5 text-primary" />
                    Copied List
                  </>
                ) : (
                  <>
                    <Copy className="size-3.5" />
                    Copy Schedule
                  </>
                )}
              </button>
              <a
                href={`https://wa.me/${showroom.whatsappNumber}?text=${whatsappText}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center justify-center gap-1.5 rounded-full bg-[#188C43] px-3 text-xs font-medium text-white shadow-xs transition-colors hover:bg-[#147638]"
              >
                <WhatsAppIcon className="size-3.5 shrink-0" />
                WhatsApp Quote
              </a>
            </div>
            <button
              type="button"
              onClick={clearItems}
              className="w-full text-center text-[11px] text-muted-foreground transition-colors hover:text-foreground"
            >
              Clear quote list
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
