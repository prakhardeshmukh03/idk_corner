import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Shipping & Warranty — IDK Neon Signs',
  description: 'Pan-India crate shipping, delivery timelines, and 1-year warranty for IDK Neon Signs.',
};

export default function ShippingReturnsPage() {
  return (
    <div className="pt-24 pb-16 bg-brand-dark min-h-screen">
      <div className="container-custom max-w-3xl">
        <h1 className="text-3xl sm:text-4xl font-bold text-white mb-8">Shipping, Returns & Warranty</h1>
        <div className="prose prose-invert prose-sm max-w-none space-y-6 text-white/60 leading-relaxed">
          <h2 className="text-white text-xl font-semibold">1. Pan-India Express Shipping</h2>
          <p>We deliver to all pincodes across India! Catalog signs ship within 48 hours. Custom name boards and logo signs undergo 3–4 days of hand-assembly and a 24-hour burn-in stress test before dispatch. Total door delivery time is 5–7 business days.</p>

          <h2 className="text-white text-xl font-semibold">2. Crate Packaging Guarantee</h2>
          <p>Every IDK neon sign is packaged in reinforced wooden crate boxes with high-density shockproof foam to guarantee 0% transit damage. In the unlikely event of courier damage, we send a 100% free replacement immediately upon receiving an unboxing video.</p>

          <h2 className="text-white text-xl font-semibold">3. 1-Year Full Replacement Warranty</h2>
          <p>All signs come with a 1-Year Comprehensive Warranty on power adapters, dimmer remotes, and LED neon flex modules.</p>

          <h2 className="text-white text-xl font-semibold">4. Returns & Custom Order Policy</h2>
          <p>Due to the bespoke nature of custom name signs and business logos, custom orders cannot be returned for change of mind. Catalog stock items can be returned within 7 days in original packaging.</p>
        </div>
      </div>
    </div>
  );
}
