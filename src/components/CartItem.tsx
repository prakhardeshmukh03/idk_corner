'use client';

import Image from 'next/image';
import { Trash2 } from 'lucide-react';
import { CartItem as CartItemType } from '@/types';
import { formatPrice } from '@/lib/utils';
import QuantitySelector from './QuantitySelector';
import { useCart } from './CartProvider';

export default function CartItemRow({ item }: { item: CartItemType }) {
  const { updateQuantity, removeItem } = useCart();
  const variantLabel = Object.values(item.selectedVariants).join(', ');

  return (
    <div className="flex gap-4 p-4 bg-brand-charcoal rounded-2xl border border-white/5">
      {/* Image */}
      <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-xl overflow-hidden flex-shrink-0 bg-brand-muted">
        <Image
          src={item.product.images?.[0] || 'https://placehold.co/100x100/1A191E/666?text=Item'}
          alt={item.product.name}
          fill
          sizes="96px"
          className="object-cover"
        />
      </div>

      {/* Details */}
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="text-white font-medium text-sm sm:text-base truncate">
              {item.product.name}
            </h3>
            {variantLabel && (
              <p className="text-white/40 text-xs mt-0.5">{variantLabel}</p>
            )}
          </div>
          <button
            onClick={() => removeItem(item.product.id, item.selectedVariants)}
            className="p-1.5 rounded-lg text-white/30 hover:text-red-400 hover:bg-red-400/10 transition-all flex-shrink-0"
            aria-label={`Remove ${item.product.name} from cart`}
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>

        <div className="flex items-end justify-between mt-3">
          <QuantitySelector
            quantity={item.quantity}
            onChange={(q) => updateQuantity(item.product.id, item.selectedVariants, q)}
            max={item.product.stock_quantity}
          />
          <span className="text-white font-bold text-sm sm:text-base">
            {formatPrice(item.product.price * item.quantity)}
          </span>
        </div>
      </div>
    </div>
  );
}
