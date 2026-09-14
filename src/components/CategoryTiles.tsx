'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Sparkles, Gamepad2, Briefcase, Heart, Type, Tv } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

const categories = [
  {
    name: 'Custom Text Neon',
    description: 'Design your own name, tagline or quote in custom fonts & vibrant neon glow.',
    href: '/custom-neon',
    image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&w=600&h=700&q=80',
    icon: Type,
    glowClass: 'hover:shadow-[0_0_60px_rgba(255,45,117,0.35)]',
    iconColor: 'text-brand-pink',
    gradient: 'from-brand-pink/20 to-transparent',
  },
  {
    name: 'Gaming & RGB Neon',
    description: 'Electrify your setup with streaming lights, controller icons & RGB backlights.',
    href: '/collections/gaming-neon-signs',
    image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=600&h=700&q=80',
    icon: Gamepad2,
    glowClass: 'hover:shadow-[0_0_60px_rgba(0,240,255,0.35)]',
    iconColor: 'text-cyan-400',
    gradient: 'from-cyan-500/20 to-transparent',
  },
  {
    name: 'Business & Cafe Neon',
    description: 'Attract customers and brand your storefront with illuminated logo signs.',
    href: '/custom-logo',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=600&h=700&q=80',
    icon: Briefcase,
    glowClass: 'hover:shadow-[0_0_60px_rgba(245,185,66,0.35)]',
    iconColor: 'text-brand-gold',
    gradient: 'from-brand-gold/20 to-transparent',
  },
  {
    name: 'Bedroom & Home Decor',
    description: 'Cozy vibes, mood lighting, and aesthetic quotes for dreamers.',
    href: '/collections/home-decor-neon',
    image: 'https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=600&h=700&q=80',
    icon: Sparkles,
    glowClass: 'hover:shadow-[0_0_60px_rgba(153,69,255,0.35)]',
    iconColor: 'text-purple-400',
    gradient: 'from-purple-500/20 to-transparent',
  },
  {
    name: 'Wedding & Events',
    description: 'Photobooth backdrop neon signs & romantic wedding name boards.',
    href: '/collections/wedding-neon-signs',
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=600&h=700&q=80',
    icon: Heart,
    glowClass: 'hover:shadow-[0_0_60px_rgba(255,45,117,0.35)]',
    iconColor: 'text-brand-pink',
    gradient: 'from-brand-pink/20 to-transparent',
  },
  {
    name: 'Anime & Pop Culture',
    description: 'Iconic anime silhouettes, manga art, and pop culture glow aesthetics.',
    href: '/collections/anime-neon-signs',
    image: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&w=600&h=700&q=80',
    icon: Tv,
    glowClass: 'hover:shadow-[0_0_60px_rgba(255,100,0,0.35)]',
    iconColor: 'text-orange-400',
    gradient: 'from-orange-500/20 to-transparent',
  },
];

export default function CategoryTiles() {
  return (
    <section className="section-spacing bg-brand-dark">
      <div className="container-custom">
        <ScrollReveal>
          <div className="text-center mb-12">
            <span className="text-brand-pink text-xs font-bold tracking-[0.25em] uppercase">EXPLORE COLLECTIONS</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-3 tracking-tight">
              FIND YOUR KIND OF GLOW
            </h2>
            <p className="text-white/60 text-sm max-w-xl mx-auto mt-3">
              Explore custom neon sign collections designed to elevate any bedroom, gaming den, cafe, or event space.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((cat, i) => (
            <ScrollReveal key={cat.name} delay={i * 0.1}>
              <Link href={cat.href} className="group block">
                <motion.div
                  whileHover={{ y: -6 }}
                  transition={{ duration: 0.3 }}
                  className={`relative rounded-3xl overflow-hidden aspect-[4/3] sm:aspect-[3/4] border border-white/10 ${cat.glowClass} transition-shadow duration-500`}
                >
                  <Image
                    src={cat.image}
                    alt={cat.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  {/* Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/50 to-transparent" />
                  <div className={`absolute inset-0 bg-gradient-to-br ${cat.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

                  {/* Content */}
                  <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-7">
                    <div className="flex items-center gap-2 mb-2">
                      <cat.icon className={`w-5 h-5 ${cat.iconColor}`} />
                      <span className="text-xs font-semibold text-white/70 uppercase tracking-wider">Collection</span>
                    </div>
                    <h3 className="text-white text-xl font-bold tracking-tight">{cat.name}</h3>
                    <p className="text-white/60 text-xs mt-1.5 leading-relaxed line-clamp-2">{cat.description}</p>
                    <span className="inline-flex items-center gap-1.5 mt-4 text-xs font-semibold uppercase tracking-wider text-brand-pink group-hover:text-white transition-colors">
                      Shop Collection
                      <motion.span
                        className="inline-block"
                        animate={{ x: [0, 4, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                      >
                        →
                      </motion.span>
                    </span>
                  </div>
                </motion.div>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

