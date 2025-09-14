import { IconArrowLeft, IconArrowRight, IconX } from "@tabler/icons-react";

interface ImageModalProps {
  isOpen: boolean;
  images: string[];
  currentIndex: number;
  productTitle: string;
  onClose: () => void;
  onNavigate: (direction: 'prev' | 'next') => void;
  onImageSelect: (index: number) => void;
}

export default function ImageModal({
  isOpen,
  images,
  currentIndex,
  productTitle,
  onClose,
  onNavigate,
  onImageSelect
}: ImageModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-gray-800/80 flex items-center justify-center z-50" onClick={onClose}>
      <div className="relative max-w-4xl  max-h-[90vh] w-full mx-4" onClick={(e) => e.stopPropagation()}>
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-900 text-2xl bg-white hover:text-gray-400 z-10 bg-opacity-50 rounded-full w-10 h-10 flex items-center justify-center border border-gray-100 shadow-sm"
        >
          <IconX />
        </button>

        {images.length > 1 && (
          <button
            onClick={() => onNavigate('prev')}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-900 text-3xl hover:text-gray-400 z-10 bg-white bg-opacity-50 rounded-full w-12 h-12 flex items-center justify-center border border-gray-100 shadow-sm"
          >
            <IconArrowLeft />
          </button>
        )}

        {/* Botão próximo */}
        {images.length > 1 && (
          <button
            onClick={() => onNavigate('next')}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-900 text-3xl hover:text-gray-400 z-10 bg-white bg-opacity-50 rounded-full w-12 h-12 flex items-center justify-center border border-gray-100 shadow-sm"
          >
            <IconArrowRight />
          </button>
        )}

        {/* Imagem principal */}
        <div className="flex items-center justify-center">
          <img
            src={images[currentIndex]}
            alt={`${productTitle} - imagem ${currentIndex + 1}`}
            className="max-w-full max-h-[90vh] object-contain rounded-lg"
          />
        </div>

        {/* Indicador de posição */}
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 text-white bg-black bg-opacity-50 px-3 py-1 rounded-full">
          {currentIndex + 1} / {images.length}
        </div>

        {/* Thumbnails na parte inferior */}
        {images.length > 1 && (
          <div className="absolute bottom-16 left-1/2 transform -translate-x-1/2 flex gap-2 bg-white bg-opacity-50 p-2 rounded-lg max-w-[90vw] overflow-x-auto">
            {images.map((image, index) => (
              <img
                key={index}
                src={image}
                alt={`Thumbnail ${index + 1}`}
                className={`w-12 h-12 object-cover rounded cursor-pointer border-2 flex-shrink-0 ${index === currentIndex ? 'border-gray-900' : 'border-transparent'
                  } hover:border-gray-300`}
                onClick={() => onImageSelect(index)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}