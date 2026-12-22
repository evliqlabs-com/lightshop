"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import {
  ArrowDown,
  ArrowUp,
  Check,
  Download,
  ExternalLink,
  LogOut,
  Pencil,
  Plus,
  RotateCcw,
  Search,
  Star,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import {
  formatLkr,
  type BrandPartner,
  type LightingCategory,
  type LightingProduct,
  type ShowroomInfo,
} from "@/data/lighting";
import type { GoogleReviewItem } from "@/data/reviews";
import type { PendantLamp } from "@/components/ui/pendant-lamp-rail";
import type { SiteCatalogData, StorageBackend } from "@/lib/site-store";
import { ImageField } from "@/components/admin/image-field";
import { cn } from "@/lib/utils";

type AdminTab =
  | "products"
  | "categories"
  | "brands"
  | "hero"
  | "reviews"
  | "showroom";

const KELVIN_OPTIONS: LightingProduct["kelvin"][] = [
  "2700K Warm",
  "3000K Warm White",
  "4000K Neutral",
  "6500K Daylight",
  "Tri-Tone CCT",
];

const BRAND_TIERS: BrandPartner["tier"][] = [
  "Flagship Partner",
  "Authorized Distributor",
  "Architectural Line",
];

function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function moveItem<T>(list: T[], index: number, delta: -1 | 1): T[] {
  const target = index + delta;
  if (target < 0 || target >= list.length) return list;
  const copy = [...list];
  const [item] = copy.splice(index, 1);
  copy.splice(target, 0, item);
  return copy;
}

