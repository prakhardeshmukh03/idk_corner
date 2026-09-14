-- ══════════════════════════════════════════════════════════
-- IDK Neon Signs — Database Schema & Seed Data
-- Run this SQL in your Supabase SQL Editor (Dashboard → SQL Editor → New Query)
-- ══════════════════════════════════════════════════════════

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ─── Products Table ────────────────────────────────────────

CREATE TABLE IF NOT EXISTS products (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  category TEXT NOT NULL,
  subcategory TEXT,
  description TEXT NOT NULL,
  price NUMERIC NOT NULL,
  compare_at_price NUMERIC,
  images TEXT[] DEFAULT '{}',
  variants JSONB DEFAULT '[]',
  stock_quantity INTEGER NOT NULL DEFAULT 100,
  is_featured BOOLEAN DEFAULT false,
  is_best_seller BOOLEAN DEFAULT false,
  is_new_arrival BOOLEAN DEFAULT false,
  rating NUMERIC DEFAULT 4.9,
  review_count INTEGER DEFAULT 50,
  tags TEXT[] DEFAULT '{}',
  created_at TIMESTAMPTZ DEFAULT now()
);

-- ─── Orders Table ──────────────────────────────────────────

CREATE TABLE IF NOT EXISTS orders (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  customer_name TEXT NOT NULL,
  customer_email TEXT NOT NULL,
  customer_phone TEXT NOT NULL,
  shipping_address JSONB NOT NULL,
  items JSONB NOT NULL,
  subtotal NUMERIC NOT NULL,
  shipping_fee NUMERIC NOT NULL DEFAULT 0,
  total NUMERIC NOT NULL,
  razorpay_order_id TEXT,
  razorpay_payment_id TEXT,
  payment_status TEXT NOT NULL DEFAULT 'pending' CHECK (payment_status IN ('pending', 'paid', 'failed')),
  order_status TEXT NOT NULL DEFAULT 'processing' CHECK (order_status IN ('processing', 'shipped', 'delivered', 'cancelled')),
  created_at TIMESTAMPTZ DEFAULT now()
);

-- ─── Contact Messages Table ────────────────────────────────

