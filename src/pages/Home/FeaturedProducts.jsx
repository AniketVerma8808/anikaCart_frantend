import ProductCard from "../../components/product/ProductCard";

const FeaturedProducts = ({ products }) => {
  return (
    <section className="max-w-7xl mx-auto px-3 md:px-4 py-6">

      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl md:text-2xl font-heading font-semibold">
  Featured Products
</h2>

        <span className="text-primary text-sm cursor-pointer">
          View All
        </span>
      </div>

      {/* Grid */}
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

export default FeaturedProducts;