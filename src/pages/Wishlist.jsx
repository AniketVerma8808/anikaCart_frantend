import { useShop } from "../context/ShopContext";
import { Heart, ShoppingCart, Trash2 } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Wishlist = () => {
  const { wishlist, toggleWishlist, addToCart } = useShop();
  const navigate = useNavigate();

  if (wishlist.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
        <Heart size={60} className="text-light mb-4" />
        <h2 className="text-xl font-semibold mb-2">
          Your Wishlist is Empty ❤️
        </h2>
        <p className="text-light mb-4">
          Save items you like and buy them later.
        </p>

        <button
          onClick={() => navigate("/")}
          className="bg-primary text-white px-6 py-2 rounded-lg"
        >
          Continue Shopping
        </button>
      </div>
    );
  }

  return (
    <section className="bg-surface py-6 md:py-10">
      <div className="max-w-6xl mx-auto px-3 md:px-4">

        <h1 className="text-xl md:text-2xl font-semibold mb-6">
          ❤️ My Wishlist ({wishlist.length})
        </h1>

        <div className="space-y-4">

          {wishlist.map((item) => (
            <div
              key={item.id}
              className="bg-white border border-default rounded-xl p-4 flex flex-col md:flex-row gap-4 items-center"
            >
              {/* IMAGE */}
              <img
                src={item.image}
                alt={item.name}
                className="h-24 w-24 object-contain cursor-pointer"
                onClick={() => navigate(`/product/${item.id}`)}
              />

              {/* INFO */}
              <div className="flex-1 text-center md:text-left">
                <h3 className="font-medium">{item.name}</h3>

                <div className="flex justify-center md:justify-start gap-2 mt-1">
                  <span className="font-semibold text-secondary">
                    ₹{item.price}
                  </span>

                  <span className="line-through text-light text-sm">
                    ₹{item.oldPrice}
                  </span>
                </div>
              </div>

              {/* ACTIONS */}
              <div className="flex gap-3">

                {/* Add to Cart */}
                <button
                  onClick={() => addToCart(item, 1)}
                  className="flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-lg"
                >
                  <ShoppingCart size={16} />
                  Add to Cart
                </button>

                {/* Remove */}
                <button
                  onClick={() => toggleWishlist(item)}
                  className="flex items-center gap-2 border border-default px-4 py-2 rounded-lg hover:bg-gray-light"
                >
                  <Trash2 size={16} />
                  Remove
                </button>

              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
};

export default Wishlist;