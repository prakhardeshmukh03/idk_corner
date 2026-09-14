'use client';
import { createContext, ReactNode, useContext, useEffect, useState } from 'react';
import { Product } from '@/types';
type Wishlist = { items: Product[]; toggle: (product: Product) => void; has: (id: string) => boolean };
const WishlistContext = createContext<Wishlist | undefined>(undefined);
export function useWishlist() { const context = useContext(WishlistContext); if (!context) throw new Error('WishlistProvider missing'); return context; }
export default function WishlistProvider({ children }: { children: ReactNode }) { const [items, setItems] = useState<Product[]>([]); const [ready, setReady] = useState(false); useEffect(() => { try { setItems(JSON.parse(localStorage.getItem('idk-wishlist') || '[]')); } catch {} setReady(true); }, []); useEffect(() => { if (ready) localStorage.setItem('idk-wishlist', JSON.stringify(items)); }, [items, ready]); const toggle = (product: Product) => setItems((old) => old.some((item) => item.id === product.id) ? old.filter((item) => item.id !== product.id) : [...old, product]); return <WishlistContext.Provider value={{ items, toggle, has: (id) => items.some((item) => item.id === id) }}>{children}</WishlistContext.Provider>; }
