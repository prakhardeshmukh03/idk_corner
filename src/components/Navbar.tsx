'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Menu, Search, ShoppingBag, UserRound, X, ChevronDown, Heart } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import Logo from './Logo';
import { useCart } from './CartProvider';
import { useWishlist } from './WishlistProvider';
import { brand, collections } from '@/lib/brand';

const shopLinks = [
  { href: '/shop', label: 'All Neon Signs' },
  { href: '/custom-neon', label: 'Custom Text Neon' },
  { href: '/custom-logo', label: 'Business Logo Neon' },
  { href: '/shop?sort=best-selling', label: 'Best Sellers' },
  { href: '/shop?price=under-4000', label: 'Under ₹4,000' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<'shop' | 'collections' | null>(null);
  const { itemCount } = useCart();
  const { items: wishlistItems } = useWishlist();

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="bg-gradient-to-r from-brand-pink via-purple-600 to-brand-pink px-3 py-2 text-center text-[10px] font-bold tracking-[.18em] text-white sm:text-xs shadow-md">
        {brand.announcement}
      </div>
      <div className="border-b border-white/10 bg-[#090a10]/90 backdrop-blur-xl">
        <nav className="container-custom flex h-16 items-center justify-between lg:h-[72px]">
          <Link href="/" className="flex items-center" aria-label="IDK Neon home">
            <Logo variant="full" theme="dark" size={34} />
          </Link>

          <div className="hidden items-center gap-7 lg:flex">
            <div
              className="relative"
              onMouseEnter={() => setOpenMenu('shop')}
              onMouseLeave={() => setOpenMenu(null)}
            >
              <button className="nav-link flex items-center gap-1">
                Shop <ChevronDown className="h-3.5 w-3.5 opacity-70" />
              </button>
              {openMenu === 'shop' && <Mega links={shopLinks} title="Shop IDK Neon" />}
            </div>

            <div
              className="relative"
              onMouseEnter={() => setOpenMenu('collections')}
              onMouseLeave={() => setOpenMenu(null)}
            >
              <button className="nav-link flex items-center gap-1">
                Collections <ChevronDown className="h-3.5 w-3.5 opacity-70" />
              </button>
              {openMenu === 'collections' && (
                <Mega
                  title="Find your glow"
                  links={collections.map((item) => ({
                    href: `/collections/${item.slug}`,
                    label: item.name,
                  }))}
                />
              )}
            </div>

            <Link className="nav-link font-semibold text-brand-pink" href="/custom-neon">
              Custom Neon
            </Link>
            <Link className="nav-link" href="/custom-logo">
              Business Logos
            </Link>
            <Link className="nav-link" href="/about">
              About
            </Link>
          </div>

          <div className="flex items-center gap-1 sm:gap-2">
            <Link href="/search" aria-label="Search" className="icon-link p-2 text-white/70 hover:text-white">
              <Search className="w-5 h-5" />
            </Link>
            
            <Link href="/wishlist" aria-label="Wishlist" className="icon-link p-2 text-white/70 hover:text-brand-pink relative">
              <Heart className="w-5 h-5" />
              {wishlistItems.length > 0 && (
                <span className="absolute top-1 right-1 grid h-4 min-w-4 place-items-center rounded-full bg-brand-pink px-1 text-[9px] font-bold text-white">
                  {wishlistItems.length}
                </span>
              )}
            </Link>

            <Link href="/account" aria-label="Account" className="icon-link p-2 text-white/70 hover:text-white hidden sm:inline-flex">
              <UserRound className="w-5 h-5" />
            </Link>

            <Link href="/cart" aria-label={`Cart, ${itemCount} items`} className="icon-link p-2 text-white/70 hover:text-white relative">
              <ShoppingBag className="w-5 h-5" />
              {itemCount > 0 && (
                <span className="absolute top-1 right-1 grid h-4 min-w-4 place-items-center rounded-full bg-brand-pink px-1 text-[9px] font-bold text-white">
                  {itemCount > 9 ? '9+' : itemCount}
                </span>
              )}
            </Link>

            <button
              className="icon-link p-2 lg:hidden text-white"
              aria-expanded={mobileOpen}
              aria-label="Toggle menu"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </nav>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="border-b border-white/10 bg-[#090a10] lg:hidden overflow-hidden"
          >
            <div className="container-custom grid gap-1 py-4">
              {[
                ...shopLinks,
                ...collections.slice(0, 5).map((c) => ({ href: `/collections/${c.slug}`, label: c.name })),
                { href: '/wishlist', label: 'Wishlist' },
                { href: '/account', label: 'My Account' },
                { href: '/about', label: 'About Us' },
              ].map((link) => (
                <Link
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-3 py-3 text-sm text-white/75 hover:bg-white/5 hover:text-white font-medium"
                  key={`${link.href}-${link.label}`}
                  href={link.href}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function Mega({ links, title }: { links: { href: string; label: string }[]; title: string }) {
  return (
    <div className="absolute left-0 top-full w-64 pt-3">
      <div className="rounded-xl border border-white/10 bg-[#12131b] p-4 shadow-2xl backdrop-blur-xl">
        <p className="mb-3 text-[10px] font-bold uppercase tracking-[.2em] text-brand-pink">{title}</p>
        <div className="grid gap-1">
          {links.map((link) => (
            <Link
              className="rounded-md px-2.5 py-2 text-sm text-white/65 hover:bg-white/5 hover:text-white transition-colors"
              key={link.href}
              href={link.href}
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
