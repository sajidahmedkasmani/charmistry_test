import type { Metadata } from 'next';
import { Cormorant_Garamond, Plus_Jakarta_Sans, Instrument_Serif } from 'next/font/google';
import './globals.css';
import StorefrontShell from '@/components/StorefrontShell';
import StoreFooter from '@/components/StoreFooter';

const displayFont = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-display',
});

// Big editorial headlines on the homepage
const editorialFont = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-instrument',
});

const bodyFont = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-body',
});

export const metadata: Metadata = {
  title: 'Charm & Chain — Luxury Artificial Jewelry & Custom Charm Bar',
  description:
    'Tarnish-resistant 18K gold plated jewelry, necklaces, anklets, and an interactive Charm Bar to build your custom bracelet.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${displayFont.variable} ${bodyFont.variable} ${editorialFont.variable}`}>
      <body className="min-h-screen bg-[#faf7f2] text-[#231115] antialiased">
        <StorefrontShell footer={<StoreFooter />}>{children}</StorefrontShell>
      </body>
    </html>
  );
}
