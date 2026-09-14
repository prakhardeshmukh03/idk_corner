import { NextRequest, NextResponse } from 'next/server';
import { getProducts } from '@/lib/products';
import { ProductCategory } from '@/types';

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const category = searchParams.get('category') as ProductCategory | null;
  const subcategory = searchParams.get('subcategory');
  const sortBy = searchParams.get('sortBy') as 'price_asc' | 'price_desc' | 'newest' | null;
  const search = searchParams.get('search');

  try {
    const { products, count } = await getProducts({
      category: category || undefined,
      subcategory: subcategory || undefined,
      sortBy: sortBy || 'newest',
      search: search || undefined,
      limit: 50,
    });

    return NextResponse.json({ products, count });
  } catch (error) {
    console.error('Error fetching products:', error);
    return NextResponse.json({ products: [], count: 0 }, { status: 500 });
  }
}
