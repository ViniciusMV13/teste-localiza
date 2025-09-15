import { useProducts } from '../../hooks/useProducts';
import type { Product } from '../../services/productsService';

interface UseHomeReturn {
  firstCarouselItems: {
    id: number;
    title: string;
    price: string;
    rating: number;
    image: string;
  }[];
  secondCarouselItems: {
    id: number;
    title: string;
    price: string;
    rating: number;
    image: string;
  }[];
  loading: boolean;
  error: string | null;
}

const transformProduct = (product: Product) => ({
  id: product.id,
  title: product.title,
  price: product.price.toFixed(2),
  rating: product.rating,
  image: product.thumbnail,
});

export const useHome = (): UseHomeReturn => {
  const { data, isLoading, error } = useProducts({ limit: 20 });

  const products = data?.products || [];

  const firstCarouselItems = products.slice(0, 10).map(transformProduct);
  const secondCarouselItems = products.slice(10, 20).map(transformProduct);

  return {
    firstCarouselItems,
    secondCarouselItems,
    loading: isLoading,
    error: error ? (error as Error).message : null,
  };
};

