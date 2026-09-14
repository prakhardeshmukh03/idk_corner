# idk — neon lights, fairy lights & artificial flowers

A production-ready e-commerce website built with Next.js 14, Tailwind CSS, Supabase, and Razorpay.

---

## 🚀 What's Inside

- **Homepage** with animated hero, category tiles, product carousel, testimonials, newsletter signup
- **Shop page** with filters (category, subcategory, sort, search)
- **Product detail pages** with image gallery, variant selector, related products
- **Cart** with quantity management and order summary
- **Checkout** with shipping form, validation, and Razorpay payment integration
- **Order confirmation** page
- **About, Contact, Privacy Policy, Terms, Shipping & Returns** pages
- **Custom 404** page
- **18 seed products** across neon lights, fairy lights, and artificial flowers

---

## 📋 Setup Guide (Step-by-Step)

Follow these steps in order. No coding experience needed — just copy-paste and click buttons.

### Step 1: Install Node.js

1. Go to [https://nodejs.org](https://nodejs.org)
2. Download the **LTS** version (the big green button)
3. Install it — just click "Next" through all the prompts
4. To verify it worked, open your terminal and type: `node --version` — you should see a version number

### Step 2: Download the Project

If you haven't already, download or clone this project to your computer.

### Step 3: Install Dependencies

1. Open a terminal in the project folder
2. Run:
   ```
   npm install
   ```

### Step 4: Create a Supabase Account & Database

1. Go to [https://supabase.com](https://supabase.com) and sign up (free)
2. Click **"New Project"**
3. Give it a name (e.g., `idk-store`), set a database password (save this somewhere safe), choose a region close to you (e.g., Mumbai)
4. Wait for the project to finish setting up (1-2 minutes)

**Get your API keys:**
1. In your Supabase dashboard, go to **Settings** → **API** (in the left sidebar)
2. Copy the **Project URL** — it looks like `https://abcdefgh.supabase.co`
3. Copy the **anon/public** key (the long string under "Project API keys")

**Create the database tables:**
1. In your Supabase dashboard, go to **SQL Editor** (in the left sidebar)
2. Click **"New Query"**
3. Open the file `seed/seed.sql` from this project
4. Copy ALL the contents and paste them into the SQL editor
5. Click **"Run"** (or press Ctrl+Enter)
6. You should see "Success" — this creates all tables and adds 18 sample products

### Step 5: Create a Razorpay Account

1. Go to [https://razorpay.com](https://razorpay.com) and sign up
2. After signing in, you'll be in **Test Mode** by default (there's a toggle at the top — make sure it says "Test Mode")
3. Go to **Settings** → **API Keys**
4. Click **"Generate Key"**
5. You'll see two values:
   - **Key ID** — starts with `rzp_test_`
   - **Key Secret** — a long string (⚠️ save this immediately, you can only see it once!)

### Step 6: Set Up Environment Variables

1. In the project folder, find the file `.env.local.example`
2. Make a copy of it and rename the copy to `.env.local`
3. Open `.env.local` in any text editor and fill in your values:

```
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-long-anon-key-here
NEXT_PUBLIC_RAZORPAY_KEY_ID=rzp_test_your_key_id
RAZORPAY_KEY_SECRET=your_razorpay_secret
```

4. Save the file

### Step 7: Run the Site Locally

1. In your terminal (in the project folder), run:
   ```
   npm run dev
   ```
2. Open your browser and go to [http://localhost:3000](http://localhost:3000)
3. You should see the idk homepage! 🎉

### Step 8: Deploy to Vercel (Make It Live!)

1. Push your project to GitHub:
   - Create a GitHub account at [https://github.com](https://github.com) if you don't have one
   - Create a new repository (call it `idk` or anything you like)
   - Push your code to it

2. Go to [https://vercel.com](https://vercel.com) and sign up with your GitHub account

3. Click **"New Project"** → **"Import"** your `idk` repository

4. **Add environment variables** — this is important!
   - Before clicking "Deploy", scroll down to "Environment Variables"
   - Add each of these one by one (same values as your `.env.local`):
     - `NEXT_PUBLIC_SUPABASE_URL`
     - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
     - `NEXT_PUBLIC_RAZORPAY_KEY_ID`
     - `RAZORPAY_KEY_SECRET`

5. Click **"Deploy"**
6. Wait 1-2 minutes — Vercel will build and deploy your site
7. You'll get a URL like `https://idk-xxx.vercel.app` — that's your live site! 🚀

---

## 🔄 How to Swap Placeholder Images

The product images currently use Unsplash stock photos. To use your own:

**Option A: Update in Supabase (recommended)**
1. Go to your Supabase dashboard → **Table Editor** → `products` table
2. Click on a product row
3. Edit the `images` field — replace the URLs with your own image URLs
4. You can upload images to any image hosting service (e.g., [imgbb.com](https://imgbb.com), Supabase Storage, or Cloudinary)

**Option B: Use Supabase Storage**
1. In Supabase, go to **Storage** → create a bucket called `product-images`
2. Upload your product photos
3. Copy the public URL for each image
4. Update the `images` array in the products table with these URLs
5. Add the Supabase storage hostname to `next.config.mjs` → `images.remotePatterns`

---

## 🧪 Testing Payments

The site uses Razorpay **test mode** by default. To test a payment:

1. Use test card number: `4111 1111 1111 1111`
2. Any future expiry date (e.g., `12/30`)
3. Any CVV (e.g., `123`)
4. For UPI, use: `success@razorpay`

No real money will be charged in test mode.

---

## 📁 Project Structure

```
src/
├── app/                  # Pages (Next.js App Router)
│   ├── page.tsx          # Homepage
│   ├── shop/             # Shop + product detail pages
│   ├── cart/             # Cart page
│   ├── checkout/         # Checkout page
│   ├── order-confirmation/  # Order confirmation
│   ├── about/            # About page
│   ├── contact/          # Contact page
│   └── api/              # API routes (Razorpay, contact form)
├── components/           # React components
├── lib/                  # Utility functions, Supabase client
├── types/                # TypeScript interfaces
seed/
└── seed.sql              # Database schema + 18 seed products
```

---

## 💳 Going Live with Real Payments

When you're ready to accept real payments:

1. Complete Razorpay's KYC/activation process in your Razorpay dashboard
2. Once approved, toggle from "Test Mode" to "Live Mode"
3. Generate new **live** API keys (Settings → API Keys)
4. Update your environment variables in Vercel with the new live keys
5. Redeploy (Vercel does this automatically if you push to GitHub)

---

## 🛠 Tech Stack

- **Next.js 14** (App Router, TypeScript)
- **Tailwind CSS v3** (styling)
- **Framer Motion** (animations)
- **Supabase** (PostgreSQL database)
- **Razorpay** (payment processing)
- **Lucide React** (icons)
- **Vercel** (hosting)
