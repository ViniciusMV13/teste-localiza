import { useState, useEffect, useMemo } from 'react';

interface UseProductImagesProps {
  product?: {
    images?: string[];
    thumbnail: string;
    title: string;
  };
}

export const useProductImages = ({ product }: UseProductImagesProps) => {
  const [selectedImage, setSelectedImage] = useState<string>('');
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [currentImageIndex, setCurrentImageIndex] = useState<number>(0);

  const productImages = useMemo(() => product?.images || [], [product?.images]);

  const handleThumbnailClick = (image: string, index: number) => {
    setSelectedImage(image);
    setCurrentImageIndex(index);
  };

  const handleMainImageClick = () => {
    setIsModalOpen(true);
    setCurrentImageIndex(selectedImage ? productImages.indexOf(selectedImage) : 0);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  const navigateImage = (direction: 'prev' | 'next') => {
    const newIndex = direction === 'prev'
      ? (currentImageIndex - 1 + productImages.length) % productImages.length
      : (currentImageIndex + 1) % productImages.length;
    setCurrentImageIndex(newIndex);
  };


  useEffect(() => {
    if (product && productImages.length > 0) {
      setSelectedImage(productImages[0]);
      setCurrentImageIndex(0);
    } else {
      setSelectedImage('');
      setCurrentImageIndex(0);
    }
  }, [product, productImages]);

  return {
    selectedImage,
    isModalOpen,
    currentImageIndex,
    productImages,
    handleThumbnailClick,
    handleMainImageClick,
    closeModal,
    navigateImage,
    setCurrentImageIndex,
  };
};

