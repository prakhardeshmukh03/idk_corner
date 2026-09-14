'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ShoppingBag } from 'lucide-react';
import { motion } from 'framer-motion';
import { Product } from '@/types';
import { formatPrice } from '@/lib/utils';
import { useCart } from './CartProvider';

export default function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    // Add with first variant option as default
    const defaultVariants: Record<string, string> = {};
    product.variants?.forEach((v) => {
      if (v.options.length > 0) {
        defaultVariants[v.name] = v.options[0];
      }
    });
    addItem(product, 1, defaultVariants);
  };

  const hasDiscount = product.compare_at_price && product.compare_at_price > product.price;
  const discountPercent = hasDiscount
    ? Math.round(((product.compare_at_price! - product.price) / product.compare_at_price!) * 100)
    : 0;

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
    >
      <Link
        href={`/shop/${product.slug}`}
        className="group block bg-brand-charcoal rounded-2xl overflow-hidden card-glow"
      >
        {/* Image */}
        <div className="relative aspect-square overflow-hidden bg-brand-muted">
          <Image
            src={product.images?.[0] || 'https://placehold.co/400x400/1A191E/666?text=Product'}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
          {/* Discount badge */}
          {hasDiscount && (
            <span className="absolute top-3 left-3 bg-brand-coral text-white text-xs font-bold px-2.5 py-1 rounded-full">
              -{discountPercent}%
            </span>
          )}
          {/* Quick add button */}
          <button
            onClick={handleAddToCart}
            className="absolute bottom-3 right-3 p-2.5 bg-brand-pink text-white rounded-full 
                       opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0
                       transition-all duration-300 hover:bg-brand-pink/90 active:scale-90
                       shadow-lg shadow-brand-pink/30"
            aria-label={`Add ${product.name} to cart`}
          >
            <ShoppingBag className="w-4 h-4" />
          </button>
        </div>

        {/* Info */}
        <div className="p-4">
          <p className="text-white/40 text-xs uppercase tracking-wider mb-1">{product.category === 'custom' ? 'Made to order' : `${product.category} neon`}</p>
          <h3 className="text-white font-medium text-sm sm:text-base truncate group-hover:text-brand-pink transition-colors">
            {product.name}
          </h3>
          <div className="flex items-center gap-2 mt-2">
            <span className="text-white font-bold text-base">{formatPrice(product.price)}</span>
            {hasDiscount && (
              <span className="text-white/30 text-sm line-through">
                {formatPrice(product.compare_at_price!)}
              </span>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
