import ProductCard from "../../components/product/ProductCard";

const BestSellers = ({ products = [] }) => {
  return (
    <section className="max-w-7xl mx-auto px-3 md:px-4 py-10">

      {/* ================= HEADER ================= */}
      <div className="mb-5">
        <h2 className="text-xl md:text-2xl font-heading font-semibold text-secondary">
          Best Sellers
        </h2>
        <p className="text-sm text-light mt-1">
          Most trusted and top purchased products 🏆
        </p>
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

export default BestSellers;