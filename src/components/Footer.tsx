import Link from 'next/link';
import { Globe, MessageCircle, Mail, MapPin, Phone } from 'lucide-react';
import Logo from './Logo';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brand-dark border-t border-white/10">
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="space-y-4">
            <Logo variant="full" theme="dark" size={32} />
            <p className="text-white/50 text-sm leading-relaxed max-w-xs">
              IDK is India&apos;s premium custom LED neon sign brand. Expressive typography, custom business logos & mood lighting delivered pan-India.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full bg-white/5 hover:bg-brand-pink/20 text-white/50 hover:text-brand-pink transition-all"
                aria-label="Instagram"
              >
                <Globe className="w-4 h-4" />
              </a>
              <a
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full bg-white/5 hover:bg-emerald-500/20 text-white/50 hover:text-emerald-400 transition-all"
                aria-label="WhatsApp"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
              <a
                href="mailto:hello@idk.store"
                className="p-2 rounded-full bg-white/5 hover:bg-brand-gold/20 text-white/50 hover:text-brand-gold transition-all"
                aria-label="Email"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">Shop Collections</h4>
            <ul className="space-y-2.5">
              {[
                { href: '/custom-neon', label: 'Custom Name Neon' },
                { href: '/custom-logo', label: 'Business Logo Neon' },
                { href: '/collections/gaming-neon-signs', label: 'Gaming & RGB Neon' },
                { href: '/collections/home-decor-neon', label: 'Bedroom & Home Decor' },
                { href: '/shop', label: 'All Neon Signs' },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/50 hover:text-brand-pink text-sm transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">Company & Help</h4>
            <ul className="space-y-2.5">
              {[
                { href: '/about', label: 'About IDK' },
                { href: '/contact', label: 'Contact Us' },
                { href: '/shipping-returns', label: 'Shipping & Warranty' },
                { href: '/privacy-policy', label: 'Privacy Policy' },
                { href: '/terms-and-conditions', label: 'Terms of Service' },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/50 hover:text-brand-pink text-sm transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">Get in Touch</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-white/50 text-sm">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0 text-brand-pink" />
                <span>IDK Neon Studios, Mumbai, Maharashtra, India</span>
              </li>
              <li className="flex items-center gap-3 text-white/50 text-sm">
                <Phone className="w-4 h-4 flex-shrink-0 text-brand-pink" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-3 text-white/50 text-sm">
                <Mail className="w-4 h-4 flex-shrink-0 text-brand-pink" />
                <span>hello@idk.store</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-xs">
            © {currentYear} IDK Neon Signs. All rights reserved.
          </p>
          <p className="text-white/30 text-xs">
            Made with precision, premium acrylic & 100% LED Neon Flex ⚡
          </p>
        </div>
      </div>
    </footer>
  );
}
