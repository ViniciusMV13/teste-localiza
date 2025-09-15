interface ProductMainImageProps {
  product: {
    thumbnail: string;
    title: string;
  };
  selectedImage: string;
  onImageClick: () => void;
}

export default function ProductMainImage({
  product,
  selectedImage,
  onImageClick,
}: ProductMainImageProps) {
  return (
    <div className='flex-shrink-0 w-[300px] h-[300px] lg:w-[200px] lg:h-[200px] xl:w-[300px] xl:h-[300px] my-auto'>
      <img
        className='rounded-[20px] w-full h-full object-cover cursor-pointer hover:opacity-90 transition-opacity'
        src={selectedImage || product.thumbnail}
        alt={product.title}
        onClick={onImageClick}
      />
    </div>
  );
}


