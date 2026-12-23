import Link from 'next/link';
import Image from 'next/image';
import { Mail, Phone, MessageCircle, ArrowUp } from 'lucide-react';
import { getFooterData } from '@/lib/footer-data';

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
      <path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.3H8v3h2.5V21h3z" />
    </svg>
  );
}

export default async function StoreFooter() {
  const cfg = await getFooterData();

  const social = [
    { href: cfg.instagram, label: 'Instagram', icon: <InstagramIcon /> },
    { href: cfg.facebook, label: 'Facebook', icon: <FacebookIcon /> },
    { href: cfg.whatsapp, label: 'WhatsApp', icon: <MessageCircle className="h-4 w-4" /> },
  ].filter(s => s.href);

  const linkClass = 'link-draw text-sm text-[#faf6f0]/70 transition-colors hover:text-[#efd0a1]';

  return (
    <footer className="on-dark relative overflow-hidden border-t border-[#c59f67]/20 bg-[#103942] text-[#faf6f0]">
      <div className="mx-auto max-w-7xl px-4 pt-16 sm:px-6">
        <div className="grid gap-12 pb-14 md:grid-cols-2 lg:grid-cols-[1.45fr_1fr_1fr_1.25fr]">
          <div>
            <Image
              src="/charmistry-logo.png"
              alt={cfg.brandName}
              width={750}
              height={750}
              className="h-14 w-36 object-cover object-[center_45%]"
            />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#faf6f0]/65">
              {cfg.tagline ? `${cfg.tagline} ` : ''}
              {cfg.description}
            </p>
            {social.length > 0 && (
              <div className="mt-7 flex gap-2.5">
                {social.map(s => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="grid h-10 w-10 place-items-center rounded-full border border-[#efd0a1]/25 text-[#faf6f0]/80 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#efd0a1] hover:bg-[#164853] hover:text-[#efd0a1]"
                  >
                    {s.icon}
                  </a>
                ))}
              </div>
            )}
          </div>

          <nav aria-label="Shop">
            <h3 className="mb-5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#efd0a1]/85">Shop</h3>
            <ul className="space-y-3">
              {cfg.shopLinks.map(item => (
                <li key={`${item.href}-${item.label}`}>
                  <Link href={item.href} className={linkClass}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Help">
            <h3 className="mb-5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#efd0a1]/85">Help</h3>
            <ul className="space-y-3">
              {cfg.helpLinks.map(item => (
                <li key={`${item.href}-${item.label}`}>
                  <Link href={item.href} className={linkClass}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="mb-5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#efd0a1]/85">Get in touch</h3>
            <ul className="space-y-3 text-sm text-[#faf6f0]/70">
              {cfg.location && <li>{cfg.location}</li>}
              {cfg.supportHours && <li>{cfg.supportHours}</li>}
              {cfg.email && (
                <li className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 shrink-0 text-[#c59f67]" />
                  <a href={`mailto:${cfg.email}`} className="transition-colors hover:text-[#efd0a1]">
                    {cfg.email}
                  </a>
                </li>
              )}
              {cfg.phone && (
                <li className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 shrink-0 text-[#c59f67]" />
                  <a href={`tel:${cfg.phone.replace(/\s/g, '')}`} className="transition-colors hover:text-[#efd0a1]">
                    {cfg.phone}
                  </a>
                </li>
              )}
            </ul>
            <a
              href="#top"
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#efd0a1]/25 px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#faf6f0]/85 transition-colors hover:border-[#efd0a1] hover:text-[#efd0a1]"
            >
              Back to top <ArrowUp className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-2 border-t border-[#efd0a1]/15 py-6 text-xs text-[#faf6f0]/50 sm:flex-row">
          <span>
            &copy; {new Date().getFullYear()} {cfg.brandName}. All rights reserved.{' '}
            <a
              href="https://sajidahmedkasmani.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#efd0a1]"
            >
              Developed by Sajid Ahmed Kasmani.
            </a>
          </span>
          <Link href="/admin" className="transition-colors hover:text-[#efd0a1]">
            Admin
          </Link>
        </div>
      </div>
    </footer>
  );
}
