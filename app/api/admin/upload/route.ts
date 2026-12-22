import { promises as fs } from "node:fs";
import path from "node:path";
import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";

const ALLOWED_TYPES = new Map<string, string>([
  ["image/jpeg", "jpg"],
  ["image/jpg", "jpg"],
  ["image/png", "png"],
  ["image/webp", "webp"],
  ["image/avif", "avif"],
  ["image/svg+xml", "svg"],
]);

const MAX_BYTES = 4 * 1024 * 1024; // 4 MB

export async function POST(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json(
      { error: "Expected multipart form data." },
      { status: 400 },
    );
  }

  const file = formData.get("file");
  if (!(file instanceof File)) {
    return NextResponse.json({ error: "No file provided." }, { status: 400 });
  }

  const ext = ALLOWED_TYPES.get(file.type.toLowerCase());
  if (!ext) {
    return NextResponse.json(
      { error: "Unsupported image format. Use JPG, PNG, WebP, AVIF, or SVG." },
      { status: 400 },
    );
  }

  if (file.size > MAX_BYTES) {
    return NextResponse.json(
      { error: "Image exceeds 4 MB limit." },
      { status: 400 },
    );
  }

  const bytes = Buffer.from(await file.arrayBuffer());
  const safeBase = file.name
    .replace(/\.[^/.]+$/, "")
    .toLowerCase()
    .replace(/[^a-z0-9-_]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 48);
  const filename = `${safeBase || "fixture"}-${Date.now()}.${ext}`;
  const uploadsDir = path.join(process.cwd(), "public", "uploads");

  try {
    await fs.mkdir(uploadsDir, { recursive: true });
    await fs.writeFile(path.join(uploadsDir, filename), bytes);
    return NextResponse.json({ url: `/uploads/${filename}`, storage: "disk" });
  } catch {
    // Fallback for read-only serverless deployments: inline compact images as data URLs
    if (bytes.length <= 450 * 1024) {
      const dataUrl = `data:${file.type};base64,${bytes.toString("base64")}`;
      return NextResponse.json({ url: dataUrl, storage: "inline" });
    }
    return NextResponse.json(
      {
        error:
          "Server filesystem is read-only and the file is over 450 KB. Paste an image URL (e.g. CDN/Unsplash) or upload a smaller/compressed image.",
      },
      { status: 507 },
    );
  }
}
