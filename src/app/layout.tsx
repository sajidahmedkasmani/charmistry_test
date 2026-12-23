import type { Metadata } from 'next';
import { Cormorant_Garamond, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import './motion.css';
import StorefrontShell from '@/components/StorefrontShell';
import StoreFooter from '@/components/StoreFooter';
import { SITE } from '@/lib/site-config';

const displayFont = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-display',
});

const bodyFont = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-body',
});

export const metadata: Metadata = {
  // title: 'Charm & Chain — Luxury Artificial Jewelry & Custom Charm Bar',
  title: SITE.name,
  description:
    'Tarnish-resistant 18K gold plated jewelry, necklaces, anklets, and an interactive Charm Bar to build your custom bracelet.',
  icons: {
    icon: '/charmistry-logo.png',
    apple: '/charmistry-logo.png',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${displayFont.variable} ${bodyFont.variable}`}>
      <body className="min-h-screen bg-[#faf6f0] text-[#103942] antialiased">
        <StorefrontShell footer={<StoreFooter />}>{children}</StorefrontShell>
      </body>
    </html>
  );
}
