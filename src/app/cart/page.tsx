'use client';

import Link from 'next/link';
import { ShoppingBag, ArrowRight } from 'lucide-react';
import { useCart } from '@/components/CartProvider';
import CartItemRow from '@/components/CartItem';
import { formatPrice, SHIPPING_THRESHOLD } from '@/lib/utils';
import { motion } from 'framer-motion';

export default function CartPage() {
  const { items, subtotal, shippingFee, total, itemCount } = useCart();

  if (items.length === 0) {
    return (
      <div className="pt-24 pb-16 bg-brand-dark min-h-screen flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-md"
        >
          <div className="w-20 h-20 rounded-full bg-brand-charcoal flex items-center justify-center mx-auto mb-6">
            <ShoppingBag className="w-8 h-8 text-white/30" />
          </div>
          <h1 className="text-2xl font-bold text-white">your cart is empty</h1>
          <p className="text-white/40 mt-3">
            looks like you haven&apos;t added anything yet. go find something you love!
          </p>
          <Link href="/shop" className="btn-primary mt-6 inline-flex">
            start shopping
            <ArrowRight className="w-4 h-4 ml-2" />
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="pt-24 pb-16 bg-brand-dark min-h-screen">
      <div className="container-custom">
        <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">your cart</h1>
        <p className="text-white/40 mb-8">{itemCount} item{itemCount !== 1 ? 's' : ''}</p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item, i) => (
              <motion.div
                key={`${item.product.id}-${JSON.stringify(item.selectedVariants)}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <CartItemRow item={item} />
              </motion.div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-brand-charcoal rounded-2xl p-6 border border-white/5 sticky top-28">
              <h2 className="text-lg font-semibold text-white mb-4">order summary</h2>

              <div className="space-y-3 text-sm">
                <div className="flex justify-between text-white/50">
                  <span>subtotal</span>
                  <span className="text-white">{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between text-white/50">
                  <span>shipping</span>
                  <span className="text-white">
                    {shippingFee === 0 ? (
                      <span className="text-green-400">free</span>
                    ) : (
                      formatPrice(shippingFee)
                    )}
                  </span>
                </div>
                {shippingFee > 0 && (
                  <p className="text-brand-gold/60 text-xs">
                    free shipping on orders above {formatPrice(SHIPPING_THRESHOLD)}
                  </p>
                )}
                <div className="border-t border-white/10 pt-3 flex justify-between font-semibold">
                  <span className="text-white">total</span>
                  <span className="text-white text-lg">{formatPrice(total)}</span>
                </div>
              </div>

              <Link
                href="/checkout"
                className="btn-primary w-full mt-6 text-base py-4"
              >
                proceed to checkout
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>

              <Link
                href="/shop"
                className="block text-center text-white/40 hover:text-white text-sm mt-4 transition-colors"
              >
                continue shopping
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
