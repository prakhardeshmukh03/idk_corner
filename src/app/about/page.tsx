import Image from 'next/image';
import { ShieldCheck, Sparkles, Zap, Award } from 'lucide-react';
import ScrollReveal from '@/components/ScrollReveal';

const values = [
  {
    icon: Zap,
    title: '100% LED Neon Flex',
    description: 'We craft our neon signs using shatterproof, non-glass LED flex tubing mounted on high-grade acrylic backings for ultra-vivid glow and maximum safety.',
  },
  {
    icon: Sparkles,
    title: 'Precision Craftsmanship',
    description: 'Every custom name board and business logo neon sign is handcrafted with meticulous attention to detail by skilled light technicians in India.',
  },
  {
    icon: ShieldCheck,
    title: '1-Year Warranty & 50,000 hrs',
    description: 'Our signs consume 80% less energy than old glass neons and last over 50,000 continuous hours. Backed by our full 1-year replacement warranty.',
  },
  {
    icon: Award,
    title: 'Express Pan-India Shipping',
    description: 'Shipped in custom wooden protective crates with free mounting hardware, power adapter, and dimmer remote included in every order.',
  },
];

export default function AboutPage() {
  return (
    <div className="pt-24 pb-16 bg-brand-dark min-h-screen">
      {/* Hero */}
      <section className="section-spacing relative overflow-hidden">
        <div className="absolute top-1/4 right-1/4 w-[400px] h-[400px] bg-brand-pink/15 rounded-full blur-3xl" />
        <div className="container-custom relative z-10">
          <ScrollReveal>
            <div className="max-w-3xl mx-auto text-center">
              <span className="text-brand-pink text-xs font-bold tracking-[0.2em] uppercase">OUR STORY</span>
              <h1 className="text-4xl sm:text-5xl font-extrabold text-white mt-4 tracking-tight">
                WE ARE IDK — IGNITING EXPRESSIVE SPACES ACROSS INDIA
              </h1>
              <p className="text-white/70 mt-6 text-lg leading-relaxed">
                IDK was born out of a desire to make bold statement lighting accessible to everyone. 
                Whether you&apos;re building a cozy bedroom oasis, an aesthetic gaming setup, a bustling café, 
                or a memorable wedding backdrop, IDK turns your words and logos into unforgettable glowing art.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Photo Grid */}
      <section className="pb-16">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <ScrollReveal>
              <div className="relative aspect-[4/5] rounded-3xl overflow-hidden border border-white/10 shadow-xl">
                <Image
                  src="https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&w=600&h=750&q=80"
                  alt="Neon sign workshop crafting custom text sign"
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover"
                />
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <div className="relative aspect-[4/5] rounded-3xl overflow-hidden border border-white/10 shadow-xl">
                <Image
                  src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=600&h=750&q=80"
                  alt="Custom RGB gaming neon sign glowing on wall"
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover"
                />
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.2}>
              <div className="relative aspect-[4/5] rounded-3xl overflow-hidden border border-white/10 shadow-xl">
                <Image
                  src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=600&h=750&q=80"
                  alt="Café illuminated by custom business neon logo"
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover"
                />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Mission / Values */}
      <section className="section-spacing bg-brand-charcoal/30 border-y border-white/5">
        <div className="container-custom">
          <ScrollReveal>
            <div className="text-center mb-12">
              <span className="text-brand-pink text-xs font-bold tracking-[0.2em] uppercase">WHY CHOOSE IDK</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-3 tracking-tight">
                BUILT BETTER. GLOWS BRIGHTER.
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {values.map((value, i) => (
              <ScrollReveal key={value.title} delay={i * 0.1}>
                <div className="bg-brand-charcoal rounded-3xl p-7 border border-white/10 hover:border-brand-pink/40 transition-colors h-full">
                  <value.icon className="w-8 h-8 text-brand-pink mb-4" />
                  <h3 className="text-white font-bold text-lg">{value.title}</h3>
                  <p className="text-white/60 mt-2 text-sm leading-relaxed">{value.description}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-spacing">
        <div className="container-custom">
          <ScrollReveal>
            <div className="max-w-3xl mx-auto text-center bg-gradient-to-br from-brand-pink/20 via-brand-charcoal to-brand-violet/20 rounded-3xl p-10 sm:p-14 border border-white/10 shadow-2xl">
              <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
                READY TO CREAT YOUR CUSTOM NEON SIGN?
              </h2>
              <p className="text-white/70 mt-3 max-w-lg mx-auto text-sm sm:text-base">
                Use our live 3D font builder or send us your logo for an instant free mock-up and quote!
              </p>
              <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
                <a href="/custom-neon" className="btn-primary w-full sm:w-auto px-8 py-3.5">
                  Design Custom Text Neon
                </a>
                <a href="/custom-logo" className="btn-secondary w-full sm:w-auto px-8 py-3.5">
                  Upload Business Logo
                </a>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
