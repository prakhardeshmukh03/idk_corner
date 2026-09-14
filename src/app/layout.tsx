import type { Metadata } from 'next';
import { Poppins, Playfair_Display } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CartProvider from '@/components/CartProvider';
import WishlistProvider from '@/components/WishlistProvider';
import WhatsAppButton from '@/components/WhatsAppButton';

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-poppins',
  display: 'swap',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-playfair',
  display: 'swap',
  style: ['normal', 'italic'],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://idk.store'),
  title: {
    default: 'IDK Neon Signs | Light Up Your Space',
    template: '%s | IDK Neon Signs',
  },
  description:
    'IDK — India\'s premium custom LED neon sign brand. Design custom name lights, business logos & aesthetic room decor with pan-India delivery.',
  keywords: [
    'LED neon signs',
    'custom neon signs India',
    'neon wall art',
    'business logo neon',
    'custom name lights',
    'IDK neon',
  ],
  openGraph: {
    title: 'IDK Neon Signs | Light Up Your Space',
    description:
      'India\'s premium custom LED neon sign store. Live 3D custom text builder & business neon sign maker.',
    type: 'website',
    locale: 'en_IN',
    siteName: 'IDK Neon Signs',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'IDK Neon Signs | Light Up Your Space',
    description:
      'India\'s premium custom LED neon sign store. Live 3D custom text builder & business neon sign maker.',
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${poppins.variable} ${playfair.variable}`}>
      <body className="font-sans antialiased bg-brand-dark text-white min-h-screen">
        <CartProvider>
          <WishlistProvider>
            <Navbar />
            <main className="min-h-screen">{children}</main>
            <Footer />
            <WhatsAppButton />
          </WishlistProvider>
        </CartProvider>
      </body>
    </html>
  );
}
