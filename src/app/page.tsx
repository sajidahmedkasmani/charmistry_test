import Link from 'next/link';
import { Check, Headphones, Truck, Banknote, ShieldCheck } from 'lucide-react';
import { getCategories, getChains, getCharms, getLatestProducts, getProducts, getHeroVideos, getSiteSettings } from '@/lib/data';
import { formatPKR } from '@/lib/bracelet-config';
import { BraceletPreview } from '@/components/CharmBar/BraceletPreview';
import HeroSection from '@/components/home/HeroSection';
import Marquee from '@/components/home/Marquee';
import CategoryList from '@/components/home/CategoryList';
import ProductSlider from '@/components/home/ProductSlider';
import TestimonialSlider from '@/components/home/TestimonialSlider';
import FaqList from '@/components/home/FaqList';
import NewsletterForm from '@/components/home/NewsletterForm';
import Magnetic from '@/components/home/Magnetic';
import { Reveal, SplitText } from '@/components/home/Reveal';
import { GoldDefs, GoldHeart, GoldStar, Pearl, Hoop } from '@/components/home/Decor';
import { TRUST_POINTS, TESTIMONIALS, FAQS } from '@/lib/home-content';

export const dynamic = 'force-dynamic';

const TRUST_ICONS = { support: Headphones, delivery: Truck, cod: Banknote, quality: ShieldCheck };
const TICKER = ['Free velvet gift box', 'Cash on delivery', 'Delivery in 2 days', 'Tarnish-resistant 18K plating', 'Design your own bracelet', '24/7 support'];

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

  const customizeFacts = [
    chains.length ? `${chains.length} chain styles and finishes` : null,
    charms.length ? `${charms.length} charms to choose from` : null,
    fromPrice ? `Starting from ${formatPKR(fromPrice)}` : null,
    'Free velvet gift box with every custom bracelet',
  ].filter((t): t is string => !!t);

  return (
    <div className="overflow-x-clip">
      <GoldDefs />

      {/* 1. Hero */}
      <HeroSection videos={videos.map(v => v.url)} />
      <Marquee items={TICKER} />

      {/* 2. Categories */}
      {categories.length > 0 && (
        <section className="bg-cream py-24 sm:py-32">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
              <SplitText text="Shop by category" className="font-editorial text-[clamp(3rem,7vw,6rem)] leading-none text-ink" />
              <Reveal delay={200}>
                <Link href="/products" className="text-sm font-bold text-wine underline decoration-wine/30 underline-offset-4 hover:decoration-wine">
                  View all jewelry
                </Link>
              </Reveal>
            </div>
            <CategoryList items={categories.map(c => ({ id: c.id, name: c.name, slug: c.slug, count: counts.get(c.id) ?? 0 }))} />
          </div>
        </section>
      )}

      {/* 3. Latest products */}
      {latest.length > 0 && (
        <section id="new" className="on-dark relative scroll-mt-24 overflow-hidden bg-night py-24 text-white sm:py-32">
          <div aria-hidden="true" className="aurora absolute -right-[15%] -top-[20%] h-[50vw] w-[50vw] rounded-full bg-[#8c1c3a] opacity-40 blur-[120px]" />
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
            <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
              <div>
                <SplitText text="New arrivals" className="font-editorial text-[clamp(3rem,7vw,6rem)] leading-none" />
                <Reveal delay={150}>
                  <p className="mt-4 max-w-md text-white/65">Fresh from the studio. Drag, swipe or use the arrows.</p>
                </Reveal>
              </div>
              <Reveal delay={200}>
                <Link href="/products" className="text-sm font-bold text-gilt underline decoration-gilt/40 underline-offset-4 hover:decoration-gilt">
                  Shop everything
                </Link>
              </Reveal>
            </div>
            <Reveal delay={100}>
              <ProductSlider products={latest} />
            </Reveal>
          </div>
        </section>
      )}

      {/* 4. Customize */}
      <section className="on-dark relative overflow-hidden bg-[linear-gradient(160deg,#4a0f1d_0%,#2a0a14_55%,#12060b_100%)] py-24 text-white sm:py-32">
        <p aria-hidden="true" className="text-outline pointer-events-none absolute -top-4 left-0 opacity-60 w-full select-none whitespace-nowrap text-center font-editorial text-[22vw] leading-none">
          Charm bar
        </p>
        <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-4 sm:px-6 lg:grid-cols-2 lg:gap-20">
          <div>
            <SplitText
              text="Design a bracelet that is only yours."
              className="font-editorial text-[clamp(3rem,6.4vw,5.6rem)] leading-[0.98]"
            />
            <Reveal delay={200}>
              <p className="mt-7 max-w-lg text-base leading-relaxed text-white/75 sm:text-lg">
                Pick a chain finish, choose size S, M or L, then place up to 9 charms exactly where you want them. We assemble it by hand to
                match your design and send it in a velvet gift box.
              </p>
            </Reveal>
            <Reveal delay={300}>
              <ul className="mt-7 space-y-3 text-sm text-white/85">
                {customizeFacts.map(t => (
                  <li key={t} className="flex items-center gap-3">
                    <span className="grid h-5 w-5 place-items-center rounded-full bg-gilt text-ink">
                      <Check className="h-3 w-3" strokeWidth={3} />
                    </span>
                    {t}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={400} className="mt-10">
              <Magnetic>
                <Link href="/charm-bar" className="inline-flex rounded-full bg-gilt px-9 py-4 text-sm font-bold text-ink transition hover:bg-white">
                  Customize your bracelet
                </Link>
              </Magnetic>
            </Reveal>
          </div>

          <Reveal delay={200} className="relative">
            <div aria-hidden="true" className="pointer-events-none absolute -left-6 -top-10 z-10 w-16 sm:-left-12 sm:w-24">
              <div className="floaty drop-shadow-[0_20px_26px_rgba(0,0,0,0.5)]" style={{ ['--t' as string]: '7s' }}><Pearl /></div>
            </div>
            <div aria-hidden="true" className="pointer-events-none absolute -bottom-12 -left-6 z-10 w-16 sm:-bottom-14 sm:-left-12 sm:w-24">
              <div className="floaty drop-shadow-[0_20px_26px_rgba(0,0,0,0.5)]" style={{ ['--t' as string]: '9s', ['--r' as string]: '-10deg', ['--dl' as string]: '-3s' }}><GoldHeart /></div>
            </div>
            <div aria-hidden="true" className="pointer-events-none absolute -right-3 top-6 z-10 w-14 sm:-right-8 sm:w-20">
              <div className="floaty drop-shadow-[0_20px_26px_rgba(0,0,0,0.5)]" style={{ ['--t' as string]: '8s', ['--r' as string]: '12deg', ['--dl' as string]: '-5s' }}><GoldStar /></div>
            </div>
            <div aria-hidden="true" className="pointer-events-none absolute -bottom-10 right-6 z-10 w-16 sm:w-20">
              <div className="floaty" style={{ ['--t' as string]: '11s', ['--dl' as string]: '-2s' }}><Hoop /></div>
            </div>

            {customizeImage ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={customizeImage}
                alt="A custom charm bracelet made in our studio"
                className="aspect-[4/5] w-full rotate-[2deg] rounded-[32px] object-cover shadow-[0_40px_80px_-20px_rgba(0,0,0,0.6)] transition duration-700 hover:rotate-0"
              />
            ) : (
              <div className="-rotate-2 rounded-[32px] bg-cream p-5 text-ink shadow-[0_40px_80px_-20px_rgba(0,0,0,0.6)] transition duration-700 hover:rotate-0 sm:p-7">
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
                        className="h-8 w-8 rounded-full border-2 border-white ring-1 ring-ink/20 transition hover:scale-125"
                        style={{ backgroundColor: ch.color_hex }}
                      />
                    ))}
                    <span className="ml-1 text-xs text-ink/55">Tap a finish to start</span>
                  </div>
                )}
              </div>
            )}
          </Reveal>
        </div>
      </section>

      {/* 5. Trust points */}
      <section className="bg-cream py-20 sm:py-24">
        <ul className="mx-auto grid max-w-7xl gap-10 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:gap-0">
          {TRUST_POINTS.map((t, i) => {
            const Icon = TRUST_ICONS[t.icon];
            return (
              <Reveal as="li" key={t.title} delay={i * 110} className={`group lg:px-8 ${i > 0 ? 'lg:border-l lg:border-ink/15' : 'lg:pl-0'}`}>
                <span className="grid h-16 w-16 place-items-center rounded-full border border-brass/40 text-brass transition duration-500 group-hover:-translate-y-1 group-hover:border-wine group-hover:bg-wine group-hover:text-white">
                  <Icon className="h-7 w-7" strokeWidth={1.5} />
                </span>
                <h3 className="mt-5 font-editorial text-3xl text-ink">{t.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/65">{t.text}</p>
              </Reveal>
            );
          })}
        </ul>
      </section>

      {/* 6. Testimonials */}
      <section className="on-dark relative overflow-hidden bg-night py-24 text-white sm:py-32">
        <div aria-hidden="true" className="aurora absolute -left-[15%] bottom-[-30%] h-[50vw] w-[50vw] rounded-full bg-[#8c1c3a] opacity-40 blur-[120px]" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
          <TestimonialSlider items={TESTIMONIALS} />
        </div>
      </section>

      {/* 7. FAQs */}
      <section id="faq" className="relative scroll-mt-24 overflow-hidden bg-pearl py-24 sm:py-32">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_1.7fr] lg:gap-20">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <SplitText text="Questions, answered." className="font-editorial text-[clamp(3rem,6vw,5.2rem)] leading-[0.98] text-ink" />
            <Reveal delay={200}>
              <p className="mt-5 max-w-sm leading-relaxed text-ink/65">Sizing, delivery, plating. Still unsure? Message us any time, we reply 24/7.</p>
            </Reveal>
          </div>
          <Reveal delay={150}>
            <FaqList items={FAQS} />
          </Reveal>
        </div>
      </section>

      {/* 8. Newsletter */}
      <section className="bg-[linear-gradient(110deg,#d9a93f,#f3dc9d_50%,#d9a93f)] py-20 text-ink sm:py-28">
        <div className="mx-auto grid max-w-7xl items-end gap-10 px-4 sm:px-6 lg:grid-cols-[1.3fr_1fr]">
          <SplitText text="First look at every new drop." className="font-editorial text-[clamp(3rem,7vw,6.4rem)] leading-[0.95]" />
          <Reveal delay={200}>
            <p className="mb-5 max-w-md text-base text-ink/75">New charms and jewelry, straight to your inbox before anyone else.</p>
            <NewsletterForm />
          </Reveal>
        </div>
      </section>
    </div>
  );
}
