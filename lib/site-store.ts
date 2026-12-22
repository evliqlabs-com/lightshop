import { promises as fs } from "node:fs";
import path from "node:path";
import { cacheLife, cacheTag } from "next/cache";
import type { PendantLamp } from "@/components/ui/pendant-lamp-rail";
import {
  BRAND_PARTNERS,
  HERO_PENDANT_LAMPS,
  LIGHTING_CATEGORIES,
  LIGHTING_PRODUCTS,
  SHOWROOM_INFO,
  type BrandPartner,
  type LightingCategory,
  type LightingProduct,
  type ShowroomInfo,
} from "@/data/lighting";
import { VERIFIED_GOOGLE_REVIEWS, type GoogleReviewItem } from "@/data/reviews";

export const SITE_CATALOG_CACHE_TAG = "site-catalog";
const STORE_FILE_PATH = path.join(process.cwd(), "data", "site-store.json");
const KV_KEY = "final-touch:site-catalog";

export interface SiteCatalogData {
  products: LightingProduct[];
  categories: LightingCategory[];
  brands: BrandPartner[];
  heroLamps: PendantLamp[];
  reviews: GoogleReviewItem[];
  showroom: ShowroomInfo;
  updatedAt: string;
}

export type StorageBackend = "kv" | "file" | "read_only";

export function getDefaultSiteCatalog(): SiteCatalogData {
  return {
    products: structuredClone(LIGHTING_PRODUCTS),
    categories: structuredClone(LIGHTING_CATEGORIES),
    brands: structuredClone(BRAND_PARTNERS),
    heroLamps: structuredClone(HERO_PENDANT_LAMPS),
    reviews: structuredClone(VERIFIED_GOOGLE_REVIEWS),
    showroom: structuredClone(SHOWROOM_INFO),
    updatedAt: "2026-12-22T00:00:00.000Z",
  };
}

function getKvConfig(): { url: string; token: string } | null {
  const url =
    process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
  const token =
    process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
  if (url && token) {
    return { url: url.replace(/\/+$/, ""), token };
  }
  return null;
}

function normalizeStore(raw: Partial<SiteCatalogData>): SiteCatalogData {
  const defaults = getDefaultSiteCatalog();
  const categories = Array.isArray(raw.categories)
    ? raw.categories
    : defaults.categories;
  const products = Array.isArray(raw.products)
    ? raw.products
    : defaults.products;

  // Keep category itemCount synced with products count
  const syncedCategories = categories.map((cat) => ({
    ...cat,
    itemCount: products.filter((p) => p.category === cat.slug).length,
  }));

  return {
    products,
    categories: syncedCategories,
    brands: Array.isArray(raw.brands) ? raw.brands : defaults.brands,
    heroLamps: Array.isArray(raw.heroLamps)
      ? raw.heroLamps
      : defaults.heroLamps,
    reviews: Array.isArray(raw.reviews) ? raw.reviews : defaults.reviews,
    showroom: raw.showroom
      ? { ...defaults.showroom, ...raw.showroom }
      : defaults.showroom,
    updatedAt:
      typeof raw.updatedAt === "string"
        ? raw.updatedAt
        : new Date().toISOString(),
  };
}

async function readFromKv(url: string, token: string): Promise<SiteCatalogData | null> {
  try {
    const res = await fetch(`${url}/get/${encodeURIComponent(KV_KEY)}`, {
      headers: { Authorization: `Bearer ${token}` },
      cache: "no-store",
    });
    if (!res.ok) return null;
    const json = (await res.json()) as { result?: string | null };
    if (!json.result) return null;
    const parsed = JSON.parse(json.result) as Partial<SiteCatalogData>;
    return normalizeStore(parsed);
  } catch {
    return null;
  }
}

async function readFromFile(): Promise<SiteCatalogData | null> {
  try {
    const content = await fs.readFile(STORE_FILE_PATH, "utf8");
    const parsed = JSON.parse(content) as Partial<SiteCatalogData>;
    return normalizeStore(parsed);
  } catch {
    return null;
  }
}

export async function getStorageBackendStatus(): Promise<{
  backend: StorageBackend;
  canWrite: boolean;
}> {
  if (getKvConfig()) {
    return { backend: "kv", canWrite: true };
  }
  try {
    const dir = path.dirname(STORE_FILE_PATH);
    await fs.access(dir, fs.constants.W_OK);
    return { backend: "file", canWrite: true };
  } catch {
    return { backend: "read_only", canWrite: false };
  }
}

/**
 * Cached server-side catalog read using Next.js 16 Cache Components.
 * Invalidated instantly across all routes via revalidateTag("site-catalog", { expire: 0 }).
 */
export async function getSiteStore(): Promise<SiteCatalogData> {
  "use cache";
  cacheTag(SITE_CATALOG_CACHE_TAG);
  cacheLife("max");

  const kv = getKvConfig();
  if (kv) {
    const fromKv = await readFromKv(kv.url, kv.token);
    if (fromKv) return fromKv;
  }

  const fromFile = await readFromFile();
  if (fromFile) return fromFile;

  return getDefaultSiteCatalog();
}

export async function readUncachedSiteStore(): Promise<SiteCatalogData> {
  const kv = getKvConfig();
  if (kv) {
    const fromKv = await readFromKv(kv.url, kv.token);
    if (fromKv) return fromKv;
  }
  const fromFile = await readFromFile();
  if (fromFile) return fromFile;
  return getDefaultSiteCatalog();
}

export async function saveSiteStore(
  nextData: Partial<SiteCatalogData>,
): Promise<{
  ok: boolean;
  backend: StorageBackend;
  data: SiteCatalogData;
  error?: string;
}> {
  const normalized = normalizeStore({
    ...nextData,
    updatedAt: new Date().toISOString(),
  });

  const kv = getKvConfig();
  if (kv) {
    try {
      const res = await fetch(`${kv.url}/set/${encodeURIComponent(KV_KEY)}`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${kv.token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(JSON.stringify(normalized)),
      });
      if (!res.ok) {
        return {
          ok: false,
          backend: "kv",
          data: normalized,
          error: `KV write failed with status ${res.status}`,
        };
      }
      return { ok: true, backend: "kv", data: normalized };
    } catch (err) {
      return {
        ok: false,
        backend: "kv",
        data: normalized,
        error: err instanceof Error ? err.message : "Failed to write to KV",
      };
    }
  }

  try {
    await fs.mkdir(path.dirname(STORE_FILE_PATH), { recursive: true });
    await fs.writeFile(
      STORE_FILE_PATH,
      JSON.stringify(normalized, null, 2),
      "utf8",
    );
    return { ok: true, backend: "file", data: normalized };
  } catch {
    return {
      ok: false,
      backend: "read_only",
      data: normalized,
      error:
        "Filesystem is read-only in this serverless environment. Connect Vercel KV / Upstash Redis (KV_REST_API_URL + KV_REST_API_TOKEN) for live cloud persistence, or export your JSON backup.",
    };
  }
}
