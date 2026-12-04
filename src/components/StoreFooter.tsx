import Link from 'next/link';
import { Mail, Phone, MessageCircle } from 'lucide-react';
import { getCategories } from '@/lib/data';
import { SITE } from '@/lib/site-config';
import type { Category } from '@/lib/types';

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
      <path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.3H8v3h2.5V21h3z" />
    </svg>
  );
}

export default async function StoreFooter() {
  let categories: Category[] = [];
  try {
    categories = await getCategories();
  } catch {
    /* footer must never break a page */
  }

  const social = [
    { href: SITE.instagram, label: 'Instagram', icon: <InstagramIcon /> },
    { href: SITE.facebook, label: 'Facebook', icon: <FacebookIcon /> },
    { href: SITE.whatsapp, label: 'WhatsApp', icon: <MessageCircle className="h-5 w-5" /> },
  ].filter(s => s.href);

  const link = 'text-sm text-white/70 transition hover:text-white';
  const head = 'font-editorial text-2xl text-white mb-4';

  return (
    <footer className="on-dark relative overflow-hidden bg-night text-white">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <p className="font-editorial text-4xl">{SITE.name}</p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-white/65">
            {SITE.tagline} Tarnish-resistant plating, gentle on skin, and a charm bar where you design your own bracelet.
          </p>
          {social.length > 0 && (
            <div className="mt-6 flex gap-3">
              {social.map(s => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="grid h-10 w-10 place-items-center rounded-full border border-white/25 text-white/80 transition hover:border-white hover:text-white"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          )}
        </div>

        <nav aria-label="Shop">
          <h3 className={head}>Shop</h3>
          <ul className="space-y-2.5">
            <li><Link href="/products" className={link}>All jewelry</Link></li>
            <li><Link href="/#new" className={link}>New arrivals</Link></li>
            {categories.map(c => (
              <li key={c.id}>
                <Link href={`/products?category=${c.slug}`} className={link}>{c.name}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Help">
          <h3 className={head}>Customize and help</h3>
          <ul className="space-y-2.5">
            <li><Link href="/charm-bar" className={link}>Design a bracelet</Link></li>
            <li><Link href="/cart" className={link}>Your bag</Link></li>
            <li><Link href="/#faq" className={link}>FAQs</Link></li>
          </ul>
        </nav>

        <div>
          <h3 className={head}>Get in touch</h3>
          <ul className="space-y-3 text-sm text-white/70">
            <li>Support is open 24/7.</li>
            {SITE.email && (
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0" />
                <a href={`mailto:${SITE.email}`} className="transition hover:text-white">{SITE.email}</a>
              </li>
            )}
            {SITE.phone && (
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0" />
                <a href={`tel:${SITE.phone.replace(/\s/g, '')}`} className="transition hover:text-white">{SITE.phone}</a>
              </li>
            )}
            <li>Cash on delivery across Pakistan.</li>
          </ul>
        </div>
      </div>

      <p
        aria-hidden="true"
        className="text-outline pointer-events-none -mb-[0.12em] select-none whitespace-nowrap text-center font-editorial text-[15.5vw] leading-[0.9] transition-colors duration-700 hover:text-white/10"
      >
        Charm &amp; Chain
      </p>

      <div className="relative border-t border-white/10 bg-night">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-6 text-xs text-white/50 sm:flex-row sm:px-6">
          <span>&copy; {new Date().getFullYear()} {SITE.name}. All rights reserved.</span>
          <Link href="/admin" className="transition hover:text-white/80">Admin</Link>
        </div>
      </div>
    </footer>
  );
}
