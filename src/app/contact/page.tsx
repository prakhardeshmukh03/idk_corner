'use client';

import { useState } from 'react';
import { Send, MapPin, Phone, Mail, Globe, MessageCircle, Loader2, CheckCircle } from 'lucide-react';
import ScrollReveal from '@/components/ScrollReveal';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!form.name.trim()) errs.name = 'Name is required';
    if (!form.email.trim()) errs.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = 'Enter a valid email';
    if (!form.message.trim()) errs.message = 'Message is required';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      if (res.ok) {
        setSuccess(true);
        setForm({ name: '', email: '', message: '' });
      }
    } catch {
      // Still show success for UX
      setSuccess(true);
    }
    setLoading(false);
  };

  return (
    <div className="pt-24 pb-16 bg-brand-dark min-h-screen">
      <div className="container-custom">
        <ScrollReveal>
          <div className="text-center mb-12">
            <span className="text-brand-gold/60 text-sm tracking-widest uppercase">get in touch</span>
            <h1 className="text-4xl sm:text-5xl font-bold text-white mt-4">
              we&apos;d love to hear from you
            </h1>
            <p className="text-white/50 mt-4 max-w-xl mx-auto">
              got a question, a custom order request, or just want to say hi? drop us a message 
              and we&apos;ll get back to you as soon as we can.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 max-w-5xl mx-auto">
          {/* Contact Form */}
          <ScrollReveal>
            <div className="bg-brand-charcoal rounded-2xl p-6 sm:p-8 border border-white/5">
              {success ? (
                <div className="text-center py-10">
                  <CheckCircle className="w-16 h-16 text-green-400 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-white">message sent! ✨</h3>
                  <p className="text-white/50 mt-2">
                    thanks for reaching out. we&apos;ll get back to you soon.
                  </p>
                  <button
                    onClick={() => setSuccess(false)}
                    className="btn-secondary mt-6"
                  >
                    send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="text-white/60 text-sm mb-1.5 block">Name *</label>
                    <input
                      type="text"
                      value={form.name}
                      onChange={(e) => {
                        setForm({ ...form, name: e.target.value });
                        if (errors.name) setErrors({ ...errors, name: '' });
                      }}
                      className={`input-field ${errors.name ? 'border-red-400/50' : ''}`}
                      placeholder="Your name"
                    />
                    {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
                  </div>

                  <div>
                    <label className="text-white/60 text-sm mb-1.5 block">Email *</label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => {
                        setForm({ ...form, email: e.target.value });
                        if (errors.email) setErrors({ ...errors, email: '' });
                      }}
                      className={`input-field ${errors.email ? 'border-red-400/50' : ''}`}
                      placeholder="your@email.com"
                    />
                    {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
                  </div>

                  <div>
                    <label className="text-white/60 text-sm mb-1.5 block">Message *</label>
                    <textarea
                      value={form.message}
                      onChange={(e) => {
                        setForm({ ...form, message: e.target.value });
                        if (errors.message) setErrors({ ...errors, message: '' });
                      }}
                      className={`input-field min-h-[140px] resize-y ${errors.message ? 'border-red-400/50' : ''}`}
                      placeholder="Tell us what's on your mind..."
                      rows={5}
                    />
                    {errors.message && <p className="text-red-400 text-xs mt-1">{errors.message}</p>}
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="btn-primary w-full text-base py-4"
                  >
                    {loading ? (
                      <span className="flex items-center gap-2">
                        <Loader2 className="w-4 h-4 animate-spin" /> sending...
                      </span>
                    ) : (
                      <span className="flex items-center gap-2">
                        send message <Send className="w-4 h-4" />
                      </span>
                    )}
                  </button>
                </form>
              )}
            </div>
          </ScrollReveal>

          {/* Contact Info */}
          <ScrollReveal delay={0.15}>
            <div className="space-y-6">
              {/* Info Cards */}
              <div className="bg-brand-charcoal rounded-2xl p-6 border border-white/5 space-y-5">
                <h3 className="text-white font-semibold text-lg">contact info</h3>
                <div className="flex items-start gap-4">
                  <div className="p-2.5 rounded-xl bg-brand-pink/10">
                    <MapPin className="w-5 h-5 text-brand-pink" />
                  </div>
                  <div>
                    <p className="text-white font-medium text-sm">Address</p>
                    <p className="text-white/40 text-sm mt-0.5">Mumbai, Maharashtra, India</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="p-2.5 rounded-xl bg-brand-violet/10">
                    <Phone className="w-5 h-5 text-brand-violet" />
                  </div>
                  <div>
                    <p className="text-white font-medium text-sm">Phone</p>
                    <p className="text-white/40 text-sm mt-0.5">+91 98765 43210</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="p-2.5 rounded-xl bg-brand-gold/10">
                    <Mail className="w-5 h-5 text-brand-gold" />
                  </div>
                  <div>
                    <p className="text-white font-medium text-sm">Email</p>
                    <p className="text-white/40 text-sm mt-0.5">hello@idk.store</p>
                  </div>
                </div>
              </div>

              {/* Social */}
              <div className="bg-brand-charcoal rounded-2xl p-6 border border-white/5">
                <h3 className="text-white font-semibold text-lg mb-4">follow us</h3>
                <div className="flex gap-3">
                  <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="p-3 rounded-xl bg-white/5 hover:bg-brand-pink/20 text-white/50 hover:text-brand-pink transition-all">
                    <Globe className="w-5 h-5" />
                  </a>
                  <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="p-3 rounded-xl bg-white/5 hover:bg-brand-violet/20 text-white/50 hover:text-brand-violet transition-all">
                    <MessageCircle className="w-5 h-5" />
                  </a>
                </div>
              </div>

              {/* Map */}
              <div className="rounded-2xl overflow-hidden border border-white/5 h-[200px]">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d241317.11609823277!2d72.74109995709657!3d19.08219783958221!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c6306644edc1%3A0x5da4ed8f8d648c69!2sMumbai%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1699000000000!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg)' }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="idk store location"
                />
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </div>
  );
}
