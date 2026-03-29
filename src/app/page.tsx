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
    <>
      <HeroShop />
      <TrustBadges />
      <FeaturedProducts />
      <Categories />
      <BestSellers />
      <NewArrivals />
      <Reviews />
      <Newsletter />
    </>
  );
}
