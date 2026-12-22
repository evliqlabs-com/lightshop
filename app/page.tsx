import { HeroShowroom } from "@/components/sections/hero-showroom";
import { BrandTicker } from "@/components/sections/brand-ticker";
import { CategoryShowcase } from "@/components/sections/category-showcase";
import { KelvinStudio } from "@/components/sections/kelvin-studio";
import { FeaturedProducts } from "@/components/sections/featured-products";
import { GoogleReviews } from "@/components/sections/google-reviews";
import { ShowroomCta } from "@/components/sections/showroom-cta";

export default function HomePage() {
  return (
    <>
      <HeroShowroom />
      <CategoryShowcase />
      <BrandTicker />
      <KelvinStudio />
      <FeaturedProducts />
      <GoogleReviews limit={3} />
      <ShowroomCta />
    </>
  );
}
