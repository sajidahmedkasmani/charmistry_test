'use client';

import { useEffect, useState, type ReactNode } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard, ShoppingBag, Gem, Link2, Sparkles, LayoutTemplate, Mail, Users, ExternalLink, LogOut, Menu, X, MoreHorizontal,
} from 'lucide-react';
import { SITE } from '@/lib/site-config';

type Item = { href: string; label: string; icon: typeof Gem; exact?: boolean; badge?: number };

export default function AdminShell({
  user,
  pending,
  logout,
  children,
}: {
  user: { name: string; role: string };
  pending: number;
  logout: () => void | Promise<void>;
  children: ReactNode;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  const nav: Item[] = [
    { href: '/admin', label: 'Dashboard', icon: LayoutDashboard, exact: true },
    { href: '/admin/orders', label: 'Orders', icon: ShoppingBag, badge: pending },
    { href: '/admin/products', label: 'Products', icon: Gem },
    { href: '/admin/chains', label: 'Chains', icon: Link2 },
    { href: '/admin/charms', label: 'Charms', icon: Sparkles },
    { href: '/admin/homepage', label: 'Homepage', icon: LayoutTemplate },
    { href: '/admin/settings', label: 'Settings', icon: LayoutTemplate },
    { href: '/admin/subscribers', label: 'Subscribers', icon: Mail },
    ...(user.role === 'super_admin' ? [{ href: '/admin/users', label: 'Users', icon: Users } as Item] : []),
  ];
  const isActive = (i: Item) => (i.exact ? pathname === i.href : pathname.startsWith(i.href));
  const current = nav.find(isActive);
  const tabs = nav.slice(0, 3);

  const Sidebar = (
    <>
      <div className="px-2">
        <Image src="/charmistry-logo.png" alt={SITE.name} width={750} height={750} className="h-12 w-40 rounded-sm object-cover object-[center_35%]" />
        <p className="adm-dim mt-1 text-xs">Atelier admin</p>
      </div>

      <div className="adm-soft mt-6 flex items-center gap-3 p-3">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[color:var(--a-gold)] font-editorial text-xl text-[color:var(--a-gold-ink)]">
          {user.name?.[0]?.toUpperCase() ?? 'A'}
        </span>
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold">{user.name}</p>
          <p className="adm-dim text-xs capitalize">{user.role.replace('_', ' ')}</p>
        </div>
      </div>

      <nav className="mt-5 space-y-1" aria-label="Admin">
        {nav.map(i => (
          <Link key={i.href} href={i.href} className="adm-nav" aria-current={isActive(i) ? 'page' : undefined}>
            <span className="flex items-center gap-3">
              <i.icon className="h-[18px] w-[18px]" strokeWidth={1.8} /> {i.label}
            </span>
            {i.badge ? <span className="adm-count">{i.badge}</span> : <span className="adm-dot" />}
          </Link>
        ))}
        <Link href="/" className="adm-nav !mt-4 !text-[color:var(--a-gold)]">
          <span className="flex items-center gap-3">
            <ExternalLink className="h-[18px] w-[18px]" strokeWidth={1.8} /> View storefront
          </span>
        </Link>
      </nav>

      <form action={logout} className="mt-auto pt-6">
        <button className="adm-btn adm-btn-ghost w-full !justify-start !rounded-2xl">
          <LogOut className="h-[18px] w-[18px]" /> Log out
        </button>
      </form>
    </>
  );

  return (
    <>
      {/* desktop sidebar */}
      <aside className="adm-side adm-glass">{Sidebar}</aside>

      {/* mobile top bar */}
      <div className="adm-topbar">
        <button type="button" className="adm-icon" onClick={() => setOpen(true)} aria-label="Open menu">
          <Menu className="h-5 w-5" />
        </button>
        <p className="font-editorial min-w-0 flex-1 truncate text-[26px] leading-none">{current?.label ?? 'Admin'}</p>
        <Link href="/" className="adm-icon" aria-label="View storefront">
          <ExternalLink className="h-[18px] w-[18px]" />
        </Link>
      </div>

      {/* mobile drawer */}
      {open && (
        <>
          <div className="adm-drawer-bg" onClick={() => setOpen(false)} />
          <div className="adm-drawer" role="dialog" aria-modal="true" aria-label="Menu">
            <button type="button" className="adm-icon absolute right-3 top-3" onClick={() => setOpen(false)} aria-label="Close menu">
              <X className="h-5 w-5" />
            </button>
            {Sidebar}
          </div>
        </>
      )}

      <main className="adm-main">{children}</main>

      {/* mobile bottom tabs */}
      <nav className="adm-bottomnav" aria-label="Quick navigation">
        {tabs.map(i => (
          <Link key={i.href} href={i.href} className="adm-tab relative" aria-current={isActive(i) ? 'page' : undefined}>
            <i.icon className="h-5 w-5" strokeWidth={1.8} />
            {i.label}
            {i.badge ? (
              <span className="adm-count absolute right-[18%] top-1">{i.badge}</span>
            ) : null}
          </Link>
        ))}
        <button type="button" className="adm-tab" onClick={() => setOpen(true)}>
          <MoreHorizontal className="h-5 w-5" strokeWidth={1.8} />
          More
        </button>
      </nav>
    </>
  );
}
