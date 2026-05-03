import { Link } from "react-router-dom";

const customProducts = [
  { id: 1, name: "Custom Mug", image: "/images/custom1.jpg", price: 25 },
  {
    id: 2,
    name: "Personalized T-shirt",
    image: "/images/custom2.jpg",
    price: 35,
  },
];

const CustomProducts = () => (
  <section className="max-w-7xl mx-auto py-16 px-6">
    <h2 className="text-3xl font-heading text-secondary mb-8">
      Custom Products
    </h2>
    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
      {customProducts.map((product) => (
        <Link
          key={product.id}
          to={`/product/${product.id}`}
          className="bg-white rounded-xl shadow-lg overflow-hidden group"
        >
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="p-4">
            <h3 className="text-secondary font-medium">{product.name}</h3>
            <p className="text-primary font-semibold mt-2">${product.price}</p>
          </div>
        </Link>
      ))}
    </div>
  </section>
);

export default CustomProducts;
