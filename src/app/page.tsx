import Link from 'next/link';
import { Check, Headphones, Truck, Banknote, ShieldCheck, Plus, Star } from 'lucide-react';
import { getCategories, getChains, getCharms, getLatestProducts, getProducts, getHeroVideos, getSiteSettings } from '@/lib/data';
import { formatPKR } from '@/lib/bracelet-config';
import { BraceletPreview } from '@/components/CharmBar/BraceletPreview';
import { CategoryArt } from '@/components/ProductVisual';
import HeroSection from '@/components/home/HeroSection';
import ProductSlider from '@/components/home/ProductSlider';
import NewsletterForm from '@/components/home/NewsletterForm';
import { TRUST_POINTS, TESTIMONIALS, FAQS } from '@/lib/home-content';

export const dynamic = 'force-dynamic';

const TRUST_ICONS = { support: Headphones, delivery: Truck, cod: Banknote, quality: ShieldCheck };
const ARCH_TINTS = ['bg-blush', 'bg-sand', 'bg-[#e8e6ee]', 'bg-[#f1e7cf]'];

function SectionHeading({ title, text, href, linkLabel }: { title: string; text?: string; href?: string; linkLabel?: string }) {
  return (
    <div className="mb-10 flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
      <div className="max-w-xl">
        <h2 className="font-serif text-4xl sm:text-5xl font-semibold leading-tight text-ink">{title}</h2>
        {text && <p className="mt-3 text-base leading-relaxed text-ink/65">{text}</p>}
      </div>
      {href && (
        <Link href={href} className="text-sm font-bold text-wine underline decoration-wine/30 underline-offset-4 hover:decoration-wine">
          {linkLabel}
        </Link>
      )}
    </div>
  );
}

