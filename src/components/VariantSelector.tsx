'use client';

import { VariantOption } from '@/types';

interface VariantSelectorProps {
  variants: VariantOption[];
  selected: Record<string, string>;
  onChange: (variants: Record<string, string>) => void;
}

export default function VariantSelector({ variants, selected, onChange }: VariantSelectorProps) {
  if (!variants || variants.length === 0) return null;

  return (
    <div className="space-y-4">
      {variants.map((variant) => (
        <div key={variant.name}>
          <label className="text-white/60 text-sm font-medium mb-2 block">
            {variant.name}: <span className="text-white">{selected[variant.name] || variant.options[0]}</span>
          </label>
          <div className="flex flex-wrap gap-2">
            {variant.options.map((option) => {
              const isSelected = (selected[variant.name] || variant.options[0]) === option;
              return (
                <button
                  key={option}
                  type="button"
                  onClick={() =>
                    onChange({ ...selected, [variant.name]: option })
                  }
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                    isSelected
                      ? 'bg-brand-pink text-white shadow-lg shadow-brand-pink/20'
                      : 'bg-brand-charcoal text-white/60 border border-white/10 hover:border-brand-pink/30 hover:text-white'
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
