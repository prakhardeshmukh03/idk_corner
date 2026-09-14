'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Shield, Loader2 } from 'lucide-react';
import { useCart } from '@/components/CartProvider';
import { formatPrice, INDIAN_STATES } from '@/lib/utils';
import { ShippingAddress, RazorpayPaymentResponse } from '@/types';
import Script from 'next/script';

interface FormErrors {
  [key: string]: string;
}

export default function CheckoutPage() {
  const router = useRouter();
  const { items, subtotal, shippingFee, total, clearCart } = useCart();
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [paymentError, setPaymentError] = useState('');

  const [form, setForm] = useState<ShippingAddress>({
    name: '',
    phone: '',
    email: '',
    address_line1: '',
    address_line2: '',
    city: '',
    state: '',
    pincode: '',
  });

  const updateField = (field: keyof ShippingAddress, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const validate = (): boolean => {
    const newErrors: FormErrors = {};

    if (!form.name.trim()) newErrors.name = 'Name is required';
    if (!form.phone.trim()) newErrors.phone = 'Phone number is required';
    else if (!/^[6-9]\d{9}$/.test(form.phone.trim())) newErrors.phone = 'Enter a valid 10-digit Indian phone number';
    if (!form.email.trim()) newErrors.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) newErrors.email = 'Enter a valid email address';
    if (!form.address_line1.trim()) newErrors.address_line1 = 'Address is required';
    if (!form.city.trim()) newErrors.city = 'City is required';
    if (!form.state.trim()) newErrors.state = 'State is required';
    if (!form.pincode.trim()) newErrors.pincode = 'Pincode is required';
    else if (!/^\d{6}$/.test(form.pincode.trim())) newErrors.pincode = 'Enter a valid 6-digit pincode';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handlePayment = async () => {
    if (!validate()) return;
    if (items.length === 0) return;

    setLoading(true);
    setPaymentError('');

    try {
      // Step 1: Create Razorpay order
      const orderRes = await fetch('/api/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount: total,
          items: items.map((item) => ({
            product_id: item.product.id,
            name: item.product.name,
            variant: item.selectedVariants,
            quantity: item.quantity,
            price: item.product.price,
          })),
          shipping: form,
          subtotal,
          shipping_fee: shippingFee,
        }),
      });

      if (!orderRes.ok) {
        throw new Error('Failed to create order. Please try again.');
      }

      const orderData = await orderRes.json();

      // Step 2: Open Razorpay checkout
      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || '',
        amount: orderData.amount,
        currency: orderData.currency || 'INR',
        name: 'idk',
        description: `Order of ${items.length} item(s)`,
        order_id: orderData.razorpay_order_id,
        handler: async (response: RazorpayPaymentResponse) => {
          // Step 3: Verify payment
          try {
            const verifyRes = await fetch('/api/verify-payment', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
                customer: form,
                items: items.map((item) => ({
                  product_id: item.product.id,
                  name: item.product.name,
                  variant: item.selectedVariants,
                  quantity: item.quantity,
                  price: item.product.price,
                })),
                subtotal,
                shipping_fee: shippingFee,
                total,
              }),
            });

            if (!verifyRes.ok) {
              throw new Error('Payment verification failed');
            }

            const verifyData = await verifyRes.json();
            clearCart();
            router.push(`/order-confirmation/${verifyData.order_id}`);
          } catch {
            setPaymentError('Payment verification failed. Please contact support if money was deducted.');
            setLoading(false);
          }
        },
        prefill: {
          name: form.name,
          email: form.email,
          contact: form.phone,
        },
        theme: {
          color: '#D4537E',
        },
        modal: {
          ondismiss: () => {
            setLoading(false);
          },
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (error) {
      setPaymentError(error instanceof Error ? error.message : 'Something went wrong. Please try again.');
      setLoading(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="pt-24 pb-16 bg-brand-dark min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-white/50 text-lg">your cart is empty</p>
          <Link href="/shop" className="btn-primary mt-4 inline-flex">
            go to shop
          </Link>
        </div>
      </div>
    );
  }

  return (
    <>
      <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="lazyOnload" />

      <div className="pt-24 pb-16 bg-brand-dark min-h-screen">
        <div className="container-custom">
          <Link
            href="/cart"
            className="inline-flex items-center gap-2 text-white/40 hover:text-white text-sm mb-8 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> back to cart
          </Link>

          <h1 className="text-3xl sm:text-4xl font-bold text-white mb-8">checkout</h1>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Shipping Form */}
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-brand-charcoal rounded-2xl p-6 border border-white/5">
                <h2 className="text-lg font-semibold text-white mb-6">shipping details</h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name */}
                  <div className="sm:col-span-2">
                    <label className="text-white/60 text-sm mb-1.5 block">Full Name *</label>
                    <input
                      type="text"
                      value={form.name}
                      onChange={(e) => updateField('name', e.target.value)}
                      className={`input-field ${errors.name ? 'border-red-400/50' : ''}`}
                      placeholder="Your full name"
                    />
                    {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="text-white/60 text-sm mb-1.5 block">Phone *</label>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={(e) => updateField('phone', e.target.value)}
                      className={`input-field ${errors.phone ? 'border-red-400/50' : ''}`}
                      placeholder="10-digit phone number"
                      maxLength={10}
                    />
                    {errors.phone && <p className="text-red-400 text-xs mt-1">{errors.phone}</p>}
                  </div>

                  {/* Email */}
                  <div>
                    <label className="text-white/60 text-sm mb-1.5 block">Email *</label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => updateField('email', e.target.value)}
                      className={`input-field ${errors.email ? 'border-red-400/50' : ''}`}
                      placeholder="your@email.com"
                    />
                    {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
                  </div>

                  {/* Address Line 1 */}
                  <div className="sm:col-span-2">
                    <label className="text-white/60 text-sm mb-1.5 block">Address Line 1 *</label>
                    <input
                      type="text"
                      value={form.address_line1}
                      onChange={(e) => updateField('address_line1', e.target.value)}
                      className={`input-field ${errors.address_line1 ? 'border-red-400/50' : ''}`}
                      placeholder="House/flat number, street name"
                    />
                    {errors.address_line1 && <p className="text-red-400 text-xs mt-1">{errors.address_line1}</p>}
                  </div>

                  {/* Address Line 2 */}
                  <div className="sm:col-span-2">
                    <label className="text-white/60 text-sm mb-1.5 block">Address Line 2</label>
                    <input
                      type="text"
                      value={form.address_line2}
                      onChange={(e) => updateField('address_line2', e.target.value)}
                      className="input-field"
                      placeholder="Landmark, area (optional)"
                    />
                  </div>

                  {/* City */}
                  <div>
                    <label className="text-white/60 text-sm mb-1.5 block">City *</label>
                    <input
                      type="text"
                      value={form.city}
                      onChange={(e) => updateField('city', e.target.value)}
                      className={`input-field ${errors.city ? 'border-red-400/50' : ''}`}
                      placeholder="City"
                    />
                    {errors.city && <p className="text-red-400 text-xs mt-1">{errors.city}</p>}
                  </div>

                  {/* State */}
                  <div>
                    <label className="text-white/60 text-sm mb-1.5 block">State *</label>
                    <select
                      value={form.state}
                      onChange={(e) => updateField('state', e.target.value)}
                      className={`input-field ${errors.state ? 'border-red-400/50' : ''}`}
                    >
                      <option value="" className="bg-brand-charcoal">Select state</option>
                      {INDIAN_STATES.map((state) => (
                        <option key={state} value={state} className="bg-brand-charcoal">
                          {state}
                        </option>
                      ))}
                    </select>
                    {errors.state && <p className="text-red-400 text-xs mt-1">{errors.state}</p>}
                  </div>

                  {/* Pincode */}
                  <div>
                    <label className="text-white/60 text-sm mb-1.5 block">Pincode *</label>
                    <input
                      type="text"
                      value={form.pincode}
                      onChange={(e) => updateField('pincode', e.target.value)}
                      className={`input-field ${errors.pincode ? 'border-red-400/50' : ''}`}
                      placeholder="6-digit pincode"
                      maxLength={6}
                    />
                    {errors.pincode && <p className="text-red-400 text-xs mt-1">{errors.pincode}</p>}
                  </div>
                </div>
              </div>
            </div>

            {/* Order Summary + Pay */}
            <div className="lg:col-span-1">
              <div className="bg-brand-charcoal rounded-2xl p-6 border border-white/5 sticky top-28">
                <h2 className="text-lg font-semibold text-white mb-4">order summary</h2>

                {/* Items */}
                <div className="space-y-3 mb-4">
                  {items.map((item) => (
                    <div key={`${item.product.id}-${JSON.stringify(item.selectedVariants)}`} className="flex justify-between text-sm">
                      <span className="text-white/60 truncate flex-1 mr-2">
                        {item.product.name} × {item.quantity}
                      </span>
                      <span className="text-white flex-shrink-0">{formatPrice(item.product.price * item.quantity)}</span>
                    </div>
                  ))}
                </div>

                <div className="border-t border-white/10 pt-3 space-y-2 text-sm">
                  <div className="flex justify-between text-white/50">
                    <span>subtotal</span>
                    <span className="text-white">{formatPrice(subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-white/50">
                    <span>shipping</span>
                    <span className="text-white">
                      {shippingFee === 0 ? <span className="text-green-400">free</span> : formatPrice(shippingFee)}
                    </span>
                  </div>
                  <div className="border-t border-white/10 pt-2 flex justify-between font-semibold">
                    <span className="text-white">total</span>
                    <span className="text-white text-lg">{formatPrice(total)}</span>
                  </div>
                </div>

                {paymentError && (
                  <div className="mt-4 p-3 rounded-xl bg-red-400/10 border border-red-400/20 text-red-400 text-sm">
                    {paymentError}
                  </div>
                )}

                <button
                  onClick={handlePayment}
                  disabled={loading}
                  className="btn-primary w-full mt-6 text-base py-4 disabled:opacity-50"
                >
                  {loading ? (
                    <span className="flex items-center gap-2">
                      <Loader2 className="w-5 h-5 animate-spin" /> processing...
                    </span>
                  ) : (
                    `pay ${formatPrice(total)}`
                  )}
                </button>

                <div className="flex items-center justify-center gap-2 mt-4 text-white/30 text-xs">
                  <Shield className="w-3 h-3" />
                  <span>secured by Razorpay</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
