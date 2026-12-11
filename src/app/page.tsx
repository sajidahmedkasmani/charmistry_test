import Link from 'next/link';
import { Check, Headphones, Truck, Banknote, ShieldCheck, Plus, Star, ArrowRight, ArrowUpRight } from 'lucide-react';
import { getCategories, getChains, getCharms, getLatestProducts, getProducts, getHeroVideos, getSiteSettings, getTestimonials, getFaqs } from '@/lib/data';
import { formatPKR } from '@/lib/bracelet-config';
import { BraceletPreview } from '@/components/CharmBar/BraceletPreview';
import { CategoryArt } from '@/components/ProductVisual';
import HeroSection from '@/components/home/HeroSection';
import ProductSlider from '@/components/home/ProductSlider';
import NewsletterForm from '@/components/home/NewsletterForm';
import Ticker from '@/components/home/Ticker';
import Reveal from '@/components/Reveal';
import CategorySlider from '@/components/home/CategorySlider';
import CustomizeInfo from '@/components/CustomizeInfo';
// import { Reveal, SplitText } from '@/components/Reveal';
import { TRUST_POINTS } from '@/lib/home-content';

export const dynamic = 'force-dynamic';

const TRUST_ICONS = { support: Headphones, delivery: Truck, cod: Banknote, quality: ShieldCheck };
const ARCH_TINTS = ['bg-blush', 'bg-sand', 'bg-[#e9e4dd]', 'bg-[#efe3cb]', 'bg-[#eadfd8]', 'bg-[#e5e0d2]'];

const TICKER_ITEMS = [
  'Handmade to order', '18K gold plated', 'Tarnish resistant', 'Cash on delivery',
  'Free velvet gift box', 'Ships in 24 hours', 'Charm bar — build your own',
];




function SectionHeading({ index, title, text, href, linkLabel }: { index: string; title: string; text?: string; href?: string; linkLabel?: string }) {
  return (
    <Reveal className="mb-12 flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
      <div className="max-w-xl">
        <p className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.35em] text-wine">
          <span className="h-px w-8 bg-wine" /> {index}
        </p>
        <h2 className="mt-4 font-serif text-4xl font-medium leading-[1.05] tracking-tight text-ink sm:text-5xl">{title}</h2>
        {text && <p className="mt-4 text-base leading-relaxed text-ink/60">{text}</p>}
      </div>
      {href && (
        <Link href={href} className="group inline-flex items-center gap-2 text-sm font-bold text-wine">
          <span className="link-draw">{linkLabel}</span>
          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </Link>
      )}
    </Reveal>
  );
}

