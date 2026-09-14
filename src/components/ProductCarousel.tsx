'use client';

import { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Product } from '@/types';
import ProductCard from './ProductCard';
import ScrollReveal from './ScrollReveal';

export default function ProductCarousel({
  products,
  title = 'best sellers',
  subtitle,
}: {
  products: Product[];
  title?: string;
  subtitle?: string;
}) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 300;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  if (products.length === 0) return null;

  return (
    <section className="section-spacing bg-brand-dark">
      <div className="container-custom">
        <ScrollReveal>
          <div className="flex items-end justify-between mb-8">
            <div>
              {subtitle && (
                <span className="text-brand-gold/60 text-sm tracking-widest uppercase">{subtitle}</span>
              )}
              <h2 className="text-3xl sm:text-4xl font-bold text-white mt-1">{title}</h2>
            </div>
            <div className="hidden sm:flex items-center gap-2">
              <button
                onClick={() => scroll('left')}
                className="p-2 rounded-full border border-white/10 text-white/50 hover:text-white hover:border-white/30 transition-all"
                aria-label="Scroll left"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={() => scroll('right')}
                className="p-2 rounded-full border border-white/10 text-white/50 hover:text-white hover:border-white/30 transition-all"
                aria-label="Scroll right"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </ScrollReveal>

        <div
          ref={scrollRef}
          className="flex gap-4 sm:gap-6 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {products.map((product, i) => (
            <div
              key={product.id}
              className="min-w-[260px] sm:min-w-[280px] snap-start"
            >
              <ScrollReveal delay={i * 0.08}>
                <ProductCard product={product} />
              </ScrollReveal>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
