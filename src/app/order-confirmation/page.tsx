'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { CheckCircle2, Package, ArrowRight, ShieldCheck, Truck } from 'lucide-react';
import { formatPrice } from '@/lib/utils';
import { Suspense } from 'react';

function OrderConfirmationContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get('order_id') || `IDK-${Math.floor(100000 + Math.random() * 900000)}`;
  const paymentId = searchParams.get('payment_id') || 'pay_demo_success';

  return (
    <div className="pt-28 pb-20 bg-brand-dark min-h-screen">
      <div className="container-custom max-w-3xl text-center">
        <div className="w-20 h-20 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto mb-6 shadow-[0_0_30px_rgba(16,185,129,0.4)]">
          <CheckCircle2 className="w-10 h-10" />
        </div>

        <span className="text-emerald-400 text-xs font-bold tracking-[0.2em] uppercase">PAYMENT SUCCESSFUL</span>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white mt-2 tracking-tight">
          THANK YOU FOR YOUR ORDER!
        </h1>
        <p className="text-white/70 text-base mt-3 max-w-lg mx-auto">
          We&apos;ve received your custom neon sign order and our light artisans are getting to work!
        </p>

        <div className="mt-8 bg-brand-charcoal rounded-3xl p-6 sm:p-8 border border-white/10 text-left space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/10">
            <div>
              <span className="text-xs text-white/50 block">Order Number</span>
              <span className="text-white font-extrabold text-xl tracking-wide">{orderId}</span>
            </div>
            <div>
              <span className="text-xs text-white/50 block">Razorpay Payment ID</span>
              <span className="text-brand-pink font-mono text-sm">{paymentId}</span>
            </div>
            <div>
              <span className="text-xs text-white/50 block">Estimated Delivery</span>
              <span className="text-brand-gold font-bold text-sm">5 - 7 Business Days</span>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-white font-bold text-base flex items-center gap-2">
              <Truck className="w-5 h-5 text-brand-pink" />
              What Happens Next?
            </h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-4 rounded-2xl bg-black/30 border border-white/5">
                <span className="text-brand-pink text-xs font-bold uppercase">Step 1</span>
                <h4 className="text-white font-semibold text-sm mt-1">Design Proof</h4>
                <p className="text-white/50 text-xs mt-1">Our designers verify your vector mock-up within 12 hours.</p>
              </div>

              <div className="p-4 rounded-2xl bg-black/30 border border-white/5">
                <span className="text-brand-pink text-xs font-bold uppercase">Step 2</span>
                <h4 className="text-white font-semibold text-sm mt-1">Crafting & Testing</h4>
                <p className="text-white/50 text-xs mt-1">Precision CNC laser acrylic cutting & 24-hr burn-in stress test.</p>
              </div>

              <div className="p-4 rounded-2xl bg-black/30 border border-white/5">
                <span className="text-brand-pink text-xs font-bold uppercase">Step 3</span>
                <h4 className="text-white font-semibold text-sm mt-1">Crated Express Shipping</h4>
                <p className="text-white/50 text-xs mt-1">Packed in wooden crates with Bluedart / Delhivery live tracking.</p>
              </div>
            </div>
          </div>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/10">
            <div className="flex items-center gap-2 text-white/60 text-xs">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              Backed by IDK 1-Year Full Warranty
            </div>

            <div className="flex items-center gap-3 w-full sm:w-auto">
              <Link href="/account" className="btn-secondary text-xs py-2.5 px-5 w-full sm:w-auto text-center">
                Track Order
              </Link>
              <Link href="/shop" className="btn-primary text-xs py-2.5 px-5 w-full sm:w-auto text-center flex items-center justify-center gap-1.5">
                Shop More <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function OrderConfirmationPage() {
  return (
    <Suspense fallback={<div className="pt-32 text-center text-white">Loading order summary...</div>}>
      <OrderConfirmationContent />
    </Suspense>
  );
}
