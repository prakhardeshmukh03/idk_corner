'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Heart, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { useWishlist } from '@/components/WishlistProvider';
import { useCart } from '@/components/CartProvider';
import { formatPrice } from '@/lib/utils';

export default function WishlistPage() {
  const { items, toggle } = useWishlist();
  const { addItem } = useCart();

  return (
    <div className="pt-28 pb-20 bg-brand-dark min-h-screen">
      <div className="container-custom max-w-6xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10 pb-6 border-b border-white/10">
          <div>
            <span className="text-brand-pink text-xs font-bold tracking-[0.2em] uppercase">SAVED ITEMS</span>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-white mt-1 tracking-tight">
              YOUR WISHLIST ({items.length})
            </h1>
          </div>
          <Link href="/shop" className="text-xs font-semibold uppercase tracking-wider text-brand-pink hover:text-white flex items-center gap-1.5 transition-colors">
            Continue Shopping <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {items.length === 0 ? (
          <div className="text-center py-20 bg-brand-charcoal/40 rounded-3xl border border-white/10">
            <div className="w-16 h-16 rounded-full bg-brand-pink/10 flex items-center justify-center mx-auto mb-4 text-brand-pink">
              <Heart className="w-8 h-8" />
            </div>
            <h2 className="text-2xl font-bold text-white">Your Wishlist is Empty</h2>
            <p className="text-white/50 text-sm max-w-md mx-auto mt-2 mb-6">
              Explore our custom LED neon sign collection and save your favorite designs for later.
            </p>
            <Link href="/shop" className="btn-primary px-8 py-3">
              Explore Neon Shop
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map((product) => (
              <div
                key={product.id}
                className="bg-brand-charcoal rounded-2xl overflow-hidden border border-white/10 hover:border-brand-pink/40 transition-all flex flex-col group"
              >
                <div className="relative aspect-square">
                  <Image
                    src={product.images[0]}
                    alt={product.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <button
                    onClick={() => toggle(product)}
                    aria-label="Remove from wishlist"
                    className="absolute top-3 right-3 p-2 rounded-full bg-black/60 backdrop-blur-md text-white/70 hover:text-red-400 hover:bg-black transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-brand-pink">
                      {product.category}
                    </span>
                    <Link href={`/shop/${product.slug}`}>
                      <h3 className="text-lg font-bold text-white mt-1 group-hover:text-brand-pink transition-colors">
                        {product.name}
                      </h3>
                    </Link>
                    <p className="text-white/50 text-xs mt-1 line-clamp-2">{product.description}</p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between gap-3">
                    <div>
                      <span className="text-white font-extrabold text-base">{formatPrice(product.price)}</span>
                      {product.compare_at_price && (
                        <span className="text-white/40 text-xs line-through ml-2">
                          {formatPrice(product.compare_at_price)}
                        </span>
                      )}
                    </div>

                    <button
                      onClick={() => addItem(product, 1, {})}
                      className="btn-primary text-xs py-2 px-4 flex items-center gap-1.5"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
