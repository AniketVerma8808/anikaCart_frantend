import ProductCard from "../../components/product/ProductCard";
import { TrendingUp } from "lucide-react";

const TrendingProducts = ({ products = [] }) => {
  return (
    <section className="max-w-7xl mx-auto px-3 md:px-4 py-8">

      {/* ================= HEADER ================= */}
      <div className="flex items-center justify-between mb-5">

        {/* Left Title */}
        <div className="flex items-center gap-2">
          <div className="bg-primary/10 p-2 rounded-lg">
            <TrendingUp size={18} className="text-primary" />
          </div>

          <div>
            <h2 className="text-xl md:text-2xl font-heading font-semibold">
              Trending Products
            </h2>
            <p className="text-xs text-light">
              Most popular picks right now 🔥
            </p>
          </div>
        </div>

        {/* Right Action */}
        <button className="text-primary text-sm font-medium hover:underline transition">
          View All
        </button>
      </div>

      {/* ================= GRID ================= */}
      <div className="
        grid
        grid-cols-2
        sm:grid-cols-3
        md:grid-cols-4
        lg:grid-cols-5
        gap-3 md:gap-5
      ">
        {products.map((item) => (
          <ProductCard key={item.id} product={item} />
        ))}
      </div>

    </section>
  );
};

export default TrendingProducts;