export const brand = {
  name: 'IDK',
  tagline: 'Light up your world.',
  announcement: '✨ CUSTOM NEON SIGNS • PAN-INDIA DELIVERY • MADE TO ORDER',
  currency: 'INR',
  contactEmail: 'hello@idk.store',
  contactPhone: '+91 98765 43210',
  whatsappNumber: '919876543210',
  shippingText: 'Secure packaging and reliable delivery.',
  warrantyText: 'Warranty information is shared with your order confirmation.',
  social: { instagram: '#', facebook: '#', pinterest: '#', youtube: '#' },
} as const;

export const collections = [
  { slug: 'gaming', name: 'Gaming', description: 'Level up the room you play in.' },
  { slug: 'home', name: 'Home', description: 'A brighter everyday backdrop.' },
  { slug: 'bedroom', name: 'Bedroom', description: 'Set the mood before the lights go down.' },
  { slug: 'cafe', name: 'Cafe & Restaurant', description: 'Make your wall the talking point.' },
  { slug: 'bar', name: 'Bar & Pub', description: 'Set the after-hours mood.' },
  { slug: 'wedding', name: 'Wedding', description: 'A glow worth remembering.' },
  { slug: 'love', name: 'Love & Couples', description: 'Words that light up your world.' },
  { slug: 'kids', name: 'Kids', description: 'Bright ideas for little dreamers.' },
  { slug: 'gym', name: 'Gym & Fitness', description: 'Fuel the grind with electric energy.' },
  { slug: 'cars', name: 'Cars & Bikes', description: 'Garage-worthy neon for gearheads.' },
  { slug: 'religious', name: 'Religious', description: 'Illuminated faith for your space.' },
  { slug: 'motivational', name: 'Motivational', description: 'Words that push you forward.' },
  { slug: 'tabletop', name: 'Tabletop', description: 'Small signs with big energy.' },
  { slug: 'business', name: 'Business', description: 'Put your identity in lights.' },
  { slug: 'custom', name: 'Custom Neon', description: 'Made from your idea.' },
] as const;

export const spaces = [
  'Bedroom', 'Gaming Room', 'Living Room', 'Cafe',
  'Restaurant', 'Bar', 'Office', 'Gym', 'Salon', 'Studio',
] as const;

export const occasions = [
  'Birthday', 'Wedding', 'Anniversary', 'Housewarming',
  "Valentine's", 'Diwali', 'Christmas', 'Parties', 'Business Launch',
] as const;

/** Centralized FAQ data */
export const faqs = [
  ['Are these real neon lights?', 'IDK signs use modern LED neon tubing — not glass neon. They deliver a bright, authentic glow with a low-heat, energy-efficient finish.'],
  ['How much electricity does a neon sign consume?', 'LED neon signs typically consume very little power — similar to a small desk lamp. Exact wattage depends on sign size.'],
  ['How do I install it?', 'Each sign comes with product-specific mounting guidance and hardware. Most signs can be wall-mounted in minutes.'],
  ['Can I create a custom design?', 'Yes. Use the custom neon builder for text signs, or request a business-logo quote for complex artwork.'],
  ['Can I order a business logo?', 'Absolutely. Visit the Custom Logo page to submit your artwork and get a quote from the IDK team.'],
  ['How long does delivery take?', 'Made-to-order signs typically ship within 5–10 business days. Ready-to-ship products are dispatched sooner.'],
  ['Do you offer outdoor neon?', 'Outdoor-rated options are available for select designs. Choose "Outdoor" in the custom flow for a quote.'],
  ['What happens if the sign arrives damaged?', 'Contact us immediately with photos. We take packaging seriously and will work with you to resolve any transit damage.'],
  ['Do you provide warranty?', 'Warranty details are confirmed with your order. Each product page includes relevant coverage information.'],
  ['What payment methods are supported?', 'We accept all major cards, UPI, net banking, and wallets through Razorpay secure checkout.'],
] as const;

/** Trust / Why IDK points */
export const trustPoints = [
  { title: 'Premium LED Neon', detail: 'Flexible LED tubing with a clean, modern glow.' },
  { title: 'Custom Designs', detail: 'From names to business logos, made around your idea.' },
  { title: 'Secure Packaging', detail: 'Thoughtfully packed for the journey to your wall.' },
  { title: 'Easy Installation', detail: 'Clear mounting guidance with every sign.' },
  { title: 'Pan-India Delivery', detail: 'We ship across India with tracked logistics.' },
  { title: 'Made to Order', detail: 'Each sign is crafted specifically for your space.' },
] as const;
