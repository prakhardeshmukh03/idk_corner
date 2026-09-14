'use client';

import { Star } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

const testimonials = [
  {
    name: 'Ananya S.',
    location: 'Mumbai',
    text: 'The custom neon sign I got for my café is absolutely stunning. Customers post photos with it daily! The brightness control dimming and silicone finish are top-tier.',
    rating: 5,
    product: 'Custom "Good Vibes Only" Neon',
  },
  {
    name: 'Rohan M.',
    location: 'Delhi',
    text: "Upgraded my streaming setup with the Game Over neon sign. The acrylic backing is ultra transparent and it glows incredibly vivid on camera. 10/10 quality!",
    rating: 5,
    product: 'Game Over Neon Sign',
  },
  {
    name: 'Priya K.',
    location: 'Bangalore',
    text: "Ordered a custom wedding name board with our hashtag. It arrived in super secure wooden casing, zero damage, and setup was plug-and-play simple.",
    rating: 5,
    product: 'Custom Couple Name Neon',
  },
  {
    name: 'Vikram T.',
    location: 'Pune',
    text: 'Bought the Wings Neon Light for our lounge bar. My customers love taking photos in front of it. Super fast delivery and friendly WhatsApp support!',
    rating: 5,
    product: 'Wings Neon Light',
  },
];

export default function TestimonialSection() {
  return (
    <section className="section-spacing bg-brand-dark relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-pink/10 rounded-full blur-3xl" />

      <div className="container-custom relative z-10">
        <ScrollReveal>
          <div className="text-center mb-12">
            <span className="text-brand-pink text-xs font-bold tracking-[0.2em] uppercase">VERIFIED REVIEWS</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-3 tracking-tight">
              LOVED BY 10,000+ SPACES
            </h2>
            <p className="text-white/60 text-sm max-w-lg mx-auto mt-2">
              See what creators, homeowners, and business owners say about IDK Neon Signs.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((t, i) => (
            <ScrollReveal key={i} delay={i * 0.1}>
              <div className="bg-brand-charcoal rounded-2xl p-6 border border-white/10 hover:border-brand-pink/40 transition-colors h-full flex flex-col">
                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} className="w-4 h-4 fill-brand-gold text-brand-gold" />
                  ))}
                </div>

                {/* Quote */}
                <p className="text-white/70 text-sm leading-relaxed flex-1">
                  &ldquo;{t.text}&rdquo;
                </p>

                {/* Author */}
                <div className="mt-5 pt-4 border-t border-white/10">
                  <p className="text-white font-semibold text-sm">{t.name}</p>
                  <p className="text-brand-pink/80 text-xs mt-0.5">{t.location} · {t.product}</p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

