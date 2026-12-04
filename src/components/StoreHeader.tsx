'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ShoppingBag, Menu, X, Sparkle } from 'lucide-react';

const NAV = [
  { href: '/', label: 'Home' },
  { href: '/products', label: 'Shop' },
  { href: '/about-us', label: 'About us' },
  { href: '/contact-us', label: 'Contact us' },
  // { href: '/#faq', label: 'FAQs' },
];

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

  useEffect(() => setMenuOpen(false), [pathname]);

  return (
    <header className="sticky top-0 z-40">
      <div className="bg-ink px-4 py-2 text-center text-xs text-white">
        Best Artificial Jewelry in Pakistan now
        <span className="hidden sm:inline"> &nbsp;|&nbsp; Cash on delivery across Pakistan</span>
      </div>

      <div className="border-b border-sand bg-pearl/95 backdrop-blur-xl">
        <div className="mx-auto flex h-[68px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
          <Link href="/" className="font-serif text-[26px] font-semibold leading-none tracking-tight text-ink">
            Charmistry 
            {/* <span className="text-xs">Handmade jewelry</span> */}
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-9 text-sm font-medium text-ink/75 md:flex">
            {NAV.map(l => (
              <Link
                key={l.href}
                href={l.href}
                className={`border-b-2 py-1 transition-colors hover:text-wine ${
                  pathname === l.href ? 'border-wine text-wine' : 'border-transparent'
                }`}
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <Link
              href="/cart"
              className="relative inline-flex items-center gap-2 rounded-full border border-ink/20 px-4 py-2 text-sm font-semibold text-ink transition hover:border-wine hover:text-wine"
              aria-label={`Shopping bag, ${cartCount} item${cartCount === 1 ? '' : 's'}`}
            >
              <ShoppingBag className="h-4 w-4" />
              <span>Basket</span>
              {cartCount > 0 && (
                <span className="grid h-5 min-w-5 place-items-center rounded-full bg-wine px-1 text-[11px] font-bold leading-none text-white">
                  {cartCount}
                </span>
              )}
            </Link>
            <Link
              href="/customize"
              className="bg-gilt relative inline-flex items-center gap-2 rounded-full border border-ink/20 px-4 py-2 text-sm font-semibold text-ink transition hover:border-wine hover:text-wine"
              aria-label={`Shopping bag, ${cartCount} item${cartCount === 1 ? '' : 's'}`}
            >
              <Sparkle className="h-4 w-4 shrink-0 text-wine" />
              <span>Customize yours</span>
            </Link>
            <button
              type="button"
              onClick={() => setMenuOpen(o => !o)}
              className="grid h-10 w-10 place-items-center rounded-full border border-ink/20 text-ink md:hidden"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav aria-label="Mobile" className="border-t border-sand bg-pearl px-4 pb-5 pt-2 md:hidden">
            {NAV.map(l => (
              <Link key={l.href} href={l.href} className="block border-b border-sand py-3.5 font-serif text-xl text-ink last:border-0">
                {l.label}
              </Link>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}
