const ProductThumbnailsMobile = ({ images, activeImage, setActiveImage }) => {
  return (
    <div className="flex gap-3 mt-4 md:hidden overflow-x-auto scrollbar-hide">
      {images.map((img, i) => (
        <img
          key={i}
          src={img}
          onClick={() => setActiveImage(img)}
          className={`
            h-16 w-16 object-contain border rounded-md cursor-pointer
            ${activeImage === img
              ? "border-primary"
              : "border-default"}
          `}
        />
      ))}
    </div>
  );
};

export default ProductThumbnailsMobile;