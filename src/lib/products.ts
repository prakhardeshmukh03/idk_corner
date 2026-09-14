import { supabase } from './supabase';
import { Product, ProductCategory } from '@/types';

/**
 * Fetch all products with optional filters
 */
export async function getProducts(options?: {
  category?: ProductCategory;
  subcategory?: string;
  sortBy?: 'price_asc' | 'price_desc' | 'newest';
  search?: string;
  limit?: number;
  offset?: number;
  featured?: boolean;
}): Promise<{ products: Product[]; count: number }> {
  let query = supabase
    .from('products')
    .select('*', { count: 'exact' });

  if (options?.category) {
    query = query.eq('category', options.category);
  }
  if (options?.subcategory) {
    query = query.eq('subcategory', options.subcategory);
  }
  if (options?.featured) {
    query = query.eq('is_featured', true);
  }
  if (options?.search) {
    query = query.or(`name.ilike.%${options.search}%,description.ilike.%${options.search}%`);
  }

  // Sort
  switch (options?.sortBy) {
    case 'price_asc':
      query = query.order('price', { ascending: true });
      break;
    case 'price_desc':
      query = query.order('price', { ascending: false });
      break;
    case 'newest':
    default:
      query = query.order('created_at', { ascending: false });
      break;
  }

  // Pagination
  if (options?.limit) {
    const offset = options.offset || 0;
    query = query.range(offset, offset + options.limit - 1);
  }

  const { data, error, count } = await query;
  if (error) {
    console.error('Error fetching products:', error);
    return { products: [], count: 0 };
  }

  return { products: (data as Product[]) || [], count: count || 0 };
}

/**
 * Fetch a single product by slug
 */
export async function getProductBySlug(slug: string): Promise<Product | null> {
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .eq('slug', slug)
    .single();

  if (error) {
    console.error('Error fetching product:', error);
    return null;
  }

  return data as Product;
}

/**
 * Fetch related products (same category, excluding current product)
 */
export async function getRelatedProducts(category: ProductCategory, excludeId: string, limit = 4): Promise<Product[]> {
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .eq('category', category)
    .neq('id', excludeId)
    .limit(limit);

  if (error) {
    console.error('Error fetching related products:', error);
    return [];
  }

  return (data as Product[]) || [];
}

/**
 * Fetch featured products for the homepage
 */
export async function getFeaturedProducts(limit = 8): Promise<Product[]> {
  const { products } = await getProducts({ featured: true, limit });
  return products;
}

/**
 * Get all unique product slugs (for static paths)
 */
export async function getAllProductSlugs(): Promise<string[]> {
  const { data, error } = await supabase
    .from('products')
    .select('slug');

  if (error) {
    console.error('Error fetching slugs:', error);
    return [];
  }

  return (data || []).map((p: { slug: string }) => p.slug);
}
