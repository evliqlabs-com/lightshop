import { revalidatePath, revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import {
  getDefaultSiteCatalog,
  getStorageBackendStatus,
  readUncachedSiteStore,
  saveSiteStore,
  SITE_CATALOG_CACHE_TAG,
  type SiteCatalogData,
} from "@/lib/site-store";

function purgeSiteCache() {
  revalidateTag(SITE_CATALOG_CACHE_TAG, { expire: 0 });
  revalidatePath("/", "layout");
  revalidatePath("/");
  revalidatePath("/shop");
  revalidatePath("/about");
  revalidatePath("/contact");
}

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const [data, storage] = await Promise.all([
    readUncachedSiteStore(),
    getStorageBackendStatus(),
  ]);

  return NextResponse.json({
    data,
    storage,
  });
}

export async function PUT(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body: Partial<SiteCatalogData>;
  try {
    body = (await request.json()) as Partial<SiteCatalogData>;
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON payload." },
      { status: 400 },
    );
  }

  const result = await saveSiteStore(body);
  if (!result.ok) {
    return NextResponse.json(
      {
        error: result.error ?? "Failed to save catalog data.",
        backend: result.backend,
        data: result.data,
      },
      { status: result.backend === "read_only" ? 507 : 500 },
    );
  }

  purgeSiteCache();
  return NextResponse.json({
    ok: true,
    backend: result.backend,
    data: result.data,
  });
}

export async function POST(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body: { action?: string } = {};
  try {
    body = (await request.json()) as { action?: string };
  } catch {
    return NextResponse.json({ error: "Invalid JSON." }, { status: 400 });
  }

  if (body.action !== "reset") {
    return NextResponse.json({ error: "Unsupported action." }, { status: 400 });
  }

  const defaults = getDefaultSiteCatalog();
  const result = await saveSiteStore(defaults);
  if (!result.ok) {
    return NextResponse.json(
      {
        error: result.error ?? "Failed to reset catalog.",
        backend: result.backend,
      },
      { status: result.backend === "read_only" ? 507 : 500 },
    );
  }

  purgeSiteCache();
  return NextResponse.json({
    ok: true,
    backend: result.backend,
    data: result.data,
  });
}
