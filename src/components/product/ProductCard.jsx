import { Heart, Star, ShoppingCart } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useShop } from "../../context/ShopContext";

const ProductCard = ({ product }) => {
  const { addToCart, toggleWishlist, isInWishlist } = useShop();
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(`/product/${product.id}`)}
      className="
        card group relative overflow-hidden
        hover:-translate-y-2 hover:shadow-hover
        transition-slow
      "
    >
      {/* 🔥 Discount Badge */}
      {product.discount && (
        <span className="absolute top-3 left-3 bg-primary text-white text-xs px-2 py-1 rounded-md z-10">
          {product.discount}
        </span>
      )}

      {/* ❤️ Wishlist */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          toggleWishlist(product);
        }}
        className="absolute top-3 right-3 z-10 bg-white p-2 rounded-full shadow-soft hover:scale-110 transition"
      >
        <Heart
          size={16}
          className={isInWishlist(product.id) ? "text-primary" : "text-light"}
        />
      </button>

      {/* 🖼️ IMAGE */}
      <div className="relative h-40 md:h-48 flex items-center justify-center mb-4 bg-gray-light rounded-lg overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="h-full object-contain group-hover:scale-110 transition duration-500"
        />

        {/* 🔥 Hover Overlay */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition" />
      </div>

      {/* 📝 CONTENT */}
      <div className="px-1">
        {/* Title */}
        <h3 className="text-sm font-medium line-clamp-2 mb-1">
          {product.name}
        </h3>

        {/* ⭐ Rating */}
        <div className="flex items-center gap-1 text-xs mb-2">
          <div className="flex text-yellow-400">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={12} fill="currentColor" />
            ))}
          </div>
          <span className="text-light">({product.reviews})</span>
        </div>

        {/* 💰 Price */}
        <div className="flex items-center gap-2 text-sm mb-3">
          <span className="font-semibold text-secondary">₹{product.price}</span>

          <span className="line-through text-light text-xs">
            ₹{product.oldPrice}
          </span>
        </div>

        {/* 🛒 BUTTON */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            addToCart(product, 1);
          }}
          className="
            w-full flex items-center justify-center gap-2
            py-2 rounded-lg text-sm
            bg-primary text-white
            hover:scale-105 transition
          "
        >
          <ShoppingCart size={16} />
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
