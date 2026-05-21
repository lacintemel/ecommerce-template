import HeroShop from "@/components/sections/HeroShop";
import TrustBadges from "@/components/sections/TrustBadges";
import FeaturedProducts from "@/components/sections/FeaturedProducts";
import Categories from "@/components/sections/Categories";
import BestSellers from "@/components/sections/BestSellers";
import NewArrivals from "@/components/sections/NewArrivals";
import Reviews from "@/components/sections/Reviews";
import Newsletter from "@/components/sections/Newsletter";

export default function Home() {
  return (
    <main className="bg-[var(--color-background)]">
      <HeroShop />
      <TrustBadges />
      <FeaturedProducts />
      <Categories />
      <div className="relative">
        <div className="absolute inset-0 bg-gradient-to-b from-[var(--color-background-subtle)]/30 to-transparent pointer-events-none" />
        <BestSellers />
        <NewArrivals />
      </div>
      <Reviews />
      <Newsletter />
    </main>
  );
}
