import { apiGet, apiPost, apiPut, apiDelete } from './client';
import { Product } from '../types';

// Map backend product (_id) to app Product (id)
function mapProduct(p: any): Product {
  return {
    id: p._id ?? p.id,
    name: p.name,
    description: p.description ?? '',
    price: p.price,
    originalPrice: p.originalPrice,
    image: p.image ?? '',
    images: p.images ?? undefined,
    category: p.category ?? 'Other',
    rating: p.rating ?? 0,
    reviewCount: p.reviewCount ?? 0,
    inStock: p.inStock ?? true,
    featured: p.featured ?? false,
  };
}

export async function fetchProducts(params?: {
  q?: string;
  category?: string;
  featured?: boolean;
  inStock?: boolean;
  sortBy?: string;
  order?: 'asc' | 'desc';
}): Promise<Product[]> {
  const query = new URLSearchParams();
  if (params) {
    Object.entries(params).forEach(([k, v]) => {
      if (v !== undefined && v !== null && `${v}` !== '') query.append(k, String(v));
    });
  }
  const qs = query.toString();
  const path = `/api/products${qs ? `?${qs}` : ''}`;
  const data = await apiGet<any[]>(path);
  return data.map(mapProduct);
}

export async function fetchProductById(id: string): Promise<Product> {
  const data = await apiGet<any>(`/api/products/${id}`);
  return mapProduct(data);
}

export async function createProduct(input: Partial<Product>): Promise<Product> {
  const payload = { ...input, id: undefined };
  const data = await apiPost<any>('/api/products', payload);
  return mapProduct(data);
}

export async function updateProduct(id: string, input: Partial<Product>): Promise<Product> {
  const payload = { ...input, id: undefined };
  const data = await apiPut<any>(`/api/products/${id}`, payload);
  return mapProduct(data);
}

export async function deleteProduct(id: string): Promise<void> {
  await apiDelete(`/api/products/${id}`);
}


