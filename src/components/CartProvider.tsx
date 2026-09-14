'use client';

import React, { createContext, useContext, useState, useCallback, useMemo, ReactNode, useEffect } from 'react';
import { CartItem, CartContextType, Product } from '@/types';
import { cartItemKey, calculateShipping } from '@/lib/utils';

const CartContext = createContext<CartContextType | undefined>(undefined);

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}

export default function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => { try { const saved = localStorage.getItem('idk-cart'); if (saved) setItems(JSON.parse(saved)); } catch {} finally { setHydrated(true); } }, []);
  useEffect(() => { if (hydrated) localStorage.setItem('idk-cart', JSON.stringify(items)); }, [hydrated, items]);

  const addItem = useCallback((product: Product, quantity: number, variants: Record<string, string>) => {
    setItems((prev) => {
      const key = cartItemKey(product.id, variants);
      const existingIndex = prev.findIndex(
        (item) => cartItemKey(item.product.id, item.selectedVariants) === key
      );

      if (existingIndex >= 0) {
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + quantity,
        };
        return updated;
      }

      return [...prev, { product, quantity, selectedVariants: variants }];
    });
  }, []);

  const removeItem = useCallback((productId: string, variants: Record<string, string>) => {
    const key = cartItemKey(productId, variants);
    setItems((prev) =>
      prev.filter((item) => cartItemKey(item.product.id, item.selectedVariants) !== key)
    );
  }, []);

  const updateQuantity = useCallback(
    (productId: string, variants: Record<string, string>, quantity: number) => {
      if (quantity <= 0) {
        removeItem(productId, variants);
        return;
      }
      const key = cartItemKey(productId, variants);
      setItems((prev) =>
        prev.map((item) =>
          cartItemKey(item.product.id, item.selectedVariants) === key
            ? { ...item, quantity }
            : item
        )
      );
    },
    [removeItem]
  );

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.product.price * item.quantity, 0),
    [items]
  );

  const shippingFee = useMemo(() => calculateShipping(subtotal), [subtotal]);
  const total = useMemo(() => subtotal + shippingFee, [subtotal, shippingFee]);
  const itemCount = useMemo(() => items.reduce((sum, item) => sum + item.quantity, 0), [items]);

  const value: CartContextType = {
    items,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
    itemCount,
    subtotal,
    shippingFee,
    total,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