export default async function HomePage() {
  const [videos, categories, allProducts, latest, chains, charms, settings, testimonials, faqs] = await Promise.all([
    getHeroVideos(), getCategories(), getProducts(), getLatestProducts(10), getChains(), getCharms(), getSiteSettings(), getTestimonials(), getFaqs(),
  ]);

  const counts = new Map<number, number>();
  for (const p of allProducts) if (p.category_id) counts.set(p.category_id, (counts.get(p.category_id) ?? 0) + 1);

  const previewChain = chains.find(c => c.design_style === 'paperclip') ?? chains[0];
  const fromPrice = chains.length ? Math.min(...chains.map(c => Number(c.base_price) + Number(c.extra_price))) : null;
  const customizeImage = settings.customize_image;

  return (
    <div id="top" className="overflow-x-hidden">
      <HeroSection videos={videos.map(v => v.url)} />
      {/* <Ticker items={TICKER_ITEMS} /> */}

      {/* Categories */}
      {/* {categories.length > 0 && (
        <section className="bg-pearl py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <SectionHeading index="01 — Categories" title="Shop by category" href="/products" linkLabel="View all jewelry" />
            <ul className="flex flex-wrap justify-center gap-x-5 gap-y-12">
              {categories.map((cat, i) => {
                const n = counts.get(cat.id) ?? 0;
                return (
                  <Reveal key={cat.id} delay={Math.min(i * 0.07, 0.35)} className="w-[calc(50%-10px)] sm:w-[calc(33.333%-14px)] lg:w-[calc(16.666%-17px)]">
                    <Link href={`/products?category=${cat.slug}`} className="group block text-center">
                      <div className={`card-img-zoom relative grid aspect-[3/4] place-items-center overflow-hidden rounded-t-full rounded-b-3xl transition-shadow duration-500 group-hover:shadow-[0_30px_60px_-25px_rgba(32,20,16,0.35)] ${ARCH_TINTS[i % ARCH_TINTS.length]}`}>
                        <span className="absolute left-1/2 top-5 -translate-x-1/2 font-serif text-sm italic text-ink/35">
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        <div className="scale-110 transition-transform duration-700 group-hover:-translate-y-2">
                          <CategoryArt slug={cat.slug} />
                        </div>
                      </div>
                      <h3 className="mt-5 font-serif text-xl font-semibold text-ink transition-colors group-hover:text-wine">{cat.name}</h3>
                      <p className="text-xs text-ink/50">{n} piece{n === 1 ? '' : 's'}</p>
                    </Link>
                  </Reveal>
                );
              })}
            </ul>
          </div>
        </section>
      )} */}

      {/* Categories */}
      {categories.length > 0 && (
        <section className="bg-pearl py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <SectionHeading index="01 — Categories" title="Shop by category" href="/products" linkLabel="View all jewelry" />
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



      {/* New arrivals */}
      {latest.length > 0 && (
        <section id="new" className="scroll-mt-28 bg-white py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <SectionHeading index="02 — Just landed" title="New arrivals" text="The latest pieces to join the collection." href="/products" linkLabel="Shop everything" />
            <Reveal><ProductSlider products={latest} /></Reveal>
          </div>
        </section>
      )}

      {/* Customize */}
      {/* <section className="on-dark relative overflow-hidden bg-ink py-20 text-pearl sm:py-28">
        <div aria-hidden="true" className="absolute -left-40 top-0 h-[30rem] w-[30rem] rounded-full bg-wine/25 blur-3xl" />
        <div aria-hidden="true" className="absolute -bottom-40 -right-20 h-[26rem] w-[26rem] rounded-full bg-gilt/15 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:gap-24">
          <Reveal>
            <p className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.35em] text-gilt">
              <span className="h-px w-8 bg-gilt" /> 03 — The charm bar
            </p>
            <h2 className="mt-5 font-serif text-4xl font-medium leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
              Design a bracelet that is <em className="italic text-gilt">only</em> yours.
            </h2>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-pearl/65 sm:text-lg">
              Pick a chain finish, choose size S, M or L, then place up to 9 charms exactly where you want them. We assemble it by hand and send it in a velvet gift box.
            </p>
            <ul className="mt-7 space-y-3 text-sm text-pearl/80">
              {[
                chains.length ? `${chains.length} chain styles and finishes` : null,
                charms.length ? `${charms.length} charms to choose from` : null,
                fromPrice ? `Starting from ${formatPKR(fromPrice)}` : null,
                'Free velvet gift box with every custom bracelet',
              ].filter((t): t is string => !!t).map(t => (
                <li key={t} className="flex items-center gap-3">
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-gilt/20">
                    <Check className="h-3.5 w-3.5 text-gilt" />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
            <Link href="/charm-bar" className="btn-gold group mt-10 inline-flex items-center gap-3 rounded-full bg-gilt px-9 py-4 text-sm font-bold text-ink transition-colors hover:bg-gilt-light">
              Customize your bracelet
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1.5" />
            </Link>
          </Reveal>

          <Reveal delay={0.15}>
            {customizeImage ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={customizeImage} alt="A custom charm bracelet made in our studio" className="hero-zoom aspect-[4/5] w-full rounded-t-[999px] rounded-b-[32px] object-cover shadow-2xl" />
            ) : (
              <div className="float-soft rounded-t-[999px] rounded-b-[32px] border border-white/10 bg-white/5 p-6 backdrop-blur sm:p-10">
                <BraceletPreview colorHex={previewChain?.color_hex || '#c9a24b'} designStyle={previewChain?.design_style || 'paperclip'} imageUrl={previewChain?.image_url} size="M" charmKeys={['cherry', 'bow', 'pearl', 'heart', 'star']} />
                {chains.length > 0 && (
                  <div className="mt-6 flex items-center gap-3">
                    {chains.slice(0, 6).map(ch => (
                      <Link key={ch.id} href={`/charm-bar?chain=${ch.id}`} title={`${ch.name}, ${ch.color_name}`} aria-label={`Start with ${ch.name}, ${ch.color_name}`}
                        className="h-8 w-8 rounded-full border-2 border-ink ring-1 ring-white/30 transition-transform hover:scale-125" style={{ backgroundColor: ch.color_hex }} />
                    ))}
                    <span className="ml-1 text-xs text-pearl/50">Tap a finish to start</span>
                  </div>
                )}
              </div>
            )}
          </Reveal>
        </div>
      </section> */}

      {/* 4. Customize */}
      {/* <section className="on-dark relative overflow-hidden bg-[linear-gradient(160deg,#4a0f1d_0%,#2a0a14_55%,#12060b_100%)] py-24 text-white sm:py-32">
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
                  imageUrl={previewChain?.image_url}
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
      </section> */}

      <CustomizeInfo />

      {/* Trust */}
      <section className="border-b border-sand bg-pearl">
        <ul className="mx-auto grid max-w-7xl gap-y-10 px-4 py-16 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
          {TRUST_POINTS.map((t, i) => {
            const Icon = TRUST_ICONS[t.icon];
            return (
              <Reveal key={t.title} delay={i * 0.08} className={`flex gap-4 lg:px-8 ${i > 0 ? 'lg:border-l lg:border-sand' : 'lg:pl-0'}`}>
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-wine/10">
                  <Icon className="h-5.5 w-5.5 text-wine" strokeWidth={1.6} />
                </span>
                <div>
                  <h3 className="font-serif text-xl font-semibold text-ink">{t.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-ink/60">{t.text}</p>
                </div>
              </Reveal>
            );
          })}
        </ul>
      </section>

      {/* Testimonials */}
      {testimonials.length > 0 && <section className="bg-[#f3e8dc] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading index="04 — Reviews" title="Loved, worn, and shared." text="A few kind words from the people who wear Charmistry every day." />
          <ul className="grid gap-5 md:grid-cols-3">
            {testimonials.map((t, i) => (
              <Reveal key={t.id ?? `${t.name}-${i}`} delay={i * 0.1} className="flex h-full flex-col rounded-[28px] border border-[#c7a47c]/35 bg-[#fbf8f3] p-7 shadow-[0_18px_45px_-34px_rgba(16,57,66,.45)] sm:p-8">
                <div className="flex items-center justify-between gap-4">
                  <span className="font-serif text-sm italic text-[#9b7756]">A customer note</span>
                  <span aria-hidden="true" className="font-serif text-5xl leading-none text-[#c7a47c]/65">&ldquo;</span>
                </div>
                <div className="flex gap-1 text-[#9b7756]" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, k) => <Star key={k} className="h-4 w-4 fill-current" />)}
                </div>
                <blockquote className="mt-5 flex-1 font-serif text-[22px] leading-snug text-ink">{t.quote}</blockquote>
                <div className="mt-7 flex items-center gap-3 border-t border-[#c7a47c]/30 pt-5">
                  <span aria-hidden="true" className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#103942] font-serif text-lg text-[#ffd4a4]">{t.name?.charAt(0)?.toUpperCase() ?? 'C'}</span>
                  <div className="min-w-0"><p className="truncate text-sm font-bold text-ink">{t.name}{t.city ? ` · ${t.city}` : ''}</p><p className="truncate text-xs text-ink/55">{t.item}</p></div>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>}

      {/* FAQs */}
      {faqs.length > 0 && <section id="faq" className="scroll-mt-28 bg-pearl py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_1.6fr] lg:gap-24">
          <Reveal>
            <p className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.35em] text-wine">
              <span className="h-px w-8 bg-wine" /> 05 — Help
            </p>
            <h2 className="mt-4 font-serif text-4xl font-medium leading-tight tracking-tight text-ink sm:text-5xl">Questions, <em className="italic text-wine">answered.</em></h2>
            <p className="mt-4 max-w-sm text-base leading-relaxed text-ink/60">Sizing, delivery, plating. Still unsure? Message us any time, we reply 24/7.</p>
          </Reveal>
          <Reveal delay={0.1} className="divide-y divide-ink/10 border-y border-ink/10">
            {faqs.map((f, i) => (
              <details key={f.id ?? f.q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-left">
                  <span className="flex items-baseline gap-4">
                    <span className="font-serif text-sm italic text-wine/60">{String(i + 1).padStart(2, '0')}</span>
                    <span className="font-serif text-xl font-semibold text-ink">{f.q}</span>
                  </span>
                  <Plus className="h-5 w-5 shrink-0 text-wine transition-transform duration-500 group-open:rotate-45" />
                </summary>
                <div className="faq-body"><div><p className="pt-4 pl-9 max-w-2xl text-base leading-relaxed text-ink/65">{f.a}</p></div></div>
              </details>
            ))}
          </Reveal>
        </div>
      </section>}

      {/* Newsletter */}
      <section className="on-dark relative overflow-hidden bg-wine py-20 sm:py-24">
        <div aria-hidden="true" className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-gilt/20 blur-3xl" />
        <div className="relative mx-auto max-w-3xl px-4 text-center sm:px-6">
          <Reveal>
            <p className="text-[11px] font-bold uppercase tracking-[0.35em] text-gilt-light">The insiders list</p>
            <h2 className="mt-4 font-serif text-4xl font-medium leading-tight text-white sm:text-5xl">
              Be first to see <em className="italic text-gilt-light">new</em> pieces.
            </h2>
            <p className="mx-auto mt-4 max-w-md text-sm text-white/70">New charms and jewelry drops, straight to your inbox. No spam, only shine.</p>
            <div className="mt-9 flex justify-center"><NewsletterForm /></div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