CREATE TABLE IF NOT EXISTS contact_messages (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  message TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- ─── Row Level Security ────────────────────────────────────

-- Allow public read access to products
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Products are viewable by everyone" ON products;
CREATE POLICY "Products are viewable by everyone" ON products FOR SELECT USING (true);

-- Allow inserting orders publicly (during checkout)
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Orders can be created by anyone" ON orders;
CREATE POLICY "Orders can be created by anyone" ON orders FOR INSERT WITH CHECK (true);

-- Allow public inserting into contact_messages
ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Contact messages can be created by anyone" ON contact_messages;
CREATE POLICY "Contact messages can be created by anyone" ON contact_messages FOR INSERT WITH CHECK (true);

-- ─── Clear Existing Data ───────────────────────────────────

TRUNCATE TABLE products;

-- ─── Seed Data: 18 Neon Products ───────────────────────────

INSERT INTO products (name, slug, category, description, price, compare_at_price, images, variants, stock_quantity, is_featured, is_best_seller, is_new_arrival, rating, review_count, tags) VALUES
(
  'Good Vibes Only Neon Sign',
  'good-vibes-only-neon-sign',
  'quotes',
  'Spread positive energy across your space with our signature "Good Vibes Only" LED neon sign. Handcrafted with high-density LED neon flex tubing mounted on a crystal-clear contoured acrylic backing. Includes dimmer remote.',
  3499,
  4999,
  ARRAY['https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&w=1200&q=85'],
  '[{"name": "Warm Gold / 20 inch"}, {"name": "Electric Pink / 24 inch"}, {"name": "Cyan Blue / 30 inch"}]'::jsonb,
  50,
  true,
  true,
  false,
  4.9,
  128,
  ARRAY['quotes', 'bestseller', 'bedroom', 'cafe']
),
(
  'Game Over RGB Neon Sign',
  'game-over-rgb-neon-sign',
  'gaming',
  'Level up your streaming room or gaming station with the Game Over LED neon sign. Vibrant multi-color RGB lighting modes with wireless remote control.',
  4299,
  5999,
  ARRAY['https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=1200&q=85'],
  '[{"name": "RGB Multi-Color / 22 inch"}, {"name": "Neon Cyan / 22 inch"}]'::jsonb,
  40,
  true,
  true,
  false,
  4.9,
  94,
  ARRAY['gaming', 'rgb', 'bestseller']
),
(
  'Open Cafe & Lounge Neon Sign',
  'open-cafe-lounge-neon-sign',
  'cafe',
  'Attract passersby and signal warmth to your guests with a classic dual-tone illuminated OPEN sign. Essential for cafes, bars, boutiques, and studios.',
  4999,
  6499,
  ARRAY['https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=85'],
  '[{"name": "Red & Blue / 24 inch"}, {"name": "Warm White / 24 inch"}]'::jsonb,
  35,
  true,
  true,
  false,
  4.8,
  87,
  ARRAY['cafe', 'bar', 'business']
),
(
  'Angel Wings Neon Wall Art',
  'angel-wings-neon-wall-art',
  'home',
  'Create the ultimate Instagram photobooth wall in your cafe, lounge, or bedroom with our dual giant angel wings neon light installation.',
  7999,
  9999,
  ARRAY['https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&w=1200&q=85'],
  '[{"name": "Ice Blue & White Wings (Set of 2)"}, {"name": "Magenta Pink Wings (Set of 2)"}]'::jsonb,
  20,
  true,
  true,
  false,
  5.0,
  112,
  ARRAY['wings', 'photobooth', 'bestseller']
),
(
  'Custom Name Neon Sign',
  'custom-name-neon-sign',
  'bedroom',
  'Personalize your bedroom or nursery with your name, family name, or favorite word in custom fonts and vibrant neon glow colors.',
  2999,
  3999,
  ARRAY['https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=1200&q=85'],
  '[{"name": "Warm White / 18 inch"}, {"name": "Pink / 24 inch"}, {"name": "Purple / 30 inch"}]'::jsonb,
  100,
  true,
  true,
  false,
  4.9,
  210,
  ARRAY['custom', 'bedroom', 'name']
),
(
  'Better Together Wedding Neon Sign',
  'better-together-wedding-neon-sign',
  'wedding',
  'The quintessential backdrop light for engagement parties, weddings, and anniversaries. Warm romantic script font.',
  5499,
  6999,
  ARRAY['https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=85'],
  '[{"name": "Warm White Script / 36 inch"}, {"name": "Rose Gold Glow / 36 inch"}]'::jsonb,
  25,
  true,
  true,
  false,
  4.9,
  76,
  ARRAY['wedding', 'events', 'romantic']
),
(
  'Cocktails & Dreams Neon Sign',
  'cocktails-and-dreams-neon-sign',
  'bar',
  'Set the evening party mood with a classic retro bar light. Ideal for home bars, lounge setups, and restaurants.',
  4499,
  5999,
  ARRAY['https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1200&q=85'],
  '[{"name": "Electric Pink & Yellow / 24 inch"}]'::jsonb,
  30,
  false,
  false,
  true,
  4.8,
  42,
  ARRAY['bar', 'cocktail', 'new']
),
(
  'Hustle Harder Motivational Neon',
  'hustle-harder-motivational-neon',
  'motivational',
  'Fuel your ambition and stay focused in your home office, startup space, or gym setup with crisp neon typography.',
  3899,
  4999,
  ARRAY['https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=85'],
  '[{"name": "Pure White / 24 inch"}, {"name": "Fire Red / 28 inch"}]'::jsonb,
  35,
  false,
  false,
  true,
  4.9,
  38,
  ARRAY['motivational', 'office', 'hustle']
),
(
  'Aesthetic Cloud & Lightning Neon Lamp',
  'aesthetic-cloud-lightning-neon-lamp',
  'tabletop',
  'Dual-tone cloud and lightning bolt tabletop neon lamp powered by USB or batteries. Perfect for nightstands.',
  1799,
  2499,
  ARRAY['https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=1200&q=85'],
  '[{"name": "Blue Cloud + Yellow Bolt"}, {"name": "Pink Cloud + Ice Blue Bolt"}]'::jsonb,
  80,
  false,
  false,
  true,
  4.7,
  65,
  ARRAY['tabletop', 'bedroom', 'lamp']
),
(
  'Cyberpunk Katana Anime Neon Sign',
  'cyberpunk-katana-anime-neon-sign',
  'anime',
  'Illuminated neon katana blade with Japanese kanji script for anime enthusiasts and gaming rooms.',
  4799,
  5999,
  ARRAY['https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&w=1200&q=85'],
  '[{"name": "Neon Red & Cyan / 30 inch"}]'::jsonb,
  25,
  false,
  false,
  true,
  5.0,
  53,
  ARRAY['anime', 'katana', 'cyberpunk']
),
(
  'All You Need Is Love Neon Sign',
  'all-you-need-is-love-neon-sign',
  'quotes',
  'Inspiring, timeless typography light that transforms living rooms and master bedrooms into cozy sanctuaries.',
  4199,
  5499,
  ARRAY['https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&w=1200&q=85'],
  '[{"name": "Warm Gold / 28 inch"}, {"name": "Soft Pink / 28 inch"}]'::jsonb,
  30,
  false,
  false,
  false,
  4.8,
  49,
  ARRAY['quotes', 'livingroom', 'love']
),
(
  'Headphones & DJ Beats Neon Sign',
  'headphones-dj-beats-neon-sign',
  'music',
  'Glowing audio headphones for music producer studios, DJ booths, podcast setups, and listening corners.',
  3699,
  4799,
  ARRAY['https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=1200&q=85'],
  '[{"name": "Neon Cyan / 20 inch"}, {"name": "Lime Green / 20 inch"}]'::jsonb,
  40,
  false,
  false,
  true,
  4.9,
  31,
  ARRAY['music', 'dj', 'studio']
),
(
  'Shree Ram Divine LED Neon Sign',
  'shree-ram-divine-led-neon-sign',
  'religious',
  'Sacred spiritual neon light crafted with utmost devotion for home mandirs, entrance hallways, and festive occasions.',
  3299,
  4299,
  ARRAY['https://images.unsplash.com/photo-1609357605129-26f69add5d6e?auto=format&fit=crop&w=1200&q=85'],
  '[{"name": "Divine Orange Glow / 20 inch"}, {"name": "Golden Sun / 24 inch"}]'::jsonb,
  60,
  true,
  false,
  true,
  5.0,
  145,
  ARRAY['religious', 'mandir', 'festive']
),
(
  'Coffee First Neon Cafe Light',
  'coffee-first-neon-cafe-light',
  'cafe',
  'Cozy glowing coffee cup silhouette sign. Perfect over espresso machines, kitchen nooks, and artisan coffee shops.',
  2899,
  3699,
  ARRAY['https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1200&q=85'],
  '[{"name": "Warm Coffee Amber / 18 inch"}]'::jsonb,
  45,
  false,
  false,
  false,
  4.8,
  58,
  ARRAY['cafe', 'coffee', 'kitchen']
),
(
  'To The Moon & Back Neon Sign',
  'to-the-moon-and-back-neon-sign',
  'bedroom',
  'Dreamy moon crescent with handwritten font light. Designed to bring magical night vibes to bedroom walls.',
  3799,
  4899,
  ARRAY['https://images.unsplash.com/photo-1532767153582-b1a0e5145009?auto=format&fit=crop&w=1200&q=85'],
  '[{"name": "Ice Blue & Warm Gold / 24 inch"}]'::jsonb,
  35,
  false,
  false,
  false,
  4.9,
  62,
  ARRAY['bedroom', 'moon', 'dreamy']
),
(
  'Pac-Man Arcade Retro Neon Light',
  'pac-man-arcade-retro-neon-light',
  'gaming',
  'Nostalgic retro gaming icon featuring Pac-Man and ghost neon silhouette. A must-have for game dens.',
  3599,
  4599,
  ARRAY['https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=1200&q=85'],
  '[{"name": "Yellow & Red Multi-Set"}]'::jsonb,
  30,
  false,
  false,
  false,
  4.9,
  41,
  ARRAY['gaming', 'retro', 'arcade']
),
(
  'It Was All A Dream Neon Sign',
  'it-was-all-a-dream-neon-sign',
  'quotes',
  'Classic hip-hop homage statement light for master bedrooms, dressing rooms, and aesthetic studios.',
  4699,
  5999,
  ARRAY['https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&w=1200&q=85'],
  '[{"name": "Cool White / 32 inch"}, {"name": "Magenta Pink / 32 inch"}]'::jsonb,
  25,
  false,
  false,
  false,
  4.8,
  73,
  ARRAY['quotes', 'dream', 'bedroom']
),
(
  'Custom Business Logo Neon Light',
  'custom-business-logo-neon-light',
  'bar',
  'Turn your company logo, brand emblem, or store icon into a high-visibility LED neon sign. Upload artwork for instant proof.',
  6999,
  8999,
  ARRAY['https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=85'],
  '[{"name": "Custom Vector Contour / 24 in+"}, {"name": "Custom Acrylic Box / 30 in+"}]'::jsonb,
  100,
  true,
  true,
  true,
  5.0,
  189,
  ARRAY['custom', 'business', 'logo']
);
