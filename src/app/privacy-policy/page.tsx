import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy — IDK Neon Signs',
  description: 'Privacy policy and data security details for IDK Neon Signs.',
};

export default function PrivacyPolicyPage() {
  return (
    <div className="pt-24 pb-16 bg-brand-dark min-h-screen">
      <div className="container-custom max-w-3xl">
        <h1 className="text-3xl sm:text-4xl font-bold text-white mb-8">Privacy Policy</h1>
        <div className="prose prose-invert prose-sm max-w-none space-y-6 text-white/60 leading-relaxed">
          <h2 className="text-white text-xl font-semibold">1. Information We Collect</h2>
          <p>When you place a custom neon sign order or interact with IDK, we collect details necessary to fulfill your order including your name, shipping address, contact phone number, and custom design text/logo files. Payment details are handled securely via Razorpay PCI-DSS compliant infrastructure.</p>

          <h2 className="text-white text-xl font-semibold">2. How We Use Your Information</h2>
          <p>We use your information strictly to manufacture your custom LED neon sign, coordinate express courier shipping with courier partners (Bluedart/Delhivery), provide tracking updates via SMS/WhatsApp, and deliver customer support.</p>

          <h2 className="text-white text-xl font-semibold">3. Information Sharing</h2>
          <p>We do not sell, trade, or rent your personal information to third parties. Information is only shared with verified logistics and payment processing partners strictly for order execution.</p>

          <h2 className="text-white text-xl font-semibold">4. Contact Us</h2>
          <p>If you have any questions regarding privacy or data deletion, reach out to hello@idk.store or +91 98765 43210.</p>
        </div>
      </div>
    </div>
  );
}
