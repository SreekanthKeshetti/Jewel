import FeaturedProducts from "../components/FeaturedProducts";
import Hero from "../components/Hero";
import LuxeWorld from "../components/LuxeWorld";
import OurPromise from "../components/OurPromise";
import OurServices from "../components/OurServices";
import ShopByCategory from "../components/ShopByCategory";
const HomePage = () => {
  return (
    <>
      <Hero />
      <ShopByCategory />
      <FeaturedProducts />
      <OurServices />
      <LuxeWorld />
      <OurPromise />
    </>
  );
};
export default HomePage;
