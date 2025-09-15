import { useProducts } from '../../hooks/useProducts';
import type { Product } from '../../services/productsService';

interface UseProductsReturn {
  carouselItems: {
    id: number;
    title: string;
    price: string;
    rating: number;
    image: string;
  }[];
  loading: boolean;
  errorCarousel: string | null;
}

const transformProduct = (product: Product) => ({
  id: product.id,
  title: product.title,
  price: product.price.toFixed(2),
  rating: product.rating,
  image: product.thumbnail,
  images: product.images,
});

export const useProductsID = (): UseProductsReturn => {

  const { data, isLoading, error } = useProducts({ limit: 10 });

  const products = data?.products || [];


  const carouselItems = products.map(transformProduct);

  return {
    carouselItems,
    loading: isLoading,
    errorCarousel: error ? (error as Error).message : null,
  };
};

