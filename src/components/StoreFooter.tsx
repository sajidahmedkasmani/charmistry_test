import Link from 'next/link';
import { Mail, Phone, MessageCircle, ArrowUp } from 'lucide-react';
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
  } catch { /* footer must never break a page */ }

  const social = [
    { href: SITE.instagram, label: 'Instagram', icon: <InstagramIcon /> },
    { href: SITE.facebook, label: 'Facebook', icon: <FacebookIcon /> },
    { href: SITE.whatsapp, label: 'WhatsApp', icon: <MessageCircle className="h-5 w-5" /> },
  ].filter(s => s.href);

  const link = 'link-draw text-sm text-white/65 transition-colors hover:text-white';


  return (
    <footer className="on-dark relative overflow-hidden bg-ink text-white">
      <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-wine/30 blur-3xl" />
      <div className="mx-auto max-w-7xl px-4 pt-16 sm:px-6">
        {/* main grid */}
        <div className="grid gap-12 pb-14 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <p className="font-serif text-4xl font-semibold leading-tight">
              {SITE.name.split(' ')[0]}
            </p>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/60">
              {SITE.tagline} Tarnish-resistant plating, gentle on skin, and a charm bar where you design your own bracelet.
            </p>
            {social.length > 0 && (
              <div className="mt-7 flex gap-3">
                {social.map(s => (
                  <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}
                    className="grid h-11 w-11 place-items-center rounded-full border border-white/20 text-white/75 transition-all hover:-translate-y-1 hover:border-gilt hover:text-gilt">
                    {s.icon}
                  </a>
                ))}
              </div>
            )}
          </div>

          <nav aria-label="Shop">
            <h3 className="mb-5 text-[11px] font-bold uppercase tracking-[0.3em] text-gilt">Shop</h3>
            <ul className="space-y-3">
              <li><Link href="/products" className={link}>All jewelry</Link></li>
              <li><Link href="/#new" className={link}>New arrivals</Link></li>
              <li><Link href="/customize" className={link}>Customize yourself</Link></li>
              {/* {categories.map(c => (
                <li key={c.id}><Link href={`/products?category=${c.slug}`} className={link}>{c.name}</Link></li>
              ))} */}
            </ul>
          </nav>

          <nav aria-label="Help">
            <h3 className="mb-5 text-[11px] font-bold uppercase tracking-[0.3em] text-gilt">Help</h3>
            <ul className="space-y-3">
              <li><Link href="/#faq" className={link}>FAQs</Link></li>
              <li><Link href="/track-order" className={link}>Track your order</Link></li>
              <li><Link href="/shipping-policy" className={link}>Shipping Policy</Link></li>
            </ul>
          </nav>

          <div>
            <h3 className="mb-5 text-[11px] font-bold uppercase tracking-[0.3em] text-gilt">Get in touch</h3>
            <ul className="space-y-3.5 text-sm text-white/65">
              <li>Karachi, Pakistan</li>
              <li>24/7 Support.</li>
              {SITE.email && (
                <li className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 shrink-0 text-gilt" />
                  <a href={`mailto:${SITE.email}`} className="transition-colors hover:text-white">{SITE.email}</a>
                </li>
              )}
              {SITE.phone && (
                <li className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 shrink-0 text-gilt" />
                  <a href={`tel:${SITE.phone.replace(/\s/g, '')}`} className="transition-colors hover:text-white">{SITE.phone}</a>
                </li>
              )}
            </ul>
            <a href="#top" className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-xs font-bold uppercase tracking-widest text-white/80 transition-colors hover:border-gilt hover:text-gilt">
              Back to top <ArrowUp className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* giant wordmark */}
        {/* <div aria-hidden="true" className="select-none overflow-hidden border-t border-white/10 pt-4 text-center">
          <p className="whitespace-nowrap font-serif text-[13.5vw] font-semibold leading-none tracking-tight text-white/[0.07] lg:text-[10rem]">
            {SITE.name}
          </p>
        </div> */}

        {/* bottom bar */}
        <div className="flex flex-col items-center justify-between gap-2 border-t border-white/10 py-6 text-xs text-white/45 sm:flex-row">
          <span>
            &copy; {new Date().getFullYear()} {SITE.name}. All rights reserved.
            <a href="https://sajidahmedkasmani.vercel.app/" target="_blank">
              Developed by Sajid Ahmed Kasmani.
            </a>
          </span>
          <Link href="/admin" className="transition-colors hover:text-white/80">Admin</Link>
        </div>
      </div>
    </footer>
  );
}