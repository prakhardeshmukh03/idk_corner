'use client';

import { MessageCircle } from 'lucide-react';
import { brand } from '@/lib/brand';

export default function WhatsAppButton() {
  const whatsappUrl = `https://wa.me/${brand.whatsappNumber}?text=${encodeURIComponent("Hi! I’m interested in your neon signs.")}`;
  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with IDK Neon on WhatsApp"
      className="fixed bottom-6 right-6 z-40 flex items-center gap-2.5 bg-emerald-500 hover:bg-emerald-400 text-white font-semibold text-xs sm:text-sm py-3 px-4 rounded-full shadow-[0_0_20px_rgba(16,185,129,0.5)] hover:shadow-[0_0_30px_rgba(16,185,129,0.8)] transition-all duration-300 transform hover:-translate-y-1"
    >
      <MessageCircle className="w-5 h-5 fill-white text-emerald-500" />
      <span className="hidden sm:inline">WhatsApp Custom Quote</span>
    </a>
  );
}
