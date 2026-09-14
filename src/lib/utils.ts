/**
 * Format a number as Indian Rupees (₹)
 */
export function formatPrice(price: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price);
}

/**
 * Generate a unique cart item key from product ID + selected variants
 */
export function cartItemKey(productId: string, variants: Record<string, string>): string {
  const variantStr = Object.entries(variants)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([k, v]) => `${k}:${v}`)
    .join('|');
  return `${productId}__${variantStr}`;
}

/**
 * Category display names
 */
export const categoryLabels: Record<string, string> = {
  gaming: 'Gaming',
  home: 'Home',
  bedroom: 'Bedroom',
  cafe: 'Cafe & Restaurant',
  bar: 'Bar & Pub',
  wedding: 'Wedding',
  love: 'Love & Couples',
  kids: 'Kids',
  gym: 'Gym & Fitness',
  cars: 'Cars & Bikes',
  business: 'Business',
  custom: 'Custom Neon',
  religious: 'Religious',
  motivational: 'Motivational',
  tabletop: 'Tabletop',
};

/**
 * Shipping fee logic: ₹99 flat, free above ₹999
 */
export const SHIPPING_THRESHOLD = 999;
export const SHIPPING_FEE = 99;

export function calculateShipping(subtotal: number): number {
  return subtotal >= SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
}

/**
 * Truncate text to a given length
 */
export function truncate(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength).trimEnd() + '…';
}

/**
 * Create a URL-friendly slug from a string
 */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

/**
 * Calculate discount percentage
 */
export function discountPercent(price: number, compareAt: number | null): number {
  if (!compareAt || compareAt <= price) return 0;
  return Math.round(((compareAt - price) / compareAt) * 100);
}

/**
 * Indian states list for checkout form
 */
export const INDIAN_STATES = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
  'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka',
  'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram',
  'Nagaland', 'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu',
  'Telangana', 'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal',
  'Andaman and Nicobar Islands', 'Chandigarh', 'Dadra and Nagar Haveli and Daman and Diu',
  'Delhi', 'Jammu and Kashmir', 'Ladakh', 'Lakshadweep', 'Puducherry',
];
