import ProductCard from "../../components/product/ProductCard";

const NewArrivals = ({ products = [] }) => {
  return (
    <section className="max-w-7xl mx-auto px-3 md:px-4 py-10">

      {/* ================= HEADER ================= */}
      <div className="flex items-end justify-between mb-5">

        <div>
          <h2 className="text-xl md:text-2xl font-heading font-semibold text-secondary">
            New Arrivals
          </h2>
          <p className="text-sm text-light mt-1">
            Freshly added products you don’t want to miss ✨
          </p>
        </div>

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

export default NewArrivals;