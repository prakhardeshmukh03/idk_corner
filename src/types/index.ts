// ─── Product Types ───────────────────────────────────────────────

export type ProductCategory =
  | 'gaming' | 'home' | 'bedroom' | 'cafe' | 'bar'
  | 'wedding' | 'love' | 'kids' | 'gym' | 'cars'
  | 'business' | 'custom' | 'religious' | 'motivational' | 'tabletop';

export interface VariantOption {
  name: string;
  options: string[];
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  category: ProductCategory;
  subcategory: string | null;
  description: string;
  short_description?: string;
  price: number;
  compare_at_price: number | null;
  images: string[];
  variants: VariantOption[];
  stock_quantity: number;
  is_featured: boolean;
  best_seller?: boolean;
  new_arrival?: boolean;
  customizable?: boolean;
  rating?: number | null;
  review_count?: number;
  tags?: string[];
  created_at: string;
}

// ─── Cart Types ──────────────────────────────────────────────────

export interface CartItem {
  product: Product;
  quantity: number;
  selectedVariants: Record<string, string>; // e.g. { "Color": "Pink", "Size": "Medium" }
}

export interface CartContextType {
  items: CartItem[];
  addItem: (product: Product, quantity: number, variants: Record<string, string>) => void;
  removeItem: (productId: string, variants: Record<string, string>) => void;
  updateQuantity: (productId: string, variants: Record<string, string>, quantity: number) => void;
  clearCart: () => void;
  itemCount: number;
  subtotal: number;
  shippingFee: number;
  total: number;
}

// ─── Order Types ─────────────────────────────────────────────────

export type PaymentStatus = 'pending' | 'paid' | 'failed';
export type OrderStatus = 'processing' | 'shipped' | 'delivered' | 'cancelled';

export interface ShippingAddress {
  name: string;
  phone: string;
  email: string;
  address_line1: string;
  address_line2: string;
  city: string;
  state: string;
  pincode: string;
}

export interface OrderItem {
  product_id: string;
  name: string;
  variant: Record<string, string>;
  quantity: number;
  price: number;
}

export interface Order {
  id: string;
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  shipping_address: ShippingAddress;
  items: OrderItem[];
  subtotal: number;
  shipping_fee: number;
  total: number;
  razorpay_order_id: string;
  razorpay_payment_id: string;
  payment_status: PaymentStatus;
  order_status: OrderStatus;
  created_at: string;
}

// ─── Contact Types ───────────────────────────────────────────────

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  message: string;
  created_at: string;
}

// ─── Razorpay Types ──────────────────────────────────────────────

export interface RazorpayOrderResponse {
  razorpay_order_id: string;
  amount: number;
  currency: string;
}

export interface RazorpayPaymentResponse {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
}

// Global Razorpay type declaration
declare global {
  interface Window {
    Razorpay: new (options: RazorpayOptions) => RazorpayInstance;
  }
}

export interface RazorpayOptions {
  key: string;
  amount: number;
  currency: string;
  name: string;
  description: string;
  order_id: string;
  handler: (response: RazorpayPaymentResponse) => void;
  prefill?: {
    name?: string;
    email?: string;
    contact?: string;
  };
  theme?: {
    color?: string;
  };
  modal?: {
    ondismiss?: () => void;
  };
}

export interface RazorpayInstance {
  open: () => void;
  close: () => void;
}
