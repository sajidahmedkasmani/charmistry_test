'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ShoppingBag, Menu, X } from 'lucide-react';

const NAV = [
  { href: '/products', label: 'Shop all' },
  { href: '/#new', label: 'New arrivals' },
  { href: '/charm-bar', label: 'Customize' },
  { href: '/#faq', label: 'FAQs' },
];

export default function StoreHeader() {
  const pathname = usePathname();
  const isHome = pathname === '/';
  const [cartCount, setCartCount] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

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

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // On the homepage the header floats transparent over the hero, then turns solid after scrolling.
  const solid = !isHome || scrolled || menuOpen;
  const tone = solid ? 'text-ink' : 'text-white';
  const underline =
    "relative py-1 after:absolute after:-bottom-0.5 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-300 hover:after:scale-x-100";

  return (
    <header className="sticky top-0 z-50">
      <div className="flex h-8 items-center justify-center bg-night px-4 text-xs text-gilt">
        Free velvet gift box on every custom bracelet
        <span className="hidden sm:inline"> &nbsp;|&nbsp; Cash on delivery across Pakistan</span>
      </div>

      <div
        className={`transition-[background-color,box-shadow,backdrop-filter] duration-500 ${
          solid ? 'bg-pearl/90 shadow-[0_1px_0_0_#efe4d6] backdrop-blur-xl' : 'bg-transparent'
        }`}
      >
        <div className={`mx-auto flex h-[68px] max-w-7xl items-center justify-between gap-4 px-4 transition-colors duration-500 sm:px-6 ${tone}`}>
          <Link href="/" className="font-editorial text-[32px] leading-none tracking-tight">
            Charm &amp; Chain
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-10 text-sm font-semibold md:flex">
            {NAV.map(l => (
              <Link key={l.href} href={l.href} className={`${underline} ${pathname === l.href ? 'after:scale-x-100' : ''}`}>
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <Link
              href="/cart"
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition ${
                solid ? 'border-ink/20 hover:border-wine hover:text-wine' : 'border-white/40 hover:bg-white hover:text-ink'
              }`}
              aria-label={`Shopping bag, ${cartCount} item${cartCount === 1 ? '' : 's'}`}
            >
              <ShoppingBag className="h-4 w-4" />
              <span>Bag</span>
              {cartCount > 0 && (
                <span className="grid h-5 min-w-5 place-items-center rounded-full bg-gilt px-1 text-[11px] font-bold leading-none text-ink">
                  {cartCount}
                </span>
              )}
            </Link>
            <button
              type="button"
              onClick={() => setMenuOpen(o => !o)}
              className={`grid h-10 w-10 place-items-center rounded-full border md:hidden ${solid ? 'border-ink/20' : 'border-white/40'}`}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav aria-label="Mobile" className="fade-up border-t border-sand px-4 pb-6 pt-2 md:hidden">
            {NAV.map(l => (
              <Link key={l.href} href={l.href} className="block border-b border-sand py-4 font-editorial text-3xl text-ink last:border-0">
                {l.label}
              </Link>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}
