import { IconSortDescending } from "@tabler/icons-react";
import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { ProductsService } from "@/services/productsService";
import type { Product, GetProductsParams } from "@/services/productsService";
import Card from "@/components/Card";

export default function AllProducts() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<'title' | 'price'>((searchParams.get('sortBy') as 'title' | 'price') || 'title');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>((searchParams.get('order') as 'asc' | 'desc') || 'asc');
  const [showFilters, setShowFilters] = useState(false);

  const fetchProducts = async (params: GetProductsParams = {}) => {
    setLoading(true);
    setError(null);

    try {
      const response = await ProductsService.getProducts({
        limit: 100,
        ...params
      });
      setProducts(response.products);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao carregar produtos');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const urlSearch = searchParams.get('search');
    const urlSortBy = searchParams.get('sortBy') as 'title' | 'price';
    const urlOrder = searchParams.get('order') as 'asc' | 'desc';

    const params: GetProductsParams = {};

    if (urlSearch) {
      params.search = urlSearch;
    }

    if (urlSortBy) {
      params.sortBy = urlSortBy;
    }

    if (urlOrder) {
      params.order = urlOrder;
    }

    fetchProducts(params);
  }, [searchParams]);

  const handleFilterChange = (newSortBy: 'title' | 'price', newOrder: 'asc' | 'desc') => {
    setSortBy(newSortBy);
    setSortOrder(newOrder);

    const newParams = new URLSearchParams(searchParams);
    newParams.set('sortBy', newSortBy);
    newParams.set('order', newOrder);

    const currentSearch = searchParams.get('search');
    if (currentSearch) {
      newParams.set('search', currentSearch);
    }

    setSearchParams(newParams);
  };

  return (
    <div className="flex flex-col max-w-[1420px] w-full px-4 md:px-7.5 mx-auto">
      <div className="py-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <p className="text-3xl font-bold text-primary-900">Todos os produtos</p>
        <div
          className="flex items-center gap-2 cursor-pointer text-primary-900"
          onClick={() => setShowFilters(!showFilters)}
        >
          <p className="text-lg text-primary-900">Filtrar</p>
          <IconSortDescending />
        </div>
      </div>

      {showFilters && (
        <div className="mb-6 p-4 bg-gray-100 rounded-lg">
          <p className="text-lg font-semibold mb-3">Ordenar por:</p>
          <div className="flex gap-4 flex-wrap">
            <button
              onClick={() => handleFilterChange('title', 'asc')}
              className={`px-4 py-2 rounded-md ${sortBy === 'title' && sortOrder === 'asc'
                ? 'bg-primary-800 text-white'
                : 'bg-white border border-gray-300 text-gray-700'
                }`}
            >
              Nome A-Z
            </button>
            <button
              onClick={() => handleFilterChange('title', 'desc')}
              className={`px-4 py-2 rounded-md ${sortBy === 'title' && sortOrder === 'desc'
                ? 'bg-primary-800 text-white'
                : 'bg-white border border-gray-300 text-gray-700'
                }`}
            >
              Nome Z-A
            </button>
            <button
              onClick={() => handleFilterChange('price', 'asc')}
              className={`px-4 py-2 rounded-md ${sortBy === 'price' && sortOrder === 'asc'
                ? 'bg-primary-800 text-white'
                : 'bg-white border border-gray-300 text-gray-700'
                }`}
            >
              Menor Preço
            </button>
            <button
              onClick={() => handleFilterChange('price', 'desc')}
              className={`px-4 py-2 rounded-md ${sortBy === 'price' && sortOrder === 'desc'
                ? 'bg-primary-800 text-white'
                : 'bg-white border border-gray-300 text-gray-700'
                }`}
            >
              Maior Preço
            </button>
          </div>
        </div>
      )}

      <div className="flex flex-col bg-gray-100 rounded-[20px] p-4 md:p-8">
        {loading && (
          <div className="flex justify-center items-center py-20">
            <p className="text-lg">Carregando produtos...</p>
          </div>
        )}

        {error && (
          <div className="text-center">
            <p className="text-red-600 text-lg mb-4">{error}</p>
            <button
              onClick={() => fetchProducts()}
              className="px-6 py-2 bg-primary-800 text-white rounded-md hover:bg-primary-900 transition-colors"
            >
              Tentar novamente
            </button>
          </div>
        )}

        {!loading && !error && products.length === 0 && (
          <div className="text-center">
            <p className="text-gray-600 text-lg">
              {searchParams.get('search') ? 'Nenhum produto encontrado para sua pesquisa.' : 'Nenhum produto disponível.'}
            </p>
          </div>
        )}

        {!loading && !error && products.length > 0 && (
          <>
            <div className="mb-4 text-gray-600">
              {searchParams.get('search') && (
                <p>Resultados para: "<span className="font-semibold">{searchParams.get('search')}</span>"</p>
              )}
              <p>{products.length} produto(s) encontrado(s)</p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-6">
              {products.map((product) => (
                <Card
                  key={product.id}
                  id={product.id}
                  title={product.title}
                  price={product.price.toString()}
                  rating={product.rating}
                  image={product.thumbnail}
                />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}