export default async function HomePage() {
  const [videos, categories, allProducts, latest, chains, charms, settings] = await Promise.all([
    getHeroVideos(),
    getCategories(),
    getProducts(),
    getLatestProducts(10),
    getChains(),
    getCharms(),
    getSiteSettings(),
  ]);

  const counts = new Map<number, number>();
  for (const p of allProducts) if (p.category_id) counts.set(p.category_id, (counts.get(p.category_id) ?? 0) + 1);

  const previewChain = chains.find(c => c.design_style === 'paperclip') ?? chains[0];
  const fromPrice = chains.length ? Math.min(...chains.map(c => Number(c.base_price) + Number(c.extra_price))) : null;
  const customizeImage = settings.customize_image;

  return (
    <div className="overflow-x-hidden">
      {/* 1. Hero */}
      <HeroSection videos={videos.map(v => v.url)} />

      {/* 2. Categories */}
      {categories.length > 0 && (
        <section className="bg-pearl py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <SectionHeading title="Shop by category" href="/products" linkLabel="View all jewelry" />
            <ul className="flex flex-wrap justify-center gap-x-5 gap-y-10">
              {categories.map((cat, i) => {
                const n = counts.get(cat.id) ?? 0;
                return (
                  <li key={cat.id} className="w-[calc(50%-10px)] sm:w-[calc(33.333%-14px)] lg:w-[calc(16.666%-17px)]">
                    <Link href={`/products?category=${cat.slug}`} className="group block text-center">
                      <div
                        className={`grid aspect-[3/4] place-items-center overflow-hidden rounded-t-full rounded-b-2xl transition-colors duration-300 group-hover:bg-sand ${ARCH_TINTS[i % ARCH_TINTS.length]}`}
                      >
                        <div className="scale-110 transition-transform duration-500 group-hover:-translate-y-1.5">
                          <CategoryArt slug={cat.slug} />
                        </div>
                      </div>
                      <h3 className="mt-4 font-serif text-xl font-semibold text-ink transition group-hover:text-wine">{cat.name}</h3>
                      <p className="text-xs text-ink/55">
                        {n} piece{n === 1 ? '' : 's'}
                      </p>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      )}

      {/* 3. Latest products slider */}
      {latest.length > 0 && (
        <section id="new" className="scroll-mt-28 bg-white py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <SectionHeading
              title="New arrivals"
              text="The latest pieces to join the collection."
              href="/products"
              linkLabel="Shop everything"
            />
            <ProductSlider products={latest} />
          </div>
        </section>
      )}

      {/* 4. Customize */}
      <section className="bg-blush py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.05] text-ink">
              Design a bracelet that is only yours.
            </h2>
            <p className="mt-6 max-w-lg text-base sm:text-lg leading-relaxed text-ink/70">
              Pick a chain finish, choose size S, M or L, then place up to 9 charms exactly where you want them. We assemble it
              by hand to match your design and send it in a velvet gift box.
            </p>
            <ul className="mt-6 space-y-2.5 text-sm text-ink/80">
              {[
                chains.length ? `${chains.length} chain styles and finishes` : null,
                charms.length ? `${charms.length} charms to choose from` : null,
                fromPrice ? `Starting from ${formatPKR(fromPrice)}` : null,
                'Free velvet gift box with every custom bracelet',
              ]
                .filter((t): t is string => !!t)
                .map(t => (
                  <li key={t} className="flex items-center gap-2.5">
                    <Check className="h-4 w-4 shrink-0 text-wine" /> {t}
                  </li>
                ))}
            </ul>
            <Link
              href="/charm-bar"
              className="mt-9 inline-flex rounded-full bg-wine px-8 py-4 text-sm font-bold text-white transition hover:bg-wine-deep"
            >
              Customize your bracelet
            </Link>
          </div>

          <div>
            {customizeImage ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={customizeImage}
                alt="A custom charm bracelet made in our studio"
                className="aspect-[4/5] w-full rounded-[28px] object-cover"
              />
            ) : (
              <div className="rounded-[28px] bg-white p-6 sm:p-8">
                <BraceletPreview
                  colorHex={previewChain?.color_hex || '#d4af37'}
                  designStyle={previewChain?.design_style || 'paperclip'}
                  size="M"
                  charmKeys={['cherry', 'bow', 'pearl', 'heart', 'star']}
                />
                {chains.length > 0 && (
                  <div className="mt-5 flex items-center gap-2.5">
                    {chains.slice(0, 6).map(ch => (
                      <Link
                        key={ch.id}
                        href={`/charm-bar?chain=${ch.id}`}
                        title={`${ch.name}, ${ch.color_name}`}
                        aria-label={`Start with ${ch.name}, ${ch.color_name}`}
                        className="h-7 w-7 rounded-full border-2 border-white ring-1 ring-ink/20 transition hover:scale-110"
                        style={{ backgroundColor: ch.color_hex }}
                      />
                    ))}
                    <span className="ml-1 text-xs text-ink/55">Tap a finish to start</span>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 5. Trust points */}
      <section className="border-b border-sand bg-pearl">
        <ul className="mx-auto grid max-w-7xl gap-y-8 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:py-16">
          {TRUST_POINTS.map((t, i) => {
            const Icon = TRUST_ICONS[t.icon];
            return (
              <li key={t.title} className={`flex gap-4 lg:px-8 ${i > 0 ? 'lg:border-l lg:border-sand' : 'lg:pl-0'}`}>
                <Icon className="mt-0.5 h-7 w-7 shrink-0 text-wine" strokeWidth={1.5} />
                <div>
                  <h3 className="font-serif text-xl font-semibold text-ink">{t.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-ink/65">{t.text}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      {/* 6. Testimonials */}
      <section className="bg-sand py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading title="What customers say" />
          <ul className="grid gap-12 md:grid-cols-3 md:gap-0">
            {TESTIMONIALS.map((t, i) => (
              <li key={t.name} className={`md:px-8 ${i === 0 ? 'md:pl-0' : 'md:border-l md:border-ink/15'} ${i === TESTIMONIALS.length - 1 ? 'md:pr-0' : ''}`}>
                <div className="flex gap-0.5 text-[#c8962e]" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, k) => (
                    <Star key={k} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <blockquote className="mt-4 font-serif text-2xl leading-snug text-ink">{t.quote}</blockquote>
                <p className="mt-5 text-sm font-bold text-ink">
                  {t.name}, {t.city}
                </p>
                <p className="text-xs text-ink/55">{t.item}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 7. FAQs */}
      <section id="faq" className="scroll-mt-28 bg-pearl py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
          <div>
            <h2 className="font-serif text-4xl sm:text-5xl font-semibold leading-tight text-ink">Questions, answered.</h2>
            <p className="mt-4 max-w-sm text-base leading-relaxed text-ink/65">
              Sizing, delivery, plating. Still unsure? Message us any time, we reply 24/7.
            </p>
          </div>
          <div className="divide-y divide-ink/15 border-y border-ink/15">
            {FAQS.map(f => (
              <details key={f.q} className="group py-5">
                <summary className="flex cursor-pointer items-center justify-between gap-6 text-left">
                  <span className="font-serif text-xl font-semibold text-ink">{f.q}</span>
                  <Plus className="h-5 w-5 shrink-0 text-wine transition-transform duration-300 group-open:rotate-45" />
                </summary>
                <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink/70">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Newsletter */}
      <section className="on-dark bg-wine">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-4 py-14 sm:px-6 md:flex-row md:items-center">
          <div className="max-w-md text-white">
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold leading-tight">Be first to see new pieces.</h2>
            <p className="mt-2 text-sm text-white/75">New charms and jewelry drops, straight to your inbox.</p>
          </div>
          <NewsletterForm />
        </div>
      </section>
    </div>
  );
}
