import Link from 'next/link';
import { Headphones, Truck, Banknote, ShieldCheck, Plus, ArrowUpRight } from 'lucide-react';
import { getCategories, getLatestProducts, getProducts, getHeroVideos, getTestimonials, getFaqs } from '@/lib/data';
import HeroSection from '@/components/home/HeroSection';
import ProductSlider from '@/components/home/ProductSlider';
import NewsletterForm from '@/components/home/NewsletterForm';
import Reveal from '@/components/Reveal';
import CategorySlider from '@/components/home/CategorySlider';
import CustomizeInfo from '@/components/CustomizeInfo';
import TestimonialSlider from '@/components/home/TestimonialSlider';
import { TRUST_POINTS } from '@/lib/home-content';
import ScrollProgress from '@/components/motion/ScrollProgress';
import HeroScrollFx from '@/components/motion/HeroScrollFx';
import { Spotlight } from '@/components/motion/Interactive';

export const dynamic = 'force-dynamic';

const TRUST_ICONS = { support: Headphones, delivery: Truck, cod: Banknote, quality: ShieldCheck };

function SectionHeading({
  eyebrow,
  title,
  text,
  href,
  linkLabel,
}: {
  eyebrow: string;
  title: string;
  text?: string;
  href?: string;
  linkLabel?: string;
}) {
  return (
    <Reveal className="mb-12 flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
      <div className="max-w-xl">
        <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.26em] text-[#7f6037]">
          <span className="h-px w-7 bg-[#c59f67]" /> {eyebrow}
        </p>
        <h2 className="mt-3.5 font-serif text-4xl font-medium leading-[1.06] tracking-[-0.015em] text-[#103942] sm:text-5xl">
          {title}
        </h2>
        {text && <p className="mt-3.5 text-base leading-relaxed text-[#103942]/65">{text}</p>}
      </div>
      {href && (
        <Link href={href} className="group inline-flex items-center gap-2 text-sm font-semibold text-[#103942]">
          <span className="link-draw">{linkLabel}</span>
          <ArrowUpRight className="h-4 w-4 text-[#7f6037] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </Link>
      )}
    </Reveal>
  );
}

