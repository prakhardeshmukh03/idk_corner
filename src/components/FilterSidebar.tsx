'use client';

import { Search, SlidersHorizontal, X } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface FilterSidebarProps {
  selectedCategory: string;
  selectedSubcategory: string;
  sortBy: string;
  searchQuery: string;
  onCategoryChange: (category: string) => void;
  onSubcategoryChange: (subcategory: string) => void;
  onSortChange: (sort: string) => void;
  onSearchChange: (search: string) => void;
}

const categories = [
  { value: '', label: 'All Neon Signs' },
  { value: 'gaming', label: 'Gaming & RGB' },
  { value: 'home', label: 'Home Decor' },
  { value: 'bedroom', label: 'Bedroom Vibes' },
  { value: 'cafe', label: 'Cafe & Restaurant' },
  { value: 'bar', label: 'Bar & Lounge' },
  { value: 'quotes', label: 'Quotes & Words' },
  { value: 'wedding', label: 'Weddings & Couples' },
  { value: 'anime', label: 'Anime & Manga' },
  { value: 'music', label: 'Music & DJ' },
  { value: 'religious', label: 'Spiritual & Religious' },
  { value: 'motivational', label: 'Hustle & Fitness' },
  { value: 'tabletop', label: 'Tabletop Lamps' },
  { value: 'festivals', label: 'Diwali & Party' },
];

const sortOptions = [
  { value: 'newest', label: 'Newest First' },
  { value: 'price_asc', label: 'Price: Low to High' },
  { value: 'price_desc', label: 'Price: High to Low' },
];

export default function FilterSidebar({
  selectedCategory,
  sortBy,
  searchQuery,
  onCategoryChange,
  onSortChange,
  onSearchChange,
}: FilterSidebarProps) {
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const FilterContent = () => (
    <div className="space-y-6">
      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
        <input
          type="text"
          placeholder="Search neon signs..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="input-field pl-10 text-sm"
        />
      </div>

      {/* Category */}
      <div>
        <h3 className="text-white/60 text-xs uppercase tracking-wider font-semibold mb-3">Category</h3>
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => onCategoryChange(cat.value)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                selectedCategory === cat.value
                  ? 'bg-brand-pink text-white shadow-[0_0_12px_rgba(255,45,117,0.5)]'
                  : 'bg-brand-charcoal text-white/60 hover:text-white border border-white/10 hover:border-white/20'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Sort */}
      <div>
        <h3 className="text-white/60 text-xs uppercase tracking-wider font-semibold mb-3">Sort By</h3>
        <select
          value={sortBy}
          onChange={(e) => onSortChange(e.target.value)}
          className="input-field text-sm appearance-none cursor-pointer bg-brand-charcoal text-white border border-white/10"
        >
          {sortOptions.map((opt) => (
            <option key={opt.value} value={opt.value} className="bg-brand-charcoal text-white">
              {opt.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile filter toggle */}
      <div className="lg:hidden mb-4">
        <button
          onClick={() => setMobileFiltersOpen(true)}
          className="btn-secondary text-sm w-full py-2.5 flex items-center justify-center gap-2"
        >
          <SlidersHorizontal className="w-4 h-4" />
          Filter & Sort Neon Signs
        </button>
      </div>

      {/* Mobile filter drawer */}
      <AnimatePresence>
        {mobileFiltersOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/70 backdrop-blur-sm z-40 lg:hidden"
              onClick={() => setMobileFiltersOpen(false)}
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25 }}
              className="fixed top-0 left-0 bottom-0 w-80 bg-brand-dark border-r border-white/10 z-50 p-6 overflow-y-auto lg:hidden"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-white font-semibold">Filter Neon Signs</h2>
                <button
                  onClick={() => setMobileFiltersOpen(false)}
                  className="p-1 text-white/50 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <FilterContent />
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Desktop sidebar */}
      <div className="hidden lg:block w-64 flex-shrink-0">
        <div className="sticky top-28 bg-brand-charcoal/40 p-5 rounded-2xl border border-white/10 backdrop-blur-md">
          <FilterContent />
        </div>
      </div>
    </>
  );
}
