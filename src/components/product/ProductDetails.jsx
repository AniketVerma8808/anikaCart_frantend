import { useState } from "react";
import { Heart, ShoppingCart } from "lucide-react";
import Rating from "../common/Rating";
import Quantity from "../common/Quantity";
import ProductImageGallery from "./ProductImageGallery";
import { useShop } from "../../context/ShopContext";

const ProductDetails = ({ product }) => {
  const [qty, setQty] = useState(1);
  const { addToCart, toggleWishlist, isInWishlist } = useShop();

  return (
    <section className="bg-surface py-6 md:py-10">
      <div className="max-w-7xl mx-auto px-3 md:px-4">
        {/* 🔹 Breadcrumb */}
        <p className="text-sm text-light mb-4">
          Home / {product.category || "Category"} /{" "}
          <span className="text-secondary">{product.name}</span>
        </p>

        <div className="grid md:grid-cols-2 gap-8 md:gap-12">
          {/* 🔥 LEFT IMAGE COMPONENT */}
          <ProductImageGallery product={product} />

          {/* ================= RIGHT CONTENT ================= */}
          <div className="md:sticky md:top-24 h-fit">
            <h1 className="text-xl md:text-3xl font-semibold mb-2">
              {product.name}
            </h1>

            <Rating reviews={product.reviews} />

            {/* Price */}
            <div className="flex items-center gap-3 my-4">
              <span className="text-2xl md:text-3xl font-bold text-secondary">
                ₹{product.price}
              </span>

              <span className="line-through text-light">
                ₹{product.oldPrice}
              </span>

              <span className="bg-primary/10 text-primary px-2 py-1 rounded text-sm font-medium">
                {product.discount}
              </span>
            </div>

            <p className="text-light text-sm mb-5 leading-relaxed">
              {product.description}
            </p>

            {/* Quantity */}
            <div className="flex items-center gap-3 mb-6">
              <span className="text-sm font-medium">Quantity:</span>
              <Quantity qty={qty} setQty={setQty} />
            </div>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => addToCart(product, qty)}
                className="flex-1 flex items-center justify-center gap-2 bg-primary text-white py-3 rounded-lg hover:scale-105 transition"
              >
                <ShoppingCart size={18} />
                Add to Cart
              </button>
              <button
                onClick={() => toggleWishlist(product)}
                className={`flex-1 flex items-center justify-center gap-2 border border-default py-3 rounded-lg hover:bg-gray-light transition ${
                  isInWishlist(product.id) ? "text-primary border-primary" : ""
                }`}
              >
                <Heart size={18} />
                Wishlist
              </button>
            </div>

            {/* Extra Info */}
            <div className="mt-6 space-y-2 text-sm text-light">
              <p>🚚 Free Delivery Available</p>
              <p>🔄 7 Days Replacement</p>
              <p>🔒 Secure Payment</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductDetails;