export default async function HomePage() {
  const [videos, categories, allProducts, latest, testimonials, faqs] = await Promise.all([
    getHeroVideos(),
    getCategories(),
    getProducts(),
    getLatestProducts(10),
    getTestimonials(),
    getFaqs(),
  ]);

  const counts = new Map<number, number>();
  for (const p of allProducts) if (p.category_id) counts.set(p.category_id, (counts.get(p.category_id) ?? 0) + 1);

  return (
    <div id="top" className="overflow-x-clip bg-[#faf6f0]">
      <ScrollProgress />

      {/* Subtle depth parallax on hero; content surfaces glide cleanly over it */}
      <HeroScrollFx>
        <HeroSection videos={videos.map(v => v.url)} />
      </HeroScrollFx>

      <div className="relative z-10">
        {/* Categories on warm ivory */}
        {categories.length > 0 && (
          <section className="bg-[#faf6f0] py-20 sm:py-28">
            <div className="mx-auto max-w-7xl px-4 sm:px-6">
              <SectionHeading
                eyebrow="Curated Collections"
                title="Shop by category"
                href="/shop"
                linkLabel="View all jewelry"
              />
              <Reveal>
                <CategorySlider
                  categories={categories.map(cat => ({
                    ...cat,
                    count: counts.get(cat.id) ?? 0,
                  }))}
                />
              </Reveal>
            </div>
          </section>
        )}

        {/* New arrivals on soft cream */}
        {latest.length > 0 && (
          <section id="new" className="scroll-mt-28 border-y border-[#103942]/10 bg-[#f2ebe0] py-20 sm:py-28">
            <div className="mx-auto max-w-7xl px-4 sm:px-6">
              <SectionHeading
                eyebrow="Just Landed"
                title="New arrivals"
                text="Tarnish-resistant everyday pieces, crafted in small batches."
                href="/shop"
                linkLabel="Shop everything"
              />
              <Reveal>
                <ProductSlider products={latest} />
              </Reveal>
            </div>
          </section>
        )}

        {/* Scroll-driven Charm Studio story on deep logo green */}
        <CustomizeInfo />

        {/* Craft & Promise on warm ivory */}
        <section className="border-b border-[#103942]/10 bg-[#faf6f0] py-16 sm:py-24">
          <ul className="mx-auto grid max-w-7xl gap-4 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
            {TRUST_POINTS.map((t, i) => {
              const Icon = TRUST_ICONS[t.icon];
              return (
                <Reveal key={t.title} delay={i * 0.06}>
                  <Spotlight className="group h-full rounded-3xl border border-[#103942]/10 bg-[#f2ebe0]/75 p-7 transition-all duration-500 hover:-translate-y-1 hover:border-[#c59f67]/50 hover:bg-[#f2ebe0] hover:shadow-[0_24px_48px_-28px_rgba(16,57,66,0.28)]">
                    <span className="grid h-11 w-11 place-items-center rounded-full border border-[#103942]/15 bg-[#faf6f0] text-[#7f6037] transition-all duration-500 group-hover:border-[#103942] group-hover:bg-[#103942] group-hover:text-[#efd0a1]">
                      <Icon className="h-5 w-5" strokeWidth={1.6} />
                    </span>
                    <h3 className="mt-5 font-serif text-xl font-semibold text-[#103942]">{t.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#103942]/65">{t.text}</p>
                  </Spotlight>
                </Reveal>
              );
            })}
          </ul>
        </section>

        {/* Customer notes on warm cream */}
        {testimonials.length > 0 && (
          <section className="border-b border-[#103942]/10 bg-[#f2ebe0] py-20 sm:py-28">
            <div className="mx-auto max-w-7xl px-4 sm:px-6">
              <SectionHeading
                eyebrow="Client Notes"
                title="Loved, worn, and shared."
                text="Real words from people who wear Charmistry every day."
              />
              <TestimonialSlider testimonials={testimonials} />
            </div>
          </section>
        )}

        {/* FAQs on warm ivory */}
        {faqs.length > 0 && (
          <section id="faq" className="scroll-mt-28 bg-[#faf6f0] py-20 sm:py-28">
            <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_1.6fr] lg:gap-24">
              <Reveal>
                <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.26em] text-[#7f6037]">
                  <span className="h-px w-7 bg-[#c59f67]" /> Care &amp; Sizing
                </p>
                <h2 className="mt-3.5 font-serif text-4xl font-medium leading-tight tracking-[-0.015em] text-[#103942] sm:text-5xl">
                  Questions, <em className="italic text-[#7f6037]">answered.</em>
                </h2>
                <p className="mt-4 max-w-sm text-base leading-relaxed text-[#103942]/65">
                  Sizing, delivery, plating care. Still unsure? Message us any time — our team replies 24/7.
                </p>
              </Reveal>
              <Reveal delay={0.08} className="divide-y divide-[#103942]/12 border-y border-[#103942]/12">
                {faqs.map((f, i) => (
                  <details key={f.id ?? f.q} className="group py-5">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-left">
                      <span className="flex items-baseline gap-4">
                        <span className="font-serif text-sm italic text-[#7f6037]">{String(i + 1).padStart(2, '0')}</span>
                        <span className="font-serif text-xl font-semibold text-[#103942]">{f.q}</span>
                      </span>
                      <Plus className="h-5 w-5 shrink-0 text-[#103942]/70 transition-transform duration-500 group-open:rotate-45 group-open:text-[#7f6037]" />
                    </summary>
                    <div className="faq-body">
                      <div>
                        <p className="max-w-2xl pl-9 pt-4 text-base leading-relaxed text-[#103942]/70">{f.a}</p>
                      </div>
                    </div>
                  </details>
                ))}
              </Reveal>
            </div>
          </section>
        )}

        {/* Newsletter on deep green */}
        <section className="on-dark relative overflow-hidden border-t border-[#c59f67]/20 bg-[#0a242a] py-20 sm:py-28">
          <div className="relative mx-auto max-w-10xl px-4 text-center sm:px-6">

            <Reveal className="mx-auto grid max-w-7xl gap-4  sm:grid-cols-2 sm:px-6 lg:grid-cols-2">
              <div>
                
                <h2 className="mt-4 font-serif text-4xl font-medium leading-tight text-[#faf6f0] sm:text-5xl">
                  Be first to see <em className="italic text-[#efd0a1]">new</em> pieces.
                </h2>
                <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-[#faf6f0]/70">
                  New charms and limited jewelry drops, straight to your inbox. No noise, only shine.
                </p>
              </div>

              <div>
                <div className="mt-9 flex justify-center">
                  <NewsletterForm />
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </div>
    </div>
  );
}
