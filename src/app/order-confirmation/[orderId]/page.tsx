import Link from 'next/link';
import { Package, ArrowRight, CheckCircle } from 'lucide-react';

export default function OrderConfirmationPage({
  params,
}: {
  params: { orderId: string };
}) {
  return (
    <div className="pt-24 pb-16 bg-brand-dark min-h-screen flex items-center justify-center">
      <div className="container-custom max-w-lg text-center">
        {/* Success animation */}
        <div className="relative w-24 h-24 mx-auto mb-8">
          <div className="absolute inset-0 rounded-full bg-green-400/20 animate-ping" />
          <div className="relative w-24 h-24 rounded-full bg-green-400/10 border border-green-400/30 flex items-center justify-center">
            <CheckCircle className="w-12 h-12 text-green-400" />
          </div>
        </div>

        <h1 className="text-3xl sm:text-4xl font-bold text-white">order confirmed! 🎉</h1>
        <p className="text-white/50 mt-4 text-lg">
          thank you for shopping with us. your order has been placed successfully.
        </p>

        {/* Order details card */}
        <div className="bg-brand-charcoal rounded-2xl p-6 border border-white/5 mt-8 text-left space-y-4">
          <div className="flex items-center gap-3">
            <Package className="w-5 h-5 text-brand-pink" />
            <div>
              <p className="text-white/40 text-xs uppercase tracking-wider">Order ID</p>
              <p className="text-white font-mono text-sm mt-0.5">{params.orderId}</p>
            </div>
          </div>

          <div className="border-t border-white/5 pt-4">
            <p className="text-white/40 text-xs uppercase tracking-wider mb-1">Estimated Delivery</p>
            <p className="text-white font-medium">5–7 business days</p>
          </div>

          <div className="border-t border-white/5 pt-4">
            <p className="text-white/50 text-sm">
              We&apos;ll send you a confirmation email with tracking details once your order is shipped. 
              If you have any questions, feel free to{' '}
              <Link href="/contact" className="text-brand-pink hover:underline">
                contact us
              </Link>
              .
            </p>
          </div>
        </div>

        <Link href="/shop" className="btn-primary mt-8 inline-flex text-base px-8 py-4">
          continue shopping
          <ArrowRight className="w-4 h-4 ml-2" />
        </Link>
      </div>
    </div>
  );
}
