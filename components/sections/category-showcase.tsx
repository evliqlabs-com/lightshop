import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { LIGHTING_CATEGORIES, type LightingCategory } from "@/data/lighting";
import { DepartmentLogoCarousel } from "@/components/ui/department-emblems";
import { NotchedShowcaseCard } from "@/components/ui/notched-showcase-card";

export function CategoryShowcase({
  categories = LIGHTING_CATEGORIES,
}: {
  categories?: LightingCategory[];
}) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-24">
      <div className="mb-8 flex flex-col items-start justify-between gap-4 sm:mb-10 md:flex-row md:items-end">
        <div className="space-y-1.5">
          <p className="text-sm font-medium text-primary">
            Lighting Departments
          </p>
          <h2 className="font-heading text-2xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-[40px]">
            Every layer of light, under one roof.
          </h2>
        </div>
        <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
          From grand foyer chandeliers and everyday house LEDs to kitchen task
          bars, mirror lights, and weatherproof garden lighting in Dharga Town.
        </p>
      </div>

      {/* Interactive Lighting Department Card (LogoCarousel) */}
      <div className="mb-6 grid items-center gap-4 rounded-2xl border border-border bg-card p-4 shadow-xs sm:mb-8 sm:gap-6 sm:p-7 lg:grid-cols-12">
        <div className="min-w-0 space-y-2 lg:col-span-5">
          <h3 className="font-heading text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
            Six dedicated departments in our showroom
          </h3>
          <p className="text-xs leading-relaxed text-muted-foreground sm:text-sm">
            Compare indoor, wet-area, kitchen, and coastal outdoor ranges in
            person before selecting fixtures for your home.
          </p>
          <Link
            href="/shop"
            className="inline-flex items-center gap-1.5 pt-1 text-xs font-medium text-primary hover:underline sm:text-sm"
          >
            <span>Browse all collections</span>
            <ArrowRight className="size-3.5" />
          </Link>
        </div>

        <div className="flex min-w-0 items-center justify-center rounded-xl border border-border/70 bg-background/70 px-3 py-3 sm:px-4 sm:py-5 lg:col-span-7">
          <DepartmentLogoCarousel />
        </div>
      </div>

      {/* 6 Lighting Department Notched Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
        {categories.map((category) => (
          <NotchedShowcaseCard
            key={category.slug}
            href={`/shop?category=${category.slug}`}
            title={category.name}
            description={category.description}
            image={category.image}
            badge={category.featuredRoom}
            tags={category.tags}
          />
        ))}
      </div>
    </section>
  );
}
