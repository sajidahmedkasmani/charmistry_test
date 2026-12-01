'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ShoppingBag, Sparkles, Menu, X } from 'lucide-react';

export default function StoreHeader() {
  const pathname = usePathname();
  const [cartCount, setCartCount] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    let active = true;
    fetch('/api/cart', { cache: 'no-store' })
      .then(r => (r.ok ? r.json() : []))
      .then((items: { quantity?: number }[]) => {
        if (!active || !Array.isArray(items)) return;
        setCartCount(items.reduce((s, i) => s + (i.quantity ?? 1), 0));
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [pathname]);

  const navLinks = [
    { href: '/products', label: 'Shop All' },
    { href: '/charm-bar', label: 'Charm Bar' },
    { href: '/#how-it-works', label: 'How It Works' },
    { href: '/#lookbook', label: 'Lookbook' },
  ];

  return (
    <header className="sticky top-0 z-40">
      {/* Top Announcement Bar */}
      <div className="bg-[#231115] text-[#f7dca1] text-[11px] sm:text-xs font-medium tracking-wide py-2 px-4 text-center">
        <span>✨ Free Velvet Gift Box on every Custom Bracelet</span>
        <span className="hidden sm:inline"> · 18K Gold Plated &amp; Tarnish-Resistant · Cash on Delivery</span>
      </div>

      {/* Main Nav */}
      <div className="bg-[#faf7f2]/90 backdrop-blur-xl border-b border-[#eadccf]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2 group">
            <span className="w-8 h-8 rounded-full bg-[#6d172b] text-[#f7dca1] grid place-items-center text-sm font-serif font-bold shadow-sm group-hover:scale-105 transition">
              C
            </span>
            <div className="leading-tight">
              <span className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-[#231115]">
                Charm &amp; Chain
              </span>
              <span className="block text-[9px] uppercase tracking-[0.28em] text-[#9b6c2c] font-bold -mt-0.5">
                Jewelry Atelier
              </span>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#4a3237]">
            {navLinks.map(l => {
              const active = pathname === l.href;
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  className={`transition-colors hover:text-[#6d172b] ${
                    active ? 'text-[#6d172b] font-bold' : ''
                  }`}
                >
                  {l.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5">
            <Link
              href="/charm-bar"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-[#6d172b] px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-[#531020] transition"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#f7dca1]" />
              Build Bracelet
            </Link>

            <Link
              href="/cart"
              className="relative inline-flex items-center gap-1.5 rounded-full border border-[#dfd0c0] bg-white px-3.5 py-2 text-xs font-bold text-[#231115] hover:border-[#6d172b] transition"
            >
              <ShoppingBag className="w-4 h-4 text-[#6d172b]" />
              <span>Bag</span>
              {cartCount > 0 && (
                <span className="min-w-5 h-5 px-1 rounded-full bg-[#6d172b] text-white text-[10px] leading-5 text-center">
                  {cartCount}
                </span>
              )}
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden p-2 rounded-full border border-[#e3d3c3] bg-white text-[#231115]"
              aria-label="Toggle menu"
            >
              {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {menuOpen && (
          <div className="md:hidden border-t border-[#eadccf] bg-[#faf7f2] px-4 py-4 space-y-2">
            {navLinks.map(l => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setMenuOpen(false)}
                className="block py-2 text-sm font-semibold text-[#231115] border-b border-[#efe3d6] last:border-0"
              >
                {l.label}
              </Link>
            ))}
            <Link
              href="/charm-bar"
              onClick={() => setMenuOpen(false)}
              className="mt-2 w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#6d172b] py-2.5 text-sm font-bold text-white"
            >
              <Sparkles className="w-4 h-4 text-[#f7dca1]" /> Build Custom Bracelet
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}
