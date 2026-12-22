"use client";

import * as React from "react";
import { ImagePlus, Loader2 } from "lucide-react";

const PRESET_IMAGES = [
  { label: "Chandelier", url: "/images/chandelier-brass.jpg" },
  { label: "LED Ceiling", url: "/images/led-ceiling-living.jpg" },
  { label: "Wall Sconce", url: "/images/wall-sconce-brass.jpg" },
  { label: "Kitchen Island", url: "/images/kitchen-island-light.jpg" },
  { label: "Kitchen Task", url: "/images/kitchen-task-bar.jpg" },
  { label: "Mirror Vanity", url: "/images/mirror-vanity-light.jpg" },
  { label: "Garden Bollard", url: "/images/garden-bollard-light.jpg" },
  { label: "Showroom", url: "/images/final-touch-showroom.jpg" },
];

async function compressImageIfNeeded(file: File): Promise<File> {
  if (file.type === "image/svg+xml" || file.size <= 350 * 1024) {
    return file;
  }
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new window.Image();
      img.onload = () => {
        const maxDim = 1100;
        const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
        const canvas = document.createElement("canvas");
        canvas.width = Math.max(1, Math.round(img.width * scale));
        canvas.height = Math.max(1, Math.round(img.height * scale));
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          resolve(file);
          return;
        }
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        const outputMime =
          file.type === "image/png" ? "image/png" : "image/jpeg";
        canvas.toBlob(
          (blob) => {
            if (!blob || blob.size >= file.size) {
              resolve(file);
              return;
            }
            resolve(
              new File([blob], file.name, {
                type: outputMime,
                lastModified: Date.now(),
              }),
            );
          },
          outputMime,
          0.84,
        );
      };
      img.onerror = () => resolve(file);
      img.src = typeof reader.result === "string" ? reader.result : "";
    };
    reader.onerror = () => resolve(file);
    reader.readAsDataURL(file);
  });
}

export function ImageField({
  label,
  value,
  onChange,
  placeholder = "/images/chandelier-brass.jpg or https://...",
  showPresets = true,
}: {
  label: string;
  value: string;
  onChange: (nextUrl: string) => void;
  placeholder?: string;
  showPresets?: boolean;
}) {
  const inputRef = React.useRef<HTMLInputElement | null>(null);
  const [uploading, setUploading] = React.useState(false);
  const [uploadError, setUploadError] = React.useState<string | null>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.files?.[0];
    e.target.value = "";
    if (!raw) return;

    setUploadError(null);
    setUploading(true);
    try {
      const processed = await compressImageIfNeeded(raw);
      const fd = new FormData();
      fd.append("file", processed);
      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: fd,
      });
      const json = (await res.json()) as { url?: string; error?: string };
      if (!res.ok || !json.url) {
        setUploadError(json.error ?? "Upload failed.");
        return;
      }
      onChange(json.url);
    } catch {
      setUploadError("Could not upload image.");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-2">
        <label className="text-xs font-medium text-foreground">{label}</label>
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={uploading}
          className="inline-flex items-center gap-1.5 rounded-full border border-border bg-secondary/70 px-3 py-1 text-[11px] font-medium text-foreground transition-colors hover:border-primary/50 disabled:opacity-50"
        >
          {uploading ? (
            <>
              <Loader2 className="size-3 animate-spin" />
              <span>Uploading...</span>
            </>
          ) : (
            <>
              <ImagePlus className="size-3 text-primary" />
              <span>Upload Photo</span>
            </>
          )}
        </button>
        <input
          ref={inputRef}
          type="file"
          accept="image/png,image/jpeg,image/webp,image/avif,image/svg+xml"
          onChange={handleFileChange}
          className="hidden"
        />
      </div>

      <div className="flex items-center gap-3">
        <div className="relative size-12 shrink-0 overflow-hidden rounded-xl border border-border bg-muted">
          {value ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={value}
              alt=""
              className="size-full object-cover"
            />
          ) : (
            <div className="flex size-full items-center justify-center text-[10px] text-muted-foreground">
              None
            </div>
          )}
        </div>
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="h-10 min-w-0 flex-1 rounded-xl border border-input bg-background px-3 text-xs text-foreground placeholder:text-muted-foreground outline-none focus:border-primary"
        />
      </div>

      {uploadError && (
        <p className="text-[11px] text-destructive">{uploadError}</p>
      )}

      {showPresets && (
        <div className="flex flex-wrap gap-1.5 pt-0.5">
          {PRESET_IMAGES.map((preset) => (
            <button
              key={preset.url}
              type="button"
              onClick={() => onChange(preset.url)}
              className="rounded-md border border-border/80 bg-background px-2 py-0.5 text-[10px] text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground"
            >
              {preset.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
