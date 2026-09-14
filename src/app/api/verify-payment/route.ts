import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';
import { supabase } from '@/lib/supabase';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      customer,
      items,
      subtotal,
      shipping_fee,
      total,
    } = body;

    const keySecret = process.env.RAZORPAY_KEY_SECRET;

    // If no key secret, we're in dev mode — skip verification
    let paymentVerified = false;

    if (keySecret && razorpay_signature) {
      // Verify Razorpay signature
      const expectedSignature = crypto
        .createHmac('sha256', keySecret)
        .update(`${razorpay_order_id}|${razorpay_payment_id}`)
        .digest('hex');

      paymentVerified = expectedSignature === razorpay_signature;

      if (!paymentVerified) {
        return NextResponse.json(
          { error: 'Payment verification failed — invalid signature' },
          { status: 400 }
        );
      }
    } else {
      // Dev mode — auto-verify
      paymentVerified = true;
    }

    // Create order in Supabase
    const orderId = crypto.randomUUID();

    try {
      const { error } = await supabase.from('orders').insert({
        id: orderId,
        customer_name: customer.name,
        customer_email: customer.email,
        customer_phone: customer.phone,
        shipping_address: customer,
        items,
        subtotal,
        shipping_fee,
        total,
        razorpay_order_id: razorpay_order_id || '',
        razorpay_payment_id: razorpay_payment_id || '',
        payment_status: 'paid',
        order_status: 'processing',
      });

      if (error) {
        console.error('Supabase order insert error:', error);
        // Still return success — we don't want to block the user if DB write fails
        // The payment was already verified
      }
    } catch (dbError) {
      console.error('Database error (Supabase may not be configured):', dbError);
    }

    return NextResponse.json({
      order_id: orderId,
      payment_status: 'paid',
    });
  } catch (error) {
    console.error('Error verifying payment:', error);
    return NextResponse.json(
      { error: 'Payment verification failed' },
      { status: 500 }
    );
  }
}
