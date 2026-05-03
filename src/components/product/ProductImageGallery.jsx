import InnerImageZoom from "react-inner-image-zoom";
import "react-inner-image-zoom/lib/styles.min.css";
import { useState } from "react";

const ProductImageGallery = ({ product }) => {
  const [activeImage, setActiveImage] = useState(
    product?.images?.[0] || product?.image
  );

  const images = product.images || [product.image];

  return (
    <div className="flex gap-4">

      {/* 🔹 Desktop Thumbnails */}
      <div className="hidden md:flex flex-col gap-3">
        {images.map((img, i) => (
          <img
            key={i}
            src={img}
            onClick={() => setActiveImage(img)}
            className={`
              h-16 w-16 object-contain border rounded-md cursor-pointer transition
              ${activeImage === img
                ? "border-primary scale-105"
                : "border-default hover:border-primary"}
            `}
          />
        ))}
      </div>

      {/* 🔥 MAIN IMAGE WITH ZOOM */}
      <div className="flex-1 bg-white rounded-xl border border-default p-4 flex justify-center items-center h-[300px] md:h-[450px] overflow-hidden">

        <InnerImageZoom
          src={activeImage}
          zoomSrc={activeImage}
          zoomType="hover"   // 🔥 hover zoom
          zoomScale={1.5}
          className="object-contain"
        />

      </div>
    </div>
  );
};

export default ProductImageGallery;