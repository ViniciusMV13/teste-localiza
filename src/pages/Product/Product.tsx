import { useParams } from 'react-router-dom';
import { useProduct } from '../../hooks/useProducts';
import { useProductsID } from './useProducts';
import { useProductImages } from './useProductImages';
import CarouselEdited from '@/components/Carousel';
import ImageModal from '@/components/ImageModal';
import LoadingState from '@/components/LoadingState';
import ProductImageGallery from '@/pages/Product/components/ProductImageGallery';
import ProductMainImage from '@/pages/Product/components/ProductMainImage';
import ProductInfo from '@/pages/Product/components/ProductInfo';
import ProductPurchase from '@/pages/Product/components/ProductPurchase';
import { formatPrice, calculateInstallment } from '@/lib/utils';

export default function Product() {
  const { carouselItems, loading, errorCarousel } = useProductsID();
  const { id } = useParams<{ id: string }>();
  const productId = Number(id);

  const { data: product, isLoading, error } = useProduct({ id: productId });

  const {
    selectedImage,
    isModalOpen,
    currentImageIndex,
    productImages,
    handleThumbnailClick,
    handleMainImageClick,
    closeModal,
    navigateImage,
    setCurrentImageIndex,
  } = useProductImages({ product });

  if (isLoading || error || !product) {
    return (
      <LoadingState
        isLoading={isLoading}
        error={error}
        hasProduct={!!product}
      />
    );
  }

  const formattedPrice = formatPrice(product!.price);
  const formattedInstallment = calculateInstallment(product!.price);

  return (
    <>
      <div className="flex flex-col max-w-[1420px]  px-4 lg:px-12.5 py-12.5 mx-auto gap-9">
        <div className='bg-gray-300 w-full flex flex-col lg:flex-row rounded-[20px] justify-between px-4 py-4 sm:px-6 sm:py-6 xl:py-12.5 xl:px-12.5 gap-10 overflow-hidden'>

          <div className='flex flex-col md:flex-row bg-white md:h-[500px]  lg:max-w-[740px] xl:max-w-full rounded-[20px] w-full p-5 gap-5'>

            <div className='flex'>
              <ProductImageGallery
                product={product!}
                selectedImage={selectedImage}
                onThumbnailClick={handleThumbnailClick}
              />

              <ProductMainImage
                product={product!}
                selectedImage={selectedImage}
                onImageClick={handleMainImageClick}
              />
            </div>

            <ProductInfo
              product={product!}
              formattedPrice={formattedPrice}
              formattedInstallment={formattedInstallment}
            />
          </div>

          <ProductPurchase
            formattedPrice={formattedPrice}
            formattedInstallment={formattedInstallment}
            product={product!}
          />
        </div>
      </div>

      <div className="flex flex-col max-w-[1420px] px-4 lg:px-12.5 mx-auto">
        <div className='flex flex-col gap-9 text-2xl font-bold px-4 lg:px-0.5'>
          <p className='text-success'>Produtos que você pode gostar</p>
          <CarouselEdited
            items={carouselItems}
            loading={loading}
            error={errorCarousel || undefined}
          />
        </div>
      </div>

      <ImageModal
        isOpen={isModalOpen}
        images={productImages}
        currentIndex={currentImageIndex}
        productTitle={product!.title}
        onClose={closeModal}
        onNavigate={navigateImage}
        onImageSelect={setCurrentImageIndex}
      />
    </>
  );
}


