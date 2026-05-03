import { Minus, Plus } from "lucide-react";

const Quantity = ({ qty, setQty }) => {
  return (
    <div className="flex items-center border border-default rounded-md overflow-hidden">
      <button
        onClick={() => setQty(qty > 1 ? qty - 1 : 1)}
        className="px-3 py-2 hover:bg-gray-light"
      >
        <Minus size={16} />
      </button>

      <span className="px-4">{qty}</span>

      <button
        onClick={() => setQty(qty + 1)}
        className="px-3 py-2 hover:bg-gray-light"
      >
        <Plus size={16} />
      </button>
    </div>
  );
};

export default Quantity;