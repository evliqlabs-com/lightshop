import { HeroShowroom } from "@/components/sections/hero-showroom";
import { BrandTicker } from "@/components/sections/brand-ticker";
import { CategoryShowcase } from "@/components/sections/category-showcase";
import { KelvinStudio } from "@/components/sections/kelvin-studio";
import { FeaturedProducts } from "@/components/sections/featured-products";
import { GoogleReviews } from "@/components/sections/google-reviews";
import { ShowroomCta } from "@/components/sections/showroom-cta";
import { getSiteStore } from "@/lib/site-store";

export default async function HomePage() {
  const store = await getSiteStore();

  return (
    <>
      <HeroShowroom
        items={store.heroLamps}
        brandName={store.showroom.brandName}
      />
      <CategoryShowcase categories={store.categories} />
      <BrandTicker brands={store.brands} />
      <KelvinStudio />
      <FeaturedProducts products={store.products} />
      <GoogleReviews
        limit={3}
        initialReviews={store.reviews}
        showroom={store.showroom}
      />
      <ShowroomCta showroom={store.showroom} />
    </>
  );
}
