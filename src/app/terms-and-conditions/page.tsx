import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Terms of Service — IDK Neon Signs',
  description: 'Terms and conditions for IDK custom LED neon signs and store purchases.',
};

export default function TermsPage() {
  return (
    <div className="pt-24 pb-16 bg-brand-dark min-h-screen">
      <div className="container-custom max-w-3xl">
        <h1 className="text-3xl sm:text-4xl font-bold text-white mb-8">Terms & Conditions</h1>
        <div className="prose prose-invert prose-sm max-w-none space-y-6 text-white/60 leading-relaxed">
          <h2 className="text-white text-xl font-semibold">1. Custom Orders & Design Approval</h2>
          <p>Custom text and logo neon sign orders are manufactured strictly according to the font, sizing, acrylic backing style, and color options approved during checkout. Vector mockups are sent via WhatsApp/email prior to laser cutting.</p>

          <h2 className="text-white text-xl font-semibold">2. Warranty Coverage</h2>
          <p>Every IDK LED neon sign includes a 1-Year Manufacturer Warranty covering internal LED chips, power adapters, and dimmer remotes. Physical drops or water exposure on non-waterproof models are excluded.</p>

          <h2 className="text-white text-xl font-semibold">3. Pricing & Taxes</h2>
          <p>All prices listed on IDK are in Indian Rupees (₹) and include 18% GST where applicable. Prices are subject to change for custom bespoke logo projects based on dimensional complexity.</p>

          <h2 className="text-white text-xl font-semibold">4. Governing Law</h2>
          <p>These terms are governed by the laws of India. Any legal disputes are subject to the jurisdiction of courts in Mumbai, Maharashtra.</p>
        </div>
      </div>
    </div>
  );
}
