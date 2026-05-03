import { useParams } from "react-router-dom";
import ProductDetails from "../components/product/ProductDetails";
import { getProductById } from "../data/products";

const ProductPage = () => {
  const { id } = useParams();

  const product = getProductById(id);

  if (!product) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center text-light">
        Product not found
      </div>
    );
  }

  return <ProductDetails product={product} />;
};

export default ProductPage;