'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Search, Sparkles, TrendingUp, ArrowRight } from 'lucide-react';
import { neonProducts } from '@/lib/catalog';
import ProductCard from '@/components/ProductCard';

const popularTags = [
  'Gaming',
  'Good Vibes Only',
  'Custom Name',
  'Cafe & Coffee',
  'Wings',
  'Open Sign',
  'Anime',
  'Cocktails',
  'RGB',
];

export default function SearchPage() {
  const [query, setQuery] = useState('');

  const filtered = query.trim()
    ? neonProducts.filter(
        (p) =>
          p.name.toLowerCase().includes(query.toLowerCase()) ||
          p.category.toLowerCase().includes(query.toLowerCase()) ||
          p.tags?.some((t) => t.toLowerCase().includes(query.toLowerCase()))
      )
    : [];

  return (
    <div className="min-h-screen bg-brand-dark pt-28 pb-20">
      <div className="container-custom max-w-5xl">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-brand-pink text-xs font-bold tracking-[0.2em] uppercase">INSTANT SEARCH</span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white mt-2 tracking-tight">
            FIND YOUR PERFECT GLOW
          </h1>
          <p className="text-white/60 text-sm mt-3">
            Search across 100+ custom neon signs, business logos, and gaming room aesthetics.
          </p>

          {/* Search Input Bar */}
          <div className="mt-8 relative max-w-xl mx-auto">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Try searching 'gaming', 'coffee', 'wings', or 'wedding'..."
              className="w-full bg-brand-charcoal border border-white/10 rounded-full py-4 pl-12 pr-6 text-white placeholder-white/40 focus:outline-none focus:border-brand-pink focus:ring-2 focus:ring-brand-pink/30 text-sm sm:text-base shadow-xl"
              autoFocus
            />
          </div>

          {/* Popular Tag Chips */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
            <span className="text-xs text-white/40 flex items-center gap-1 mr-1">
              <TrendingUp className="w-3.5 h-3.5 text-brand-pink" /> Popular:
            </span>
            {popularTags.map((tag) => (
              <button
                key={tag}
                onClick={() => setQuery(tag)}
                className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${
                  query.toLowerCase() === tag.toLowerCase()
                    ? 'bg-brand-pink text-white shadow-[0_0_10px_rgba(255,45,117,0.5)]'
                    : 'bg-brand-charcoal text-white/60 hover:text-white border border-white/10 hover:border-brand-pink/40'
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        {/* Results */}
        {query.trim() !== '' && (
          <div className="mt-12">
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/10">
              <h2 className="text-white font-bold text-lg">
                Search Results for &ldquo;<span className="text-brand-pink">{query}</span>&rdquo;
              </h2>
              <span className="text-xs text-white/50">{filtered.length} products found</span>
            </div>

            {filtered.length === 0 ? (
              <div className="text-center py-16 bg-brand-charcoal/40 rounded-3xl border border-white/10">
                <p className="text-white/60 text-base">No neon signs found matching &ldquo;{query}&rdquo;.</p>
                <p className="text-white/40 text-xs mt-1">Try searching for broader terms like &apos;gaming&apos;, &apos;text&apos;, or &apos;bar&apos;.</p>
                <div className="mt-6 flex justify-center gap-4">
                  <Link href="/custom-neon" className="btn-primary text-xs py-2.5 px-6">
                    Design Custom Text Neon
                  </Link>
                  <button onClick={() => setQuery('')} className="btn-secondary text-xs py-2.5 px-6">
                    Clear Search
                  </button>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filtered.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        )}

        {/* Default Featured Quick Links */}
        {query.trim() === '' && (
          <div className="mt-16 bg-gradient-to-br from-brand-charcoal/60 to-brand-dark p-8 rounded-3xl border border-white/10">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-white font-bold text-lg flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-brand-pink" />
                Featured Neon Collections
              </h3>
              <Link href="/shop" className="text-xs font-semibold text-brand-pink hover:underline flex items-center gap-1">
                View All Catalog <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { name: 'Custom Name Neon', desc: 'Live 3D font preview generator', href: '/custom-neon' },
                { name: 'Business Logo Neon', desc: 'Upload SVG/PNG for logo quote', href: '/custom-logo' },
                { name: 'Gaming Room Signs', desc: 'RGB setup backlights', href: '/collections/gaming-neon-signs' },
                { name: 'Wedding Name Boards', desc: 'Photo backdrop neon', href: '/collections/wedding-neon-signs' },
              ].map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="p-5 rounded-2xl bg-brand-charcoal border border-white/10 hover:border-brand-pink/40 transition-all group"
                >
                  <h4 className="text-white font-bold text-sm group-hover:text-brand-pink transition-colors">
                    {item.name}
                  </h4>
                  <p className="text-white/50 text-xs mt-1">{item.desc}</p>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
