import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

export interface NotchedShowcaseCardProps {
  href: string;
  title: string;
  description: string;
  image: string;
  badge: string;
  tags: string[];
  className?: string;
}

function CornerFillet({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      className={cn("pointer-events-none absolute text-card", className)}
    >
      <path d="M20 0 A20 20 0 0 1 0 20 L20 20 Z" fill="currentColor" />
    </svg>
  );
}

export function NotchedShowcaseCard({
  href,
  title,
  description,
  image,
  badge,
  tags,
  className,
}: NotchedShowcaseCardProps) {
  return (
    <Link
      href={href}
      className={cn(
        "group flex min-w-0 flex-col rounded-2xl border border-border/85 bg-card p-2.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/45 hover:shadow-lg sm:rounded-3xl sm:p-3.5",
        className,
      )}
    >
      {/* Top Image with 21st.dev-style concave bottom-right notch */}
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[14px] sm:rounded-[20px]">
        <Image
          src={image}
          alt={title}
          fill
          unoptimized={image.startsWith("data:") || image.startsWith("/uploads/")}
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />

        {/* Centered top badge */}
        <div className="pointer-events-none absolute inset-x-2 top-2 flex justify-center sm:inset-x-3 sm:top-3">
          <span className="max-w-full truncate rounded-full border border-white/25 bg-black/45 px-2.5 py-0.5 text-[10px] font-medium tracking-wide text-white backdrop-blur-md sm:px-3.5 sm:py-1 sm:text-[11px]">
            {badge}
          </span>
        </div>

        {/* Concave notch cutout matching bg-card */}
        <div
          aria-hidden="true"
          className="absolute right-0 bottom-0 h-[46px] w-[46px] rounded-tl-[22px] bg-card sm:h-[66px] sm:w-[66px] sm:rounded-tl-[32px]"
        >
          {/* Top-right concave fillet */}
          <CornerFillet className="bottom-[calc(100%-0.5px)] right-0 size-4 sm:size-5" />
          {/* Bottom-left concave fillet */}
          <CornerFillet className="bottom-0 right-[calc(100%-0.5px)] size-4 sm:size-5" />

          {/* Circular arrow action nestled inside the notch */}
          <span className="absolute right-0 bottom-0 flex size-9 items-center justify-center rounded-full bg-[#D88B55] text-[#1A130D] shadow-xs transition-transform duration-300 group-hover:scale-105 sm:size-[54px]">
            <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 sm:size-5" />
          </span>
        </div>
      </div>

      {/* Card Body below image */}
      <div className="flex flex-1 flex-col justify-between gap-2.5 px-1 pt-3 pb-1 sm:gap-3.5 sm:px-2 sm:pt-4 sm:pb-2">
        <div className="space-y-1 sm:space-y-1.5">
          <h3 className="font-heading text-base font-semibold leading-snug tracking-tight text-foreground transition-colors group-hover:text-primary sm:text-xl">
            {title}
          </h3>
          <p className="line-clamp-2 text-[11px] leading-relaxed text-muted-foreground sm:line-clamp-3 sm:text-sm">
            {description}
          </p>
        </div>

        {/* Bottom concise attribute tags */}
        <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
          {tags.map((tag, idx) => (
            <span
              key={tag}
              className={cn(
                "rounded-md border border-border/80 bg-secondary/70 px-2 py-0.5 font-mono text-[9px] font-medium uppercase tracking-wider text-muted-foreground sm:px-2.5 sm:py-1 sm:text-[10px]",
                idx > 0 && "hidden sm:inline-flex",
              )}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}
