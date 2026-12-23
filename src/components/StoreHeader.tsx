'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { ShoppingBag, Menu, X, Sparkle, UserRound, Heart } from 'lucide-react';
import { DEFAULT_HEADER_CONFIG, type HeaderConfig } from '@/lib/header-types';

export default function StoreHeader({
  initialConfig = DEFAULT_HEADER_CONFIG,
}: {
  initialConfig?: HeaderConfig;
}) {
  const pathname = usePathname();
  const [config, setConfig] = useState<HeaderConfig>(initialConfig);
  const [cartCount, setCartCount] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setConfig(initialConfig);
  }, [initialConfig]);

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

  useEffect(() => {
    let active = true;
    fetch('/api/header', { cache: 'no-store' })
      .then(r => (r.ok ? r.json() : null))
      .then((data: HeaderConfig | null) => {
        if (!active || !data) return;
        setConfig(prev => ({
          ...prev,
          ...data,
          navItems:
            Array.isArray(data.navItems) && data.navItems.length > 0
              ? data.navItems
              : prev.navItems,
        }));
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [pathname]);

  useEffect(() => setMenuOpen(false), [pathname]);

  return (
    <header className="sticky top-0 z-40">
      {config.showAnnouncement && config.announcementText && (
        <div className="bg-[#103942] px-4 py-2 text-center text-[11px] font-medium tracking-[0.14em] text-[#efd0a1]/90 uppercase">
          <span>{config.announcementText}</span>
          {config.announcementSecondary && (
            <span className="hidden text-[#faf6f0]/60 sm:inline">
              {' '}
              &middot; {config.announcementSecondary}
            </span>
          )}
        </div>
      )}

      <div className="border-b border-[#103942]/10 bg-[#faf6f0]/88 backdrop-blur-2xl supports-[backdrop-filter]:bg-[#faf6f0]/80">
        <div className="mx-auto flex h-[70px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
          <Link
            href="/"
            aria-label={config.brandName}
            className="group flex shrink-0 items-center rounded-xl bg-[#103942] px-3 py-1.5 ring-1 ring-[#c59f67]/30 transition-all duration-300 hover:ring-[#c59f67]/60"
          >
            <Image
              src="/charmistry-logo.png"
              alt={config.brandName}
              width={750}
              height={750}
              className="h-9 w-28 object-cover object-[center_45%] sm:h-10 sm:w-32"
              priority
            />
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-8 text-[13px] font-medium tracking-wide text-[#103942]/75 md:flex">
            {config.navItems.map(l => (
              <Link
                key={`${l.href}-${l.label}`}
                href={l.href}
                className={`link-draw py-1 transition-colors hover:text-[#103942] ${
                  pathname === l.href ? 'font-semibold text-[#103942]' : ''
                }`}
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href="/wishlist"
              className="grid h-10 w-10 place-items-center rounded-full border border-[#103942]/15 bg-[#f2ebe0]/50 text-[#103942] transition-all duration-200 hover:border-[#103942]/35 hover:bg-[#f2ebe0]"
              aria-label="Wishlist"
              title="Wishlist"
            >
              <Heart className="h-4 w-4" strokeWidth={1.75} />
            </Link>
            <Link
              href="/account"
              className="hidden items-center gap-2 rounded-full border border-[#103942]/15 bg-[#f2ebe0]/50 px-3.5 py-2 text-[13px] font-medium text-[#103942] transition-all duration-200 hover:border-[#103942]/35 hover:bg-[#f2ebe0] sm:inline-flex"
              aria-label="Your account"
            >
              <UserRound className="h-4 w-4" strokeWidth={1.75} />
              {/* <span className="hidden lg:inline">Account</span> */}
            </Link>
            <Link
              href="/cart"
              className="relative inline-flex items-center gap-2 rounded-full border border-[#103942]/15 bg-[#f2ebe0]/50 px-3.5 py-2 text-[13px] font-medium text-[#103942] transition-all duration-200 hover:border-[#103942]/35 hover:bg-[#f2ebe0]"
              aria-label={`Shopping bag, ${cartCount} item${cartCount === 1 ? '' : 's'}`}
            >
              <ShoppingBag className="h-4 w-4" strokeWidth={1.75} />
              {/* <span className="hidden sm:inline">Basket</span> */}
              {cartCount > 0 && (
                <span className="grid h-5 min-w-5 place-items-center rounded-full bg-[#103942] px-1.5 text-[10px] font-bold leading-none text-[#efd0a1]">
                  {cartCount}
                </span>
              )}
            </Link>
            <Link
              href="/customize"
              className="btn-gold inline-flex items-center gap-2 rounded-full bg-[#103942] px-4 py-2 text-[13px] font-semibold text-[#faf6f0] shadow-sm ring-1 ring-[#c59f67]/30 transition-all duration-300 hover:bg-[#164853]"
              aria-label="Customize yours"
            >
              <Sparkle className="h-3.5 w-3.5 shrink-0 text-[#efd0a1]" />
              <span className="hidden sm:inline">Customize</span>
            </Link>
            <button
              type="button"
              onClick={() => setMenuOpen(o => !o)}
              className="grid h-10 w-10 place-items-center rounded-full border border-[#103942]/15 text-[#103942] md:hidden"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav aria-label="Mobile" className="border-t border-[#103942]/10 bg-[#faf6f0] px-4 pb-5 pt-2 md:hidden">
            {config.navItems.map(l => (
              <Link
                key={`${l.href}-${l.label}`}
                href={l.href}
                className="block border-b border-[#103942]/10 py-3.5 font-serif text-xl text-[#103942] last:border-0"
              >
                {l.label}
              </Link>
            ))}
            <Link href="/account" className="block border-b border-[#103942]/10 py-3.5 font-serif text-xl text-[#103942] last:border-0">
              My account
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
}
