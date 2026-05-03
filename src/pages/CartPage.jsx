import { useShop } from "../context/ShopContext";
import { Minus, Plus, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";

const CartPage = () => {
  const { cart, removeFromCart, updateQty } = useShop();

  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  const totalMrp = cart.reduce(
    (sum, item) => sum + item.oldPrice * item.qty,
    0
  );

  const discount = totalMrp - totalPrice;

  if (cart.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center">
        <h2 className="text-xl font-semibold mb-2">
          Your Cart is Empty 🛒
        </h2>
        <p className="text-light mb-4">
          Add some products to get started
        </p>
        <Link to="/" className="btn btn-primary">
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <section className="bg-surface py-6 md:py-10">
      <div className="max-w-7xl mx-auto px-3 md:px-4">

        <h1 className="text-xl md:text-2xl font-semibold mb-6">
          My Cart ({totalItems})
        </h1>

        <div className="grid lg:grid-cols-3 gap-6">

          {/* ================= LEFT CART ITEMS ================= */}
          <div className="lg:col-span-2 space-y-4">

            {cart.map((item) => (
              <div
                key={item.id}
                className="card flex flex-col sm:flex-row gap-4 items-center"
              >

                {/* IMAGE */}
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-24 w-24 object-contain"
                />

                {/* DETAILS */}
                <div className="flex-1 w-full">
                  <h3 className="font-medium text-sm md:text-base">
                    {item.name}
                  </h3>

                  {/* PRICE */}
                  <div className="flex items-center gap-2 mt-1">
                    <span className="font-semibold text-secondary">
                      ₹{item.price}
                    </span>
                    <span className="line-through text-light text-sm">
                      ₹{item.oldPrice}
                    </span>
                  </div>

                  {/* ACTIONS */}
                  <div className="flex items-center justify-between mt-3">

                    {/* QTY */}
                    <div className="flex items-center border border-default rounded-md">
                      <button
                        onClick={() =>
                          updateQty(
                            item.id,
                            item.qty > 1 ? item.qty - 1 : 1
                          )
                        }
                        className="px-3 py-1"
                      >
                        <Minus size={14} />
                      </button>

                      <span className="px-3 text-sm">
                        {item.qty}
                      </span>

                      <button
                        onClick={() =>
                          updateQty(item.id, item.qty + 1)
                        }
                        className="px-3 py-1"
                      >
                        <Plus size={14} />
                      </button>
                    </div>

                    {/* REMOVE */}
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-red-500 flex items-center gap-1 text-sm"
                    >
                      <Trash2 size={16} />
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}

          </div>

          {/* ================= RIGHT SUMMARY ================= */}
          <div className="card h-fit sticky top-24">

            <h2 className="font-semibold mb-4">
              Price Details
            </h2>

            <div className="space-y-2 text-sm">

              <div className="flex justify-between">
                <span>Price ({totalItems} items)</span>
                <span>₹{totalMrp}</span>
              </div>

              <div className="flex justify-between text-green-600">
                <span>Discount</span>
                <span>- ₹{discount}</span>
              </div>

              <div className="flex justify-between">
                <span>Delivery</span>
                <span className="text-green-600">
                  Free
                </span>
              </div>

              <hr />

              <div className="flex justify-between font-semibold text-base">
                <span>Total Amount</span>
                <span>₹{totalPrice}</span>
              </div>

            </div>

            <button className="btn btn-primary w-full mt-4">
              Place Order
            </button>

          </div>

        </div>

      </div>
    </section>
  );
};

export default CartPage;