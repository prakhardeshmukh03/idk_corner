'use client';

import { useState } from 'react';
import { Send } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

export default function NewsletterSignup() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubmitted(true);
      setEmail('');
    }
  };

  return (
    <section className="section-spacing bg-brand-dark relative overflow-hidden">
      {/* Gradient accent */}
      <div className="absolute inset-0 bg-gradient-to-r from-brand-pink/5 via-brand-violet/5 to-brand-gold/5" />

      <div className="container-custom relative z-10">
        <ScrollReveal>
          <div className="max-w-2xl mx-auto text-center">
            <span className="text-brand-pink/60 text-sm tracking-widest uppercase">stay in the loop</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mt-3">
              get the glow delivered
            </h2>
            <p className="text-white/50 mt-4 leading-relaxed">
              new drops, exclusive deals, and a little bit of sparkle — straight to your inbox. no spam, we promise.
            </p>

            {submitted ? (
              <div className="mt-8 p-4 rounded-2xl bg-brand-charcoal border border-brand-pink/20 text-brand-pink">
                ✨ you&apos;re in! welcome to the glow crew.
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-8 flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your email address"
                  required
                  className="input-field flex-1 text-center sm:text-left"
                />
                <button
                  type="submit"
                  className="btn-primary whitespace-nowrap"
                >
                  subscribe
                  <Send className="w-4 h-4 ml-2" />
                </button>
              </form>
            )}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
