import BestSellers from "./BestSellers";
import Categories from "./Categories";
import FeaturedProducts from "./FeaturedProducts";
import Hero from "./Hero";
import Newsletter from "./Newsletter";
import { featuredProducts ,trendingProducts,bestsellerProducts,newArrivals } from "../../data/products";
import DealsBanner from "./DealsBanner";
import TrendingProducts from "./TrendingProducts";
import NewArrivals from "./NewArrivals";
import Testimonials from "./Testimonials";

const Home = () => {
  return (
    <>
      <Hero/>
      <Categories />
      <FeaturedProducts products={featuredProducts} />
      <DealsBanner/>
      <TrendingProducts products={trendingProducts}/>
      <BestSellers products={bestsellerProducts} />
      <NewArrivals products={newArrivals } />
      <Testimonials/>
      <Newsletter />
    </>
  );
};
export default Home;
