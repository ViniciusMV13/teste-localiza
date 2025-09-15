export interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  rating: number;
  stock: number;
  category: string;
  thumbnail: string;
  images: string[];
}

export interface ProductsApiResponse {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
}

export interface GetProductsParams {
  limit?: number;
  skip?: number;
  category?: string;
  search?: string;
  sortBy?: 'title' | 'price' | 'rating';
  order?: 'asc' | 'desc';
}

export interface GetProductParams {
  id: number;
}

export class ProductsService {
  private static readonly BASE_URL = 'https://dummyjson.com/products';

  static async getProducts(params: GetProductsParams = {}): Promise<ProductsApiResponse> {
    const {
      limit = 30,
      skip = 0,
      category,
      search,
      sortBy,
      order = 'asc'
    } = params;

    let url = `${this.BASE_URL}`;
    const queryParams = new URLSearchParams();

    if (search) {
      url = `${this.BASE_URL}/search`;
      queryParams.append('q', search);
    }

    if (category) {
      url = `${this.BASE_URL}/category/${category}`;
    }

    queryParams.append('limit', limit.toString());
    queryParams.append('skip', skip.toString());

    if (sortBy) {
      queryParams.append('sortBy', sortBy);
      queryParams.append('order', order);
    }

    const finalUrl = `${url}?${queryParams.toString()}`;

    const response = await fetch(finalUrl);

    if (!response.ok) {
      throw new Error(`Erro ao buscar produtos: ${response.status} ${response.statusText}`);
    }

    return response.json();
  }

  static async getProductById(params: GetProductParams): Promise<Product> {
    const { id } = params;
    const url = `${this.BASE_URL}/${id}`;

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`Erro ao buscar produto: ${response.status} ${response.statusText}`);
    }

    return response.json();
  }

  static async getCategories(): Promise<string[]> {
    const url = `${this.BASE_URL}/categories`;

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`Erro ao buscar categorias: ${response.status} ${response.statusText}`);
    }

    return response.json();
  }

  static async getProductsByCategory(category: string, limit: number = 30): Promise<ProductsApiResponse> {
    return this.getProducts({ category, limit });
  }

  static async searchProducts(search: string, limit: number = 30): Promise<ProductsApiResponse> {
    return this.getProducts({ search, limit });
  }
}

