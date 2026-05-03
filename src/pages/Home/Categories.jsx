import { Link } from "react-router-dom";

const categories = [
  {
    name: "Fashion",
    image:
      "https://cdn-icons-png.flaticon.com/512/892/892458.png",
  },
  {
    name: "Beauty",
    image:
      "https://cdn-icons-png.flaticon.com/512/3163/3163203.png",
  },
  {
    name: "Electronics",
    image:
      "https://cdn-icons-png.flaticon.com/512/1041/1041880.png",
  },
  {
    name: "Home & Living",
    image:
      "https://cdn-icons-png.flaticon.com/512/619/619034.png",
  },
  {
    name: "Footwear",
    image:
      "https://cdn-icons-png.flaticon.com/512/2589/2589874.png",
  },
  {
    name: "Watches",
    image:
      "https://cdn-icons-png.flaticon.com/512/992/992700.png",
  },
  {
    name: "Bags",
    image:
      "https://cdn-icons-png.flaticon.com/512/3081/3081559.png",
  },
  {
    name: "More",
    image:
      "https://cdn-icons-png.flaticon.com/512/1828/1828817.png",
  },
];

const Categories = () => {
  return (
    
    <section className="max-w-7xl mx-auto px-4 py-4">

  <div className="grid grid-cols-4 md:grid-cols-8 gap-3">

    {categories.map((cat) => (
      <Link
        key={cat.name}
        to={`/category/${cat.name.toLowerCase()}`}
        className="
          bg-white border border-default rounded-lg 
          flex flex-col items-center justify-center 
          py-4 px-2 
          hover:shadow-hover 
          transition-fast
        "
      >
        <img
          src={cat.image}
          alt={cat.name}
          className="w-10 h-10 md:w-12 md:h-12 object-contain mb-2"
        />

        <span className="text-xs md:text-sm text-light font-medium">
          {cat.name}
        </span>
      </Link>
    ))}

  </div>
</section>
  );
};

export default Categories;