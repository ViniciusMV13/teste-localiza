interface ProductImageGalleryProps {
  product: {
    images?: string[];
    thumbnail: string;
    title: string;
  };
  selectedImage: string;
  onThumbnailClick: (image: string, index: number) => void;
}

export default function ProductImageGallery({
  product,
  selectedImage,
  onThumbnailClick,
}: ProductImageGalleryProps) {
  const productImages = product?.images || [];

  return (
    <div className='flex flex-col gap-2'>
      {productImages.length > 0 && (
        <>
          {productImages.slice(0, 6).map((image, index) => (
            <div
              key={index}
              className={`w-[80px] h-[80px] mb-2 border-2 rounded-lg overflow-hidden cursor-pointer transition-all ${selectedImage === image
                ? 'border-primary-900'
                : 'border-gray-100/70 hover:border-primary-300'
                }`}
              onClick={() => onThumbnailClick(image, index)}
            >
              <img
                src={image}
                alt={`${product.title} - imagem ${index + 1}`}
                className='w-full h-full object-cover'
              />
            </div>
          ))}
        </>
      )}
      <div className='w-[80px] h-[80px]'></div>
    </div>
  );
}