export function AdminDashboard({
  initialData,
  initialStorage,
}: {
  initialData: SiteCatalogData;
  initialStorage: { backend: StorageBackend; canWrite: boolean };
}) {
  const router = useRouter();
  const importRef = React.useRef<HTMLInputElement | null>(null);

  const [data, setData] = React.useState<SiteCatalogData>(initialData);
  const [tab, setTab] = React.useState<AdminTab>("products");
  const [saving, setSaving] = React.useState(false);
  const [statusMessage, setStatusMessage] = React.useState<{
    kind: "success" | "error";
    text: string;
  } | null>(null);

  // Products filters & editor
  const [productQuery, setProductQuery] = React.useState("");
  const [productCatFilter, setProductCatFilter] = React.useState("all");
  const [editingProduct, setEditingProduct] =
    React.useState<LightingProduct | null>(null);
  const [isNewProduct, setIsNewProduct] = React.useState(false);

  // Category editor
  const [editingCategory, setEditingCategory] =
    React.useState<LightingCategory | null>(null);
  const [isNewCategory, setIsNewCategory] = React.useState(false);

  // Brand editor
  const [editingBrand, setEditingBrand] = React.useState<BrandPartner | null>(
    null,
  );
  const [isNewBrand, setIsNewBrand] = React.useState(false);

  // Hero lamp editor
  const [editingLamp, setEditingLamp] = React.useState<PendantLamp | null>(
    null,
  );
  const [isNewLamp, setIsNewLamp] = React.useState(false);

  // Review editor
  const [editingReview, setEditingReview] =
    React.useState<GoogleReviewItem | null>(null);
  const [isNewReview, setIsNewReview] = React.useState(false);

  // Showroom form draft
  const [showroomDraft, setShowroomDraft] = React.useState<ShowroomInfo>(
    initialData.showroom,
  );

  const showToast = React.useCallback(
    (kind: "success" | "error", text: string) => {
      setStatusMessage({ kind, text });
    },
    [],
  );

  const persistStore = React.useCallback(
    async (next: SiteCatalogData, successText = "Saved & published to site.") => {
      setSaving(true);
      setStatusMessage(null);
      try {
        const res = await fetch("/api/admin/store", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(next),
        });
        const json = (await res.json()) as {
          ok?: boolean;
          data?: SiteCatalogData;
          error?: string;
        };
        if (!res.ok || !json.ok) {
          showToast("error", json.error ?? "Failed to save changes.");
          return false;
        }
        if (json.data) {
          setData(json.data);
          setShowroomDraft(json.data.showroom);
        } else {
          setData(next);
        }
        showToast("success", successText);
        router.refresh();
        return true;
      } catch {
        showToast("error", "Network error while saving.");
        return false;
      } finally {
        setSaving(false);
      }
    },
    [router, showToast],
  );

  const handleSignOut = async () => {
    await fetch("/api/admin/auth", { method: "DELETE" });
    router.refresh();
  };

  const handleResetDefaults = async () => {
    if (
      !window.confirm(
        "Restore all products, categories, brands, hero lamps, reviews, and showroom info back to defaults?",
      )
    ) {
      return;
    }
    setSaving(true);
    try {
      const res = await fetch("/api/admin/store", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "reset" }),
      });
      const json = (await res.json()) as {
        ok?: boolean;
        data?: SiteCatalogData;
        error?: string;
      };
      if (!res.ok || !json.ok || !json.data) {
        showToast("error", json.error ?? "Reset failed.");
        return;
      }
      setData(json.data);
      setShowroomDraft(json.data.showroom);
      showToast("success", "Restored default Final Touch catalog.");
      router.refresh();
    } finally {
      setSaving(false);
    }
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "final-touch-catalog.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportJson = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text) as SiteCatalogData;
      await persistStore(parsed, "Imported JSON catalog and published.");
    } catch {
      showToast("error", "Invalid JSON catalog file.");
    }
  };

  const filteredProducts = React.useMemo(() => {
    const q = productQuery.trim().toLowerCase();
    return data.products.filter((item) => {
      if (productCatFilter !== "all" && item.category !== productCatFilter) {
        return false;
      }
      if (q) {
        const hay = `${item.name} ${item.brand} ${item.wattage} ${item.finish}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [data.products, productQuery, productCatFilter]);

  const storageLabel =
    initialStorage.backend === "kv"
      ? "Cloud KV Connected"
      : initialStorage.backend === "file"
        ? "Local JSON Store"
        : "Read-Only Preview";

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
      {/* Admin Header Bar */}
      <header className="mb-6 flex flex-col justify-between gap-4 rounded-2xl border border-border bg-card p-5 shadow-xs lg:flex-row lg:items-center">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="font-heading text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              Final Touch · Store Manager
            </h1>
            <span
              className={cn(
                "rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider",
                initialStorage.canWrite
                  ? "border-emerald-600/30 bg-emerald-500/10 text-emerald-700"
                  : "border-amber-600/30 bg-amber-500/10 text-amber-800",
              )}
            >
              {storageLabel}
            </span>
          </div>
          <p className="text-xs text-muted-foreground">
            Manage products, lighting departments, brand partners, hero
            pendants, reviews, and Dharga Town showroom details.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <a
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-9 items-center gap-1.5 rounded-full border border-border bg-background px-3.5 text-xs font-medium text-foreground transition-colors hover:border-primary/50"
          >
            <span>View Site</span>
            <ExternalLink className="size-3.5 text-primary" />
          </a>

          <button
            type="button"
            onClick={handleExportJson}
            className="inline-flex h-9 items-center gap-1.5 rounded-full border border-border bg-background px-3.5 text-xs font-medium text-foreground transition-colors hover:border-primary/50"
          >
            <Download className="size-3.5" />
            <span className="hidden sm:inline">Export</span>
          </button>

          <button
            type="button"
            onClick={() => importRef.current?.click()}
            className="inline-flex h-9 items-center gap-1.5 rounded-full border border-border bg-background px-3.5 text-xs font-medium text-foreground transition-colors hover:border-primary/50"
          >
            <Upload className="size-3.5" />
            <span className="hidden sm:inline">Import</span>
          </button>
          <input
            ref={importRef}
            type="file"
            accept="application/json"
            onChange={handleImportJson}
            className="hidden"
          />

          <button
            type="button"
            onClick={handleResetDefaults}
            disabled={saving}
            className="inline-flex h-9 items-center gap-1.5 rounded-full border border-border bg-background px-3.5 text-xs font-medium text-muted-foreground transition-colors hover:border-destructive/50 hover:text-destructive disabled:opacity-50"
          >
            <RotateCcw className="size-3.5" />
            <span className="hidden sm:inline">Reset</span>
          </button>

          <button
            type="button"
            onClick={handleSignOut}
            className="inline-flex h-9 items-center gap-1.5 rounded-full border border-border bg-background px-3.5 text-xs font-medium text-foreground transition-colors hover:border-primary/50"
          >
            <LogOut className="size-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </header>

      {/* Read-only serverless notice if deployed without KV */}
      {!initialStorage.canWrite && (
        <div className="mb-6 rounded-2xl border border-amber-500/40 bg-amber-500/10 p-4 text-xs leading-relaxed text-foreground">
          <strong>Serverless Preview Note:</strong> Your hosting filesystem is
          read-only. To persist edits directly from <code className="font-mono">/admin</code>{" "}
          on Vercel, add{" "}
          <code className="font-mono">KV_REST_API_URL</code> and{" "}
          <code className="font-mono">KV_REST_API_TOKEN</code> (Upstash Redis /
          Vercel KV) in your Vercel Environment Variables. Locally, edits save
          straight to <code className="font-mono">data/site-store.json</code>.
        </div>
      )}

      {/* Feedback Banner */}
      {statusMessage && (
        <div
          role="status"
          className={cn(
            "mb-6 flex items-center justify-between gap-3 rounded-xl border px-4 py-3 text-xs font-medium",
            statusMessage.kind === "success"
              ? "border-emerald-600/30 bg-emerald-500/10 text-emerald-800"
              : "border-destructive/40 bg-destructive/10 text-destructive",
          )}
        >
          <span>{statusMessage.text}</span>
          <button
            type="button"
            onClick={() => setStatusMessage(null)}
            aria-label="Dismiss notification"
          >
            <X className="size-3.5" />
          </button>
        </div>
      )}

      {/* Navigation Tabs */}
      <nav
        aria-label="Admin sections"
        className="mb-6 flex flex-wrap gap-2 border-b border-border pb-4"
      >
        {(
          [
            { id: "products", label: `Products (${data.products.length})` },
            { id: "categories", label: `Departments (${data.categories.length})` },
            { id: "brands", label: `Brands (${data.brands.length})` },
            { id: "hero", label: `Hero Lamps (${data.heroLamps.length})` },
            { id: "reviews", label: `Reviews (${data.reviews.length})` },
            { id: "showroom", label: "Showroom Info" },
          ] as { id: AdminTab; label: string }[]
        ).map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setTab(item.id)}
            className={cn(
              "rounded-full border px-4 py-2 text-xs font-medium transition-colors sm:text-sm",
              tab === item.id
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-card text-muted-foreground hover:text-foreground",
            )}
          >
            {item.label}
          </button>
        ))}
      </nav>

      {/* ==================== TAB 1: PRODUCTS ==================== */}
      {tab === "products" && (
        <div className="space-y-5">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div className="flex flex-1 flex-col gap-2 sm:flex-row">
              <div className="relative flex-1 sm:max-w-xs">
                <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="search"
                  value={productQuery}
                  onChange={(e) => setProductQuery(e.target.value)}
                  placeholder="Search products or brand..."
                  className="h-10 w-full rounded-xl border border-input bg-card pl-9 pr-3 text-sm outline-none focus:border-primary"
                />
              </div>
              <select
                value={productCatFilter}
                onChange={(e) => setProductCatFilter(e.target.value)}
                aria-label="Filter products by department"
                className="h-10 rounded-xl border border-input bg-card px-3 text-sm outline-none focus:border-primary"
              >
                <option value="all">All Departments</option>
                {data.categories.map((cat) => (
                  <option key={cat.slug} value={cat.slug}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="button"
              onClick={() => {
                setIsNewProduct(true);
                setEditingProduct({
                  id: `ft-${Date.now()}`,
                  name: "",
                  category: data.categories[0]?.slug ?? "chandeliers",
                  brand: data.brands[0]?.name ?? "Orange Electric",
                  priceLkr: 15000,
                  wattage: "12W LED",
                  kelvin: "3000K Warm White",
                  ipRating: "IP20",
                  finish: "Brushed Brass",
                  dimensions: "Ø 30 cm",
                  warranty: "2-Year Warranty",
                  image: "/images/chandelier-brass.jpg",
                  badge: "",
                  isCutout: false,
                  featured: false,
                  inShowroom: true,
                  description: "",
                  applications: ["Living room"],
                });
              }}
              className="inline-flex h-10 items-center justify-center gap-2 rounded-full bg-primary px-5 text-xs font-medium text-primary-foreground shadow-xs hover:opacity-90 sm:text-sm"
            >
              <Plus className="size-4" />
              <span>Add Product</span>
            </button>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product) => {
              const catName =
                data.categories.find((c) => c.slug === product.category)?.shortLabel ??
                product.category;
              return (
                <article
                  key={product.id}
                  className="flex flex-col justify-between gap-3 rounded-2xl border border-border bg-card p-4"
                >
                  <div className="flex gap-3">
                    <div className="relative size-16 shrink-0 overflow-hidden rounded-xl border border-border bg-muted">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={product.image}
                        alt={product.name}
                        className={cn(
                          "size-full",
                          product.isCutout
                            ? "bg-zinc-900 object-contain p-1"
                            : "object-cover",
                        )}
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-[11px] font-medium text-primary">
                        {product.brand} · {catName}
                      </p>
                      <h3 className="line-clamp-2 font-sans text-sm font-semibold leading-snug text-foreground">
                        {product.name}
                      </h3>
                      <p className="mt-0.5 font-mono text-xs font-semibold text-foreground">
                        {formatLkr(product.priceLkr)}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border/70 pt-3">
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          const updated = data.products.map((p) =>
                            p.id === product.id
                              ? { ...p, featured: !p.featured }
                              : p,
                          );
                          void persistStore(
                            { ...data, products: updated },
                            "Updated Homepage highlight flag.",
                          );
                        }}
                        className={cn(
                          "rounded-full border px-2.5 py-1 text-[11px] font-medium transition-colors",
                          product.featured
                            ? "border-primary/40 bg-primary/10 text-primary"
                            : "border-border text-muted-foreground hover:text-foreground",
                        )}
                      >
                        {product.featured ? "Featured" : "Feature"}
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          const updated = data.products.map((p) =>
                            p.id === product.id
                              ? { ...p, inShowroom: !p.inShowroom }
                              : p,
                          );
                          void persistStore(
                            { ...data, products: updated },
                            "Updated showroom availability.",
                          );
                        }}
                        className={cn(
                          "rounded-full border px-2.5 py-1 text-[11px] font-medium transition-colors",
                          product.inShowroom
                            ? "border-emerald-600/30 bg-emerald-500/10 text-emerald-700"
                            : "border-border text-muted-foreground",
                        )}
                      >
                        {product.inShowroom ? "In Stock" : "Out"}
                      </button>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          setIsNewProduct(false);
                          setEditingProduct(product);
                        }}
                        aria-label={`Edit ${product.name}`}
                        className="inline-flex size-8 items-center justify-center rounded-full border border-border text-foreground hover:border-primary/50"
                      >
                        <Pencil className="size-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          if (
                            !window.confirm(`Delete "${product.name}"?`)
                          ) {
                            return;
                          }
                          void persistStore(
                            {
                              ...data,
                              products: data.products.filter(
                                (p) => p.id !== product.id,
                              ),
                            },
                            `Deleted ${product.name}.`,
                          );
                        }}
                        aria-label={`Delete ${product.name}`}
                        className="inline-flex size-8 items-center justify-center rounded-full border border-border text-muted-foreground hover:border-destructive/50 hover:text-destructive"
                      >
                        <Trash2 className="size-3.5" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      )}

      {/* ==================== TAB 2: DEPARTMENTS ==================== */}
      {tab === "categories" && (
        <div className="space-y-5">
          <div className="flex items-center justify-between gap-3">
            <p className="text-xs text-muted-foreground sm:text-sm">
              Lighting departments shown on the Homepage notched grid, Shop
              filter pills, and Footer.
            </p>
            <button
              type="button"
              onClick={() => {
                setIsNewCategory(true);
                setEditingCategory({
                  slug: "",
                  name: "",
                  shortLabel: "",
                  subtitle: "",
                  description: "",
                  image: "/images/chandelier-brass.jpg",
                  itemCount: 0,
                  featuredRoom: "Living & Interior",
                  tags: ["Modern LED", "Showroom Ready"],
                });
              }}
              className="inline-flex h-10 shrink-0 items-center gap-2 rounded-full bg-primary px-5 text-xs font-medium text-primary-foreground hover:opacity-90 sm:text-sm"
            >
              <Plus className="size-4" />
              <span>Add Department</span>
            </button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {data.categories.map((cat, idx) => (
              <div
                key={cat.slug}
                className="flex flex-col justify-between gap-4 rounded-2xl border border-border bg-card p-4"
              >
                <div className="flex gap-3">
                  <div className="relative size-16 shrink-0 overflow-hidden rounded-xl border border-border">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={cat.image}
                      alt={cat.name}
                      className="size-full object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-medium text-primary">
                      {cat.featuredRoom}
                    </p>
                    <h3 className="font-heading text-base font-semibold text-foreground sm:text-lg">
                      {cat.name}
                    </h3>
                    <p className="font-mono text-[11px] text-muted-foreground">
                      /shop?category={cat.slug} ({cat.itemCount} items)
                    </p>
                  </div>
                </div>
                <div className="flex items-center justify-between border-t border-border/70 pt-3">
                  <div className="flex gap-1">
                    <button
                      type="button"
                      disabled={idx === 0}
                      onClick={() =>
                        void persistStore({
                          ...data,
                          categories: moveItem(data.categories, idx, -1),
                        })
                      }
                      aria-label="Move department up"
                      className="inline-flex size-8 items-center justify-center rounded-full border border-border disabled:opacity-35"
                    >
                      <ArrowUp className="size-3.5" />
                    </button>
                    <button
                      type="button"
                      disabled={idx === data.categories.length - 1}
                      onClick={() =>
                        void persistStore({
                          ...data,
                          categories: moveItem(data.categories, idx, 1),
                        })
                      }
                      aria-label="Move department down"
                      className="inline-flex size-8 items-center justify-center rounded-full border border-border disabled:opacity-35"
                    >
                      <ArrowDown className="size-3.5" />
                    </button>
                  </div>

                  <div className="flex gap-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        setIsNewCategory(false);
                        setEditingCategory(cat);
                      }}
                      className="inline-flex size-8 items-center justify-center rounded-full border border-border hover:border-primary/50"
                    >
                      <Pencil className="size-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        if (!window.confirm(`Delete "${cat.name}"?`)) return;
                        void persistStore({
                          ...data,
                          categories: data.categories.filter(
                            (c) => c.slug !== cat.slug,
                          ),
                        });
                      }}
                      className="inline-flex size-8 items-center justify-center rounded-full border border-border text-muted-foreground hover:border-destructive/50 hover:text-destructive"
                    >
                      <Trash2 className="size-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ==================== TAB 3: BRANDS ==================== */}
      {tab === "brands" && (
        <div className="space-y-5">
          <div className="flex items-center justify-between gap-3">
            <p className="text-xs text-muted-foreground sm:text-sm">
              Partner manufacturers shown in the Homepage moving ticker, Shop
              filter, and About Us directory.
            </p>
            <button
              type="button"
              onClick={() => {
                setIsNewBrand(true);
                setEditingBrand({
                  id: `brand-${Date.now()}`,
                  name: "",
                  origin: "Sri Lanka",
                  specialty: "",
                  warranty: "2-Year Warranty",
                  tier: "Authorized Distributor",
                  logoUrl: "",
                });
              }}
              className="inline-flex h-10 shrink-0 items-center gap-2 rounded-full bg-primary px-5 text-xs font-medium text-primary-foreground hover:opacity-90 sm:text-sm"
            >
              <Plus className="size-4" />
              <span>Add Brand</span>
            </button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {data.brands.map((brand) => (
              <div
                key={brand.id}
                className="flex flex-col justify-between gap-3 rounded-2xl border border-border bg-card p-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-heading text-base font-semibold text-foreground sm:text-lg">
                      {brand.name}
                    </h3>
                    <span className="font-mono text-[10px] uppercase text-muted-foreground">
                      {brand.origin}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs text-muted-foreground">
                    {brand.specialty}
                  </p>
                  <p className="mt-2 text-[11px] font-medium text-primary">
                    {brand.tier} · {brand.warranty}
                  </p>
                </div>

                <div className="flex justify-end gap-1.5 border-t border-border/70 pt-3">
                  <button
                    type="button"
                    onClick={() => {
                      setIsNewBrand(false);
                      setEditingBrand(brand);
                    }}
                    className="inline-flex size-8 items-center justify-center rounded-full border border-border hover:border-primary/50"
                  >
                    <Pencil className="size-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (!window.confirm(`Remove "${brand.name}"?`)) return;
                      void persistStore({
                        ...data,
                        brands: data.brands.filter((b) => b.id !== brand.id),
                      });
                    }}
                    className="inline-flex size-8 items-center justify-center rounded-full border border-border text-muted-foreground hover:border-destructive/50 hover:text-destructive"
                  >
                    <Trash2 className="size-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ==================== TAB 4: HERO LAMPS ==================== */}
      {tab === "hero" && (
        <div className="space-y-5">
          <div className="flex items-center justify-between gap-3">
            <p className="text-xs text-muted-foreground sm:text-sm">
              Hanging pendants along the interactive ceiling track at the top of
              the Homepage.
            </p>
            <button
              type="button"
              onClick={() => {
                setIsNewLamp(true);
                setEditingLamp({
                  id: `lamp-${Date.now()}`,
                  name: "",
                  description: "",
                  drop: 0.78,
                  glow: "#F7C57A",
                  image:
                    "https://cdn.21st.dev/assets/mirror/ba/ba2f12a44156865baeb4c1173a7d320384edc5156dcaf1d4e44e684ae780ba57.webp",
                  imageOn:
                    "https://cdn.21st.dev/assets/mirror/a5/a55502eb9cf6cac0bd52969eb61bb546a478e861f3568aad6875e4dad5c03f6e.webp",
                });
              }}
              className="inline-flex h-10 shrink-0 items-center gap-2 rounded-full bg-primary px-5 text-xs font-medium text-primary-foreground hover:opacity-90 sm:text-sm"
            >
              <Plus className="size-4" />
              <span>Add Hero Pendant</span>
            </button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {data.heroLamps.map((lamp, idx) => (
              <div
                key={lamp.id}
                className="flex flex-col justify-between gap-3 rounded-2xl border border-border bg-card p-4"
              >
                <div className="flex gap-3">
                  <div className="relative h-20 w-14 shrink-0 overflow-hidden rounded-xl bg-zinc-950 p-1">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={lamp.imageOn || lamp.image}
                      alt={lamp.name}
                      className="size-full object-contain"
                    />
                  </div>
                  <div className="min-w-0">
                    <h3 className="line-clamp-2 font-sans text-sm font-semibold leading-snug text-foreground">
                      {lamp.name}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">
                      {lamp.description}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-border/70 pt-3">
                  <div className="flex gap-1">
                    <button
                      type="button"
                      disabled={idx === 0}
                      onClick={() =>
                        void persistStore({
                          ...data,
                          heroLamps: moveItem(data.heroLamps, idx, -1),
                        })
                      }
                      className="inline-flex size-8 items-center justify-center rounded-full border border-border disabled:opacity-35"
                    >
                      <ArrowUp className="size-3.5" />
                    </button>
                    <button
                      type="button"
                      disabled={idx === data.heroLamps.length - 1}
                      onClick={() =>
                        void persistStore({
                          ...data,
                          heroLamps: moveItem(data.heroLamps, idx, 1),
                        })
                      }
                      className="inline-flex size-8 items-center justify-center rounded-full border border-border disabled:opacity-35"
                    >
                      <ArrowDown className="size-3.5" />
                    </button>
                  </div>

                  <div className="flex gap-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        setIsNewLamp(false);
                        setEditingLamp(lamp);
                      }}
                      className="inline-flex size-8 items-center justify-center rounded-full border border-border hover:border-primary/50"
                    >
                      <Pencil className="size-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        if (!window.confirm(`Remove "${lamp.name}"?`)) return;
                        void persistStore({
                          ...data,
                          heroLamps: data.heroLamps.filter(
                            (l) => l.id !== lamp.id,
                          ),
                        });
                      }}
                      className="inline-flex size-8 items-center justify-center rounded-full border border-border text-muted-foreground hover:border-destructive/50 hover:text-destructive"
                    >
                      <Trash2 className="size-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ==================== TAB 5: REVIEWS ==================== */}
      {tab === "reviews" && (
        <div className="space-y-5">
          <div className="flex items-center justify-between gap-3">
            <p className="text-xs text-muted-foreground sm:text-sm">
              Top 3 reviews appear on the Homepage; all reviews appear on About
              Us (when Google Places API key is not overriding).
            </p>
            <button
              type="button"
              onClick={() => {
                setIsNewReview(true);
                setEditingReview({
                  id: `rev-${Date.now()}`,
                  authorName: "",
                  authorSubtitle: "Google Reviewer",
                  authorUri: "",
                  rating: 5,
                  relativeTime: "Recently",
                  text: "",
                });
              }}
              className="inline-flex h-10 shrink-0 items-center gap-2 rounded-full bg-primary px-5 text-xs font-medium text-primary-foreground hover:opacity-90 sm:text-sm"
            >
              <Plus className="size-4" />
              <span>Add Review</span>
            </button>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {data.reviews.map((rev, idx) => (
              <div
                key={rev.id}
                className="flex flex-col justify-between gap-4 rounded-2xl border border-border bg-card p-5"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-0.5">
                      {Array.from({ length: rev.rating }).map((_, i) => (
                        <Star
                          key={i}
                          className="size-3.5 fill-amber-400 text-amber-400"
                        />
                      ))}
                    </div>
                    <span className="text-xs text-muted-foreground">
                      {rev.relativeTime}
                    </span>
                  </div>
                  <p className="font-heading text-base font-semibold text-foreground sm:text-lg">
                    {rev.text ? `"${rev.text}"` : "(Rating only)"}
                  </p>
                  <p className="text-xs font-semibold text-foreground">
                    {rev.authorName}
                  </p>
                  {rev.authorSubtitle && (
                    <p className="text-[11px] text-muted-foreground">
                      {rev.authorSubtitle}
                    </p>
                  )}
                </div>

                <div className="flex items-center justify-between border-t border-border/70 pt-3">
                  <div className="flex gap-1">
                    <button
                      type="button"
                      disabled={idx === 0}
                      onClick={() =>
                        void persistStore({
                          ...data,
                          reviews: moveItem(data.reviews, idx, -1),
                        })
                      }
                      className="inline-flex size-8 items-center justify-center rounded-full border border-border disabled:opacity-35"
                    >
                      <ArrowUp className="size-3.5" />
                    </button>
                    <button
                      type="button"
                      disabled={idx === data.reviews.length - 1}
                      onClick={() =>
                        void persistStore({
                          ...data,
                          reviews: moveItem(data.reviews, idx, 1),
                        })
                      }
                      className="inline-flex size-8 items-center justify-center rounded-full border border-border disabled:opacity-35"
                    >
                      <ArrowDown className="size-3.5" />
                    </button>
                  </div>

                  <div className="flex gap-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        setIsNewReview(false);
                        setEditingReview(rev);
                      }}
                      className="inline-flex size-8 items-center justify-center rounded-full border border-border hover:border-primary/50"
                    >
                      <Pencil className="size-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        if (
                          !window.confirm(
                            `Delete review by "${rev.authorName}"?`,
                          )
                        ) {
                          return;
                        }
                        void persistStore({
                          ...data,
                          reviews: data.reviews.filter((r) => r.id !== rev.id),
                        });
                      }}
                      className="inline-flex size-8 items-center justify-center rounded-full border border-border text-muted-foreground hover:border-destructive/50 hover:text-destructive"
                    >
                      <Trash2 className="size-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ==================== TAB 6: SHOWROOM INFO ==================== */}
      {tab === "showroom" && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            void persistStore(
              { ...data, showroom: showroomDraft },
              "Showroom settings updated site-wide.",
            );
          }}
          className="space-y-6 rounded-2xl border border-border bg-card p-6 sm:p-8"
        >
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <FieldInput
              label="Shop Name"
              value={showroomDraft.brandName}
              onChange={(v) =>
                setShowroomDraft({ ...showroomDraft, brandName: v })
              }
            />
            <FieldInput
              label="Tagline"
              value={showroomDraft.tagline}
              onChange={(v) =>
                setShowroomDraft({ ...showroomDraft, tagline: v })
              }
            />
            <FieldInput
              label="Town"
              value={showroomDraft.town}
              onChange={(v) => setShowroomDraft({ ...showroomDraft, town: v })}
            />
            <FieldInput
              label="District"
              value={showroomDraft.district}
              onChange={(v) =>
                setShowroomDraft({ ...showroomDraft, district: v })
              }
            />
            <FieldInput
              label="Country"
              value={showroomDraft.country}
              onChange={(v) =>
                setShowroomDraft({ ...showroomDraft, country: v })
              }
            />
            <FieldInput
              label="Plus Code"
              value={showroomDraft.plusCode}
              onChange={(v) =>
                setShowroomDraft({ ...showroomDraft, plusCode: v })
              }
            />
            <FieldInput
              label="Address Line 1"
              value={showroomDraft.addressLine1}
              onChange={(v) =>
                setShowroomDraft({ ...showroomDraft, addressLine1: v })
              }
            />
            <FieldInput
              label="Address Line 2"
              value={showroomDraft.addressLine2}
              onChange={(v) =>
                setShowroomDraft({ ...showroomDraft, addressLine2: v })
              }
            />
            <FieldInput
              label="Display Phone"
              value={showroomDraft.phoneDisplay}
              onChange={(v) =>
                setShowroomDraft({ ...showroomDraft, phoneDisplay: v })
              }
            />
            <FieldInput
              label="WhatsApp Number (Digits Only)"
              value={showroomDraft.whatsappNumber}
              onChange={(v) =>
                setShowroomDraft({
                  ...showroomDraft,
                  whatsappNumber: v.replace(/\D/g, ""),
                })
              }
            />
            <FieldInput
              label="Email"
              value={showroomDraft.email}
              onChange={(v) =>
                setShowroomDraft({ ...showroomDraft, email: v })
              }
            />
            <FieldInput
              label="Delivery Areas (comma-separated)"
              value={showroomDraft.serviceAreas.join(", ")}
              onChange={(v) =>
                setShowroomDraft({
                  ...showroomDraft,
                  serviceAreas: v
                    .split(",")
                    .map((s) => s.trim())
                    .filter(Boolean),
                })
              }
            />
            <FieldInput
              label="Google Reviews URL"
              value={showroomDraft.googleReviewsUrl}
              onChange={(v) =>
                setShowroomDraft({ ...showroomDraft, googleReviewsUrl: v })
              }
              className="sm:col-span-2 lg:col-span-3"
            />
            <FieldInput
              label="Google Write-a-Review URL"
              value={showroomDraft.googleWriteReviewUrl}
              onChange={(v) =>
                setShowroomDraft({
                  ...showroomDraft,
                  googleWriteReviewUrl: v,
                })
              }
              className="sm:col-span-2 lg:col-span-3"
            />
          </div>

          <div className="space-y-3 border-t border-border pt-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-foreground">
                Opening Hours
              </span>
              <button
                type="button"
                onClick={() =>
                  setShowroomDraft({
                    ...showroomDraft,
                    hours: [
                      ...showroomDraft.hours,
                      { days: "Public Holidays", time: "Closed" },
                    ],
                  })
                }
                className="text-xs font-medium text-primary hover:underline"
              >
                + Add Hours Row
              </button>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {showroomDraft.hours.map((slot, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-2 rounded-xl border border-border bg-background p-2.5"
                >
                  <input
                    type="text"
                    value={slot.days}
                    onChange={(e) => {
                      const next = [...showroomDraft.hours];
                      next[idx] = { ...slot, days: e.target.value };
                      setShowroomDraft({ ...showroomDraft, hours: next });
                    }}
                    placeholder="Days"
                    className="h-9 min-w-0 flex-1 rounded-lg border border-input bg-card px-2.5 text-xs"
                  />
                  <input
                    type="text"
                    value={slot.time}
                    onChange={(e) => {
                      const next = [...showroomDraft.hours];
                      next[idx] = { ...slot, time: e.target.value };
                      setShowroomDraft({ ...showroomDraft, hours: next });
                    }}
                    placeholder="Hours"
                    className="h-9 min-w-0 flex-1 rounded-lg border border-input bg-card px-2.5 text-xs"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setShowroomDraft({
                        ...showroomDraft,
                        hours: showroomDraft.hours.filter((_, i) => i !== idx),
                      })
                    }
                    className="text-muted-foreground hover:text-destructive"
                  >
                    <Trash2 className="size-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-end border-t border-border pt-4">
            <button
              type="submit"
              disabled={saving}
              className="inline-flex h-11 items-center gap-2 rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground shadow-xs hover:opacity-90 disabled:opacity-50"
            >
              <Check className="size-4" />
              <span>{saving ? "Saving..." : "Save Showroom Info"}</span>
            </button>
          </div>
        </form>
      )}

      {/* ==================== MODAL: PRODUCT EDITOR ==================== */}
      {editingProduct && (
        <EditorModal
          title={isNewProduct ? "Add New Product" : "Edit Product"}
          onClose={() => setEditingProduct(null)}
        >
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!editingProduct.name.trim()) return;
              const nextProducts = isNewProduct
                ? [editingProduct, ...data.products]
                : data.products.map((p) =>
                    p.id === editingProduct.id ? editingProduct : p,
                  );
              void persistStore(
                { ...data, products: nextProducts },
                isNewProduct
                  ? `Added "${editingProduct.name}" to catalog.`
                  : `Updated "${editingProduct.name}".`,
              ).then((ok) => {
                if (ok) setEditingProduct(null);
              });
            }}
            className="space-y-4"
          >
            <div className="grid gap-3 sm:grid-cols-2">
              <FieldInput
                label="Product Name *"
                required
                value={editingProduct.name}
                onChange={(v) =>
                  setEditingProduct({ ...editingProduct, name: v })
                }
                className="sm:col-span-2"
              />

              <div className="space-y-1.5">
                <label className="text-xs font-medium text-foreground">
                  Department
                </label>
                <select
                  value={editingProduct.category}
                  onChange={(e) =>
                    setEditingProduct({
                      ...editingProduct,
                      category: e.target.value,
                    })
                  }
                  className="h-10 w-full rounded-xl border border-input bg-background px-3 text-sm outline-none focus:border-primary"
                >
                  {data.categories.map((cat) => (
                    <option key={cat.slug} value={cat.slug}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-medium text-foreground">
                  Brand Partner
                </label>
                <input
                  list="ft-brand-options"
                  value={editingProduct.brand}
                  onChange={(e) =>
                    setEditingProduct({ ...editingProduct, brand: e.target.value })
                  }
                  className="h-10 w-full rounded-xl border border-input bg-background px-3 text-sm outline-none focus:border-primary"
                />
                <datalist id="ft-brand-options">
                  {data.brands.map((b) => (
                    <option key={b.id} value={b.name} />
                  ))}
                </datalist>
              </div>

              <FieldInput
                label="Price (LKR) *"
                type="number"
                required
                value={String(editingProduct.priceLkr)}
                onChange={(v) =>
                  setEditingProduct({
                    ...editingProduct,
                    priceLkr: Math.max(0, Number(v) || 0),
                  })
                }
              />

              <FieldInput
                label="Wattage"
                value={editingProduct.wattage}
                onChange={(v) =>
                  setEditingProduct({ ...editingProduct, wattage: v })
                }
              />

              <div className="space-y-1.5">
                <label className="text-xs font-medium text-foreground">
                  Colour Temp (Kelvin)
                </label>
                <select
                  value={editingProduct.kelvin}
                  onChange={(e) =>
                    setEditingProduct({
                      ...editingProduct,
                      kelvin: e.target.value as LightingProduct["kelvin"],
                    })
                  }
                  className="h-10 w-full rounded-xl border border-input bg-background px-3 text-sm outline-none focus:border-primary"
                >
                  {KELVIN_OPTIONS.map((k) => (
                    <option key={k} value={k}>
                      {k}
                    </option>
                  ))}
                </select>
              </div>

              <FieldInput
                label="IP Rating"
                value={editingProduct.ipRating}
                onChange={(v) =>
                  setEditingProduct({ ...editingProduct, ipRating: v })
                }
              />

              <FieldInput
                label="Finish"
                value={editingProduct.finish}
                onChange={(v) =>
                  setEditingProduct({ ...editingProduct, finish: v })
                }
              />

              <FieldInput
                label="Dimensions"
                value={editingProduct.dimensions}
                onChange={(v) =>
                  setEditingProduct({ ...editingProduct, dimensions: v })
                }
              />

              <FieldInput
                label="Warranty"
                value={editingProduct.warranty}
                onChange={(v) =>
                  setEditingProduct({ ...editingProduct, warranty: v })
                }
              />

              <FieldInput
                label="Applications (comma-separated)"
                value={editingProduct.applications.join(", ")}
                onChange={(v) =>
                  setEditingProduct({
                    ...editingProduct,
                    applications: v
                      .split(",")
                      .map((s) => s.trim())
                      .filter(Boolean),
                  })
                }
              />
            </div>

            <ImageField
              label="Product Image"
              value={editingProduct.image}
              onChange={(url) =>
                setEditingProduct({ ...editingProduct, image: url })
              }
            />

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-foreground">
                Description
              </label>
              <textarea
                rows={3}
                value={editingProduct.description}
                onChange={(e) =>
                  setEditingProduct({
                    ...editingProduct,
                    description: e.target.value,
                  })
                }
                className="w-full rounded-xl border border-input bg-background p-3 text-sm outline-none focus:border-primary"
              />
            </div>

            <div className="flex flex-wrap gap-4 pt-1 text-xs">
              <label className="inline-flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={Boolean(editingProduct.featured)}
                  onChange={(e) =>
                    setEditingProduct({
                      ...editingProduct,
                      featured: e.target.checked,
                    })
                  }
                  className="accent-primary"
                />
                <span>Feature on Homepage</span>
              </label>
              <label className="inline-flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={editingProduct.inShowroom}
                  onChange={(e) =>
                    setEditingProduct({
                      ...editingProduct,
                      inShowroom: e.target.checked,
                    })
                  }
                  className="accent-primary"
                />
                <span>In Dharga Town Showroom</span>
              </label>
              <label className="inline-flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={Boolean(editingProduct.isCutout)}
                  onChange={(e) =>
                    setEditingProduct({
                      ...editingProduct,
                      isCutout: e.target.checked,
                    })
                  }
                  className="accent-primary"
                />
                <span>Transparent Cutout Backdrop</span>
              </label>
            </div>

            <ModalActions
              saving={saving}
              onCancel={() => setEditingProduct(null)}
              saveLabel={isNewProduct ? "Create Product" : "Save Changes"}
            />
          </form>
        </EditorModal>
      )}

      {/* ==================== MODAL: CATEGORY EDITOR ==================== */}
      {editingCategory && (
        <EditorModal
          title={isNewCategory ? "Add Department" : "Edit Department"}
          onClose={() => setEditingCategory(null)}
        >
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const slug =
                editingCategory.slug.trim() || slugify(editingCategory.name);
              if (!slug || !editingCategory.name.trim()) return;
              const finalCat = {
                ...editingCategory,
                slug,
                shortLabel:
                  editingCategory.shortLabel.trim() || editingCategory.name,
              };
              const nextCats = isNewCategory
                ? [...data.categories, finalCat]
                : data.categories.map((c) =>
                    c.slug === finalCat.slug ? finalCat : c,
                  );
              void persistStore(
                { ...data, categories: nextCats },
                `Saved department "${finalCat.name}".`,
              ).then((ok) => {
                if (ok) setEditingCategory(null);
              });
            }}
            className="space-y-4"
          >
            <div className="grid gap-3 sm:grid-cols-2">
              <FieldInput
                label="Department Name *"
                required
                value={editingCategory.name}
                onChange={(v) =>
                  setEditingCategory({
                    ...editingCategory,
                    name: v,
                    slug: isNewCategory ? slugify(v) : editingCategory.slug,
                  })
                }
              />
              <FieldInput
                label="URL Slug *"
                required
                disabled={!isNewCategory}
                value={editingCategory.slug}
                onChange={(v) =>
                  setEditingCategory({
                    ...editingCategory,
                    slug: slugify(v),
                  })
                }
              />
              <FieldInput
                label="Short Tab Label"
                value={editingCategory.shortLabel}
                onChange={(v) =>
                  setEditingCategory({ ...editingCategory, shortLabel: v })
                }
              />
              <FieldInput
                label="Top Pill Label (Room)"
                value={editingCategory.featuredRoom}
                onChange={(v) =>
                  setEditingCategory({ ...editingCategory, featuredRoom: v })
                }
              />
              <FieldInput
                label="Card Bottom Tags (comma-separated)"
                value={editingCategory.tags.join(", ")}
                onChange={(v) =>
                  setEditingCategory({
                    ...editingCategory,
                    tags: v
                      .split(",")
                      .map((s) => s.trim())
                      .filter(Boolean),
                  })
                }
                className="sm:col-span-2"
              />
            </div>

            <ImageField
              label="Department Cover Photo"
              value={editingCategory.image}
              onChange={(url) =>
                setEditingCategory({ ...editingCategory, image: url })
              }
            />

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-foreground">
                Description
              </label>
              <textarea
                rows={3}
                value={editingCategory.description}
                onChange={(e) =>
                  setEditingCategory({
                    ...editingCategory,
                    description: e.target.value,
                  })
                }
                className="w-full rounded-xl border border-input bg-background p-3 text-sm outline-none focus:border-primary"
              />
            </div>

            <ModalActions
              saving={saving}
              onCancel={() => setEditingCategory(null)}
              saveLabel={isNewCategory ? "Create Department" : "Save Department"}
            />
          </form>
        </EditorModal>
      )}

      {/* ==================== MODAL: BRAND EDITOR ==================== */}
      {editingBrand && (
        <EditorModal
          title={isNewBrand ? "Add Brand Partner" : "Edit Brand Partner"}
          onClose={() => setEditingBrand(null)}
        >
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!editingBrand.name.trim()) return;
              const nextBrands = isNewBrand
                ? [...data.brands, editingBrand]
                : data.brands.map((b) =>
                    b.id === editingBrand.id ? editingBrand : b,
                  );
              void persistStore(
                { ...data, brands: nextBrands },
                `Saved brand "${editingBrand.name}".`,
              ).then((ok) => {
                if (ok) setEditingBrand(null);
              });
            }}
            className="space-y-4"
          >
            <div className="grid gap-3 sm:grid-cols-2">
              <FieldInput
                label="Brand Name *"
                required
                value={editingBrand.name}
                onChange={(v) => setEditingBrand({ ...editingBrand, name: v })}
              />
              <FieldInput
                label="Origin Country"
                value={editingBrand.origin}
                onChange={(v) =>
                  setEditingBrand({ ...editingBrand, origin: v })
                }
              />
              <FieldInput
                label="Specialty"
                value={editingBrand.specialty}
                onChange={(v) =>
                  setEditingBrand({ ...editingBrand, specialty: v })
                }
              />
              <FieldInput
                label="Warranty"
                value={editingBrand.warranty}
                onChange={(v) =>
                  setEditingBrand({ ...editingBrand, warranty: v })
                }
              />
              <div className="space-y-1.5 sm:col-span-2">
                <label className="text-xs font-medium text-foreground">
                  Partner Tier
                </label>
                <select
                  value={editingBrand.tier}
                  onChange={(e) =>
                    setEditingBrand({
                      ...editingBrand,
                      tier: e.target.value as BrandPartner["tier"],
                    })
                  }
                  className="h-10 w-full rounded-xl border border-input bg-background px-3 text-sm outline-none focus:border-primary"
                >
                  {BRAND_TIERS.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <ImageField
              label="Optional Custom Brand Logo (leave blank for built-in / clean wordmark)"
              value={editingBrand.logoUrl ?? ""}
              onChange={(url) =>
                setEditingBrand({ ...editingBrand, logoUrl: url || undefined })
              }
              placeholder="Optional transparent PNG/SVG logo URL"
              showPresets={false}
            />

            <ModalActions
              saving={saving}
              onCancel={() => setEditingBrand(null)}
              saveLabel={isNewBrand ? "Add Brand" : "Save Brand"}
            />
          </form>
        </EditorModal>
      )}

      {/* ==================== MODAL: HERO PENDANT EDITOR ==================== */}
      {editingLamp && (
        <EditorModal
          title={isNewLamp ? "Add Hero Pendant" : "Edit Hero Pendant"}
          onClose={() => setEditingLamp(null)}
        >
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!editingLamp.name.trim()) return;
              const nextLamps = isNewLamp
                ? [...data.heroLamps, editingLamp]
                : data.heroLamps.map((l) =>
                    l.id === editingLamp.id ? editingLamp : l,
                  );
              void persistStore(
                { ...data, heroLamps: nextLamps },
                `Saved hero lamp "${editingLamp.name}".`,
              ).then((ok) => {
                if (ok) setEditingLamp(null);
              });
            }}
            className="space-y-4"
          >
            <FieldInput
              label="Lamp Name *"
              required
              value={editingLamp.name}
              onChange={(v) => setEditingLamp({ ...editingLamp, name: v })}
            />

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-foreground">
                Description
              </label>
              <textarea
                rows={2}
                value={editingLamp.description ?? ""}
                onChange={(e) =>
                  setEditingLamp({
                    ...editingLamp,
                    description: e.target.value,
                  })
                }
                className="w-full rounded-xl border border-input bg-background p-3 text-sm outline-none focus:border-primary"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs">
                  <label className="font-medium text-foreground">
                    Cord Drop Length
                  </label>
                  <span className="font-mono text-muted-foreground">
                    {(editingLamp.drop ?? 0.75).toFixed(2)}
                  </span>
                </div>
                <input
                  type="range"
                  min={0.55}
                  max={1}
                  step={0.02}
                  value={editingLamp.drop ?? 0.75}
                  onChange={(e) =>
                    setEditingLamp({
                      ...editingLamp,
                      drop: Number(e.target.value),
                    })
                  }
                  className="h-2 w-full cursor-pointer accent-primary"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-medium text-foreground">
                  Light Glow Colour
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={editingLamp.glow ?? "#F7C57A"}
                    onChange={(e) =>
                      setEditingLamp({ ...editingLamp, glow: e.target.value })
                    }
                    className="h-10 w-12 cursor-pointer rounded-lg border border-input bg-background p-1"
                  />
                  <input
                    type="text"
                    value={editingLamp.glow ?? "#F7C57A"}
                    onChange={(e) =>
                      setEditingLamp({ ...editingLamp, glow: e.target.value })
                    }
                    className="h-10 flex-1 rounded-xl border border-input bg-background px-3 font-mono text-xs"
                  />
                </div>
              </div>
            </div>

            <ImageField
              label="Switched-Off Cutout Image (2:3 transparent PNG/WebP) *"
              value={editingLamp.image}
              onChange={(url) => setEditingLamp({ ...editingLamp, image: url })}
              showPresets={false}
            />

            <ImageField
              label="Switched-On Cutout Image (optional)"
              value={editingLamp.imageOn ?? ""}
              onChange={(url) =>
                setEditingLamp({ ...editingLamp, imageOn: url || undefined })
              }
              showPresets={false}
            />

            <ModalActions
              saving={saving}
              onCancel={() => setEditingLamp(null)}
              saveLabel={isNewLamp ? "Add Pendant" : "Save Pendant"}
            />
          </form>
        </EditorModal>
      )}

      {/* ==================== MODAL: REVIEW EDITOR ==================== */}
      {editingReview && (
        <EditorModal
          title={isNewReview ? "Add Google Review" : "Edit Google Review"}
          onClose={() => setEditingReview(null)}
        >
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!editingReview.authorName.trim()) return;
              const nextReviews = isNewReview
                ? [...data.reviews, editingReview]
                : data.reviews.map((r) =>
                    r.id === editingReview.id ? editingReview : r,
                  );
              void persistStore(
                { ...data, reviews: nextReviews },
                `Saved review by "${editingReview.authorName}".`,
              ).then((ok) => {
                if (ok) setEditingReview(null);
              });
            }}
            className="space-y-4"
          >
            <div className="grid gap-3 sm:grid-cols-2">
              <FieldInput
                label="Reviewer Name *"
                required
                value={editingReview.authorName}
                onChange={(v) =>
                  setEditingReview({ ...editingReview, authorName: v })
                }
              />
              <FieldInput
                label="Badge / Subtitle"
                value={editingReview.authorSubtitle ?? ""}
                onChange={(v) =>
                  setEditingReview({ ...editingReview, authorSubtitle: v })
                }
              />
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-foreground">
                  Star Rating
                </label>
                <select
                  value={editingReview.rating}
                  onChange={(e) =>
                    setEditingReview({
                      ...editingReview,
                      rating: Number(e.target.value),
                    })
                  }
                  className="h-10 w-full rounded-xl border border-input bg-background px-3 text-sm outline-none focus:border-primary"
                >
                  {[5, 4, 3, 2, 1].map((n) => (
                    <option key={n} value={n}>
                      {n} Stars
                    </option>
                  ))}
                </select>
              </div>
              <FieldInput
                label="Time Ago Label"
                value={editingReview.relativeTime}
                onChange={(v) =>
                  setEditingReview({ ...editingReview, relativeTime: v })
                }
              />
              <FieldInput
                label="Google Maps Profile URL (optional)"
                value={editingReview.authorUri ?? ""}
                onChange={(v) =>
                  setEditingReview({
                    ...editingReview,
                    authorUri: v || undefined,
                  })
                }
                className="sm:col-span-2"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-foreground">
                Review Quote (leave blank if rating-only)
              </label>
              <textarea
                rows={3}
                value={editingReview.text}
                onChange={(e) =>
                  setEditingReview({ ...editingReview, text: e.target.value })
                }
                className="w-full rounded-xl border border-input bg-background p-3 text-sm outline-none focus:border-primary"
              />
            </div>

            <ModalActions
              saving={saving}
              onCancel={() => setEditingReview(null)}
              saveLabel={isNewReview ? "Add Review" : "Save Review"}
            />
          </form>
        </EditorModal>
      )}
    </div>
  );
}

function FieldInput({
  label,
  value,
  onChange,
  type = "text",
  required,
  disabled,
  className,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
  required?: boolean;
  disabled?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("space-y-1.5", className)}>
      <label className="text-xs font-medium text-foreground">{label}</label>
      <input
        type={type}
        required={required}
        disabled={disabled}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-10 w-full rounded-xl border border-input bg-background px-3 text-sm text-foreground outline-none focus:border-primary disabled:opacity-60"
      />
    </div>
  );
}

function EditorModal({
  title,
  onClose,
  children,
}: {
  title: string;
  onClose: () => void;
  children: React.ReactNode;
}) {
  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      <div
        aria-hidden="true"
        onClick={onClose}
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
      />
      <div className="relative z-10 max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-border bg-card p-6 text-card-foreground shadow-2xl">
        <div className="mb-5 flex items-center justify-between gap-4 border-b border-border pb-3">
          <h2 className="font-heading text-xl font-semibold text-foreground">
            {title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="inline-flex size-8 items-center justify-center rounded-full border border-border text-muted-foreground hover:text-foreground"
          >
            <X className="size-4" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

function ModalActions({
  saving,
  onCancel,
  saveLabel,
}: {
  saving: boolean;
  onCancel: () => void;
  saveLabel: string;
}) {
  return (
    <div className="flex flex-col-reverse gap-2 border-t border-border pt-4 sm:flex-row sm:justify-end">
      <button
        type="button"
        onClick={onCancel}
        className="inline-flex h-10 items-center justify-center rounded-full border border-border px-5 text-xs font-medium text-foreground hover:border-primary/50 sm:text-sm"
      >
        Cancel
      </button>
      <button
        type="submit"
        disabled={saving}
        className="inline-flex h-10 items-center justify-center gap-2 rounded-full bg-primary px-6 text-xs font-medium text-primary-foreground shadow-xs hover:opacity-90 disabled:opacity-50 sm:text-sm"
      >
        <Check className="size-4" />
        <span>{saving ? "Saving..." : saveLabel}</span>
      </button>
    </div>
  );
}
