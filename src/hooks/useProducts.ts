import { useQuery } from '@tanstack/react-query';
import { ProductsService } from '../services/productsService';
import type { GetProductsParams, GetProductParams } from '../services/productsService';

export const useProducts = (params: GetProductsParams = {}) => {
  return useQuery({
    queryKey: ['products', params],
    queryFn: () => ProductsService.getProducts(params),
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
  });
};

export const useProduct = (params: GetProductParams) => {
  return useQuery({
    queryKey: ['product', params.id],
    queryFn: () => ProductsService.getProductById(params),
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
    enabled: !!params.id,
  });
};

export const useCategories = () => {
  return useQuery({
    queryKey: ['categories'],
    queryFn: () => ProductsService.getCategories(),
    staleTime: 10 * 60 * 1000,
    gcTime: 30 * 60 * 1000,
  });
};


export const useProductsByCategory = (category: string, limit: number = 30) => {
  return useQuery({
    queryKey: ['products', 'category', category, limit],
    queryFn: () => ProductsService.getProductsByCategory(category, limit),
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
    enabled: !!category,
  });
};

export const useSearchProducts = (search: string, limit: number = 30) => {
  return useQuery({
    queryKey: ['products', 'search', search, limit],
    queryFn: () => ProductsService.searchProducts(search, limit),
    staleTime: 2 * 60 * 1000,
    gcTime: 5 * 60 * 1000,
    enabled: !!search && search.length > 2,
  });
};

