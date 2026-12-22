import { BRAND_PARTNERS, type BrandPartner } from "@/data/lighting";
import { BrandLogo } from "@/components/ui/brand-logos";

export function BrandTicker({
  brands = BRAND_PARTNERS,
}: {
  brands?: BrandPartner[];
}) {
  if (brands.length === 0) return null;
  const trackItems = [...brands, ...brands];

  return (
    <section
      aria-label="Authorized Brand Partners"
      className="relative overflow-hidden border-y border-border/80 bg-background py-8 sm:py-9"
    >
      <div className="mx-auto mb-5 max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-medium text-muted-foreground">
          Authorized Brand Partners
        </p>
      </div>

      <div className="marquee-wrapper relative overflow-hidden py-1">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-background to-transparent sm:w-32"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-background to-transparent sm:w-32"
        />

        <div className="animate-marquee flex w-max items-center gap-10 px-4 sm:gap-16 lg:gap-20">
          {trackItems.map((brand, index) => (
            <div
              key={`${brand.id}-${index}`}
              className="flex shrink-0 items-center justify-center opacity-85 transition-opacity duration-300 hover:opacity-100"
            >
              <BrandLogo
                brandId={brand.id}
                brandName={brand.name}
                logoUrl={brand.logoUrl}
                className="h-7 sm:h-9"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
