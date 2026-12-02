import Link from 'next/link';
import {
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Gift,
  Star,
  ChevronDown,
  Headphones,
  Clock3,
  PackageCheck,
} from 'lucide-react';
import { getCategories, getChains, getCharms, getProducts, getLatestProducts, getHeroVideos, getSiteSettings } from '@/lib/data';
import { formatPKR } from '@/lib/bracelet-config';
import { BraceletPreview } from '@/components/CharmBar/BraceletPreview';
import ProductVisual from '@/components/ProductVisual';
import AddToCartButton from '@/components/AddToCartButton';
import HeroVideoPlayer from '@/components/HeroVideoPlayer';
import NewsletterForm from '@/components/NewsletterForm';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const [featured, allProducts, categories, chains, charms, heroVideos, siteSettings] = await Promise.all([
    getLatestProducts(8),
    getProducts(),
    getCategories(),
    getChains(),
    getCharms(),
    getHeroVideos(false),
    getSiteSettings(),
  ]);

  const heroChain = chains.find(c => c.design_style === 'paperclip') ?? chains[0];

  const categoryCounts = new Map<number, number>();
  for (const p of allProducts) {
    if (p.category_id) categoryCounts.set(p.category_id, (categoryCounts.get(p.category_id) ?? 0) + 1);
  }

  const testimonials = [
    {
      name: 'Areeba K.',
      city: 'Lahore',
      quote:
        'Built my own paperclip bracelet with 5 charms — it arrived in a velvet box with every charm in the exact spot I arranged it!',
      tag: 'Paperclip Gold · Size M',
    },
    {
      name: 'Zoya M.',
      city: 'Karachi',
      quote:
        'Wore my silver curb charm bracelet through summer humidity and zero tarnish so far. The clasp and S/M/L sizing fit is spot on.',
      tag: 'Chunky Curb Silver · Size S',
    },
    {
      name: 'Hira S.',
      city: 'Islamabad',
      quote:
        'Ordered the Kundan Choker and a custom pearl bracelet for my sister’s birthday. Feels like a luxury boutique brand.',
      tag: 'Pearl & Gold · Size M',
    },
  ];

  const faqs = [
    {
      q: 'Does the artificial jewelry tarnish or turn skin green?',
      a: 'Our pieces use tarnish-resistant 18K gold, rose gold, and rhodium platings over stainless steel and brass bases. Avoid direct perfume or harsh chemicals to keep the mirror shine lasting.',
    },
    {
      q: 'How do I choose between sizes S, M, and L?',
      a: 'Size S fits 15–16 cm petite wrists, Size M fits 17–18 cm standard wrists, and Size L fits 19–20 cm relaxed wrists. Every custom chain also includes a 2 cm adjustable extender.',
    },
    {
      q: 'Will my charms arrive in the exact order I designed?',
      a: 'Yes! Our studio receives a visual diagram of your exact bracelet — chain finish, link style, size (S/M/L), and the left-to-right placement of every charm.',
    },
    {
      q: 'How long does Cash on Delivery take?',
      a: 'Custom charm bracelets are hand-assembled within 24 hours and delivered across Pakistan in 2–4 working days via Cash on Delivery.',
    },
  ];

  return (
    <div className="overflow-x-hidden">
      {/* ================= 1. LUXURY SPLIT HERO ================= */}
      <section className="relative border-b border-[#eadccf] bg-[radial-gradient(ellipse_at_top_right,#f9efe3_0%,#faf7f2_55%,#f3e6d8_100%)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 lg:py-20 grid lg:grid-cols-[1.1fr_0.9fr] gap-12 items-center">
          <div className="space-y-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#dfd0be] bg-white/80 backdrop-blur-sm px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[#6d172b] shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-[#c59b48]" /> New Season · Custom Charm Studio
            </span>

            <h1 className="font-serif text-5xl sm:text-6xl xl:text-[4.25rem] font-bold leading-[1.03] tracking-tight text-[#231115]">
              Jewelry That Tells{' '}
              <span className="italic text-[#6d172b] font-semibold">Your Story</span>
            </h1>

            <p className="text-base sm:text-lg text-[#5d464b] max-w-xl leading-relaxed">
              Demi-fine inspired artificial jewelry crafted for everyday glow. Design your signature charm bracelet from scratch — pick your chain color &amp; link style, wrist size (S, M, L), and curated charms.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <Link
                href="/charm-bar"
                className="inline-flex items-center gap-2 rounded-full bg-[#6d172b] px-7 py-3.5 text-sm font-bold text-white shadow-[0_14px_30px_-10px_rgba(109,23,43,0.55)] hover:bg-[#521020] hover:-translate-y-0.5 transition"
              >
                <Sparkles className="w-4 h-4 text-[#f7dca1]" /> Design Your Bracelet
              </Link>
              <Link
                href="/products"
                className="inline-flex items-center gap-2 rounded-full border border-[#d6c2ae] bg-white px-7 py-3.5 text-sm font-bold text-[#231115] hover:border-[#6d172b] hover:text-[#6d172b] transition"
              >
                Shop Collection <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-[#e7d7c8] max-w-lg">
              <div>
                <p className="font-serif text-2xl sm:text-3xl font-bold text-[#231115]">
                  {chains.length || 7}+
                </p>
                <p className="text-xs text-[#6e565b]">Chain Designs &amp; Colors</p>
              </div>
              <div>
                <p className="font-serif text-2xl sm:text-3xl font-bold text-[#231115]">S · M · L</p>
                <p className="text-xs text-[#6e565b]">Tailored Wrist Sizing</p>
              </div>
              <div>
                <p className="font-serif text-2xl sm:text-3xl font-bold text-[#231115]">
                  {charms.length || 12}+
                </p>
                <p className="text-xs text-[#6e565b]">Collectible Charms</p>
              </div>
            </div>
          </div>

          {/* Hero media: admin-managed video sequence, with the original bracelet visual as fallback. */}
          <div className="relative">
            {heroVideos.length > 0 ? <HeroVideoPlayer videos={heroVideos} /> : <div className="rounded-[32px] border border-[#e5d4c3] bg-white p-5 sm:p-6 shadow-[0_32px_70px_-28px_rgba(45,15,24,0.28)]">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#9b6c2c]">
                    Studio Signature
                  </span>
                  <h2 className="font-serif text-xl font-bold text-[#231115]">
                    {heroChain?.name || 'Paperclip Link Chain'}
                  </h2>
                </div>
                <span className="rounded-full bg-[#faf3eb] border border-[#ebd7c3] px-3 py-1 text-xs font-bold text-[#6d172b]">
                  {heroChain?.color_name || '18K Gold Plated'}
                </span>
              </div>

              <BraceletPreview
                colorHex={heroChain?.color_hex || '#d4af37'}
                designStyle={heroChain?.design_style || 'paperclip'}
                size="M"
                charmKeys={['cherry', 'bow', 'pearl', 'heart', 'star']}
              />

              <div className="mt-4 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  {chains.slice(0, 5).map(ch => (
                    <Link
                      key={ch.id}
                      href={`/charm-bar?chain=${ch.id}`}
                      title={`${ch.name} (${ch.color_name})`}
                      className="w-6 h-6 rounded-full border-2 border-white shadow ring-1 ring-[#d8c4b0] hover:scale-110 transition"
                      style={{ backgroundColor: ch.color_hex }}
                    />
                  ))}
                  <span className="text-[11px] font-medium text-[#6f575c] ml-1">
                    Tap a finish to customize
                  </span>
                </div>
                <Link
                  href="/charm-bar"
                  className="text-xs font-bold text-[#6d172b] hover:underline shrink-0"
                >
                  Open Studio →
                </Link>
              </div>
            </div>}

            {/* Floating Velvet Box Card */}
            <div className="hidden sm:flex float-slow absolute -bottom-5 -left-6 items-center gap-3 rounded-2xl border border-[#e6d5c4] bg-white/95 backdrop-blur-md px-4 py-3 shadow-xl">
              <div className="w-10 h-10 rounded-full bg-[#6d172b]/10 text-[#6d172b] grid place-items-center">
                <Gift className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-bold text-[#231115]">Gift-Ready Velvet Box</p>
                <p className="text-[11px] text-[#6f575c]">Included free on every custom piece</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= 3. SHOP BY CATEGORY ================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#9b6c2c]">
              Curated Categories
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#231115] mt-1">
              Shop by Category
            </h2>
          </div>
          <Link
            href="/products"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#6d172b] hover:underline"
          >
            View All Jewelry <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {categories.map(cat => (
            <Link
              key={cat.id}
              href={`/products?category=${cat.slug}`}
              className="group rounded-3xl border border-[#e9dacb] bg-white p-4 hover:-translate-y-1 hover:border-[#c9a246] hover:shadow-[0_20px_45px_-22px_rgba(45,15,24,0.25)] transition-all"
            >
              <div className="aspect-[4/3] rounded-2xl overflow-hidden mb-3">
                <ProductVisual
                  product={{ name: cat.name, image_url: null, plating: null, category_slug: cat.slug }}
                  categorySlug={cat.slug}
                />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-serif text-xl font-bold text-[#231115] group-hover:text-[#6d172b] transition">
                    {cat.name}
                  </h3>
                  <p className="text-xs text-[#6f575c]">
                    {categoryCounts.get(cat.id) ?? 0} piece{(categoryCounts.get(cat.id) ?? 0) === 1 ? '' : 's'}
                  </p>
                </div>
                <span className="w-8 h-8 rounded-full bg-[#faf3eb] text-[#6d172b] grid place-items-center group-hover:bg-[#6d172b] group-hover:text-white transition">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </Link>
          ))}

          {/* Bonus Custom Charm Bar Card */}
          <Link
            href="/charm-bar"
            className="group rounded-3xl border border-[#5d1527] bg-gradient-to-br from-[#6d172b] to-[#3c0b17] text-white p-5 flex flex-col justify-between hover:-translate-y-1 shadow-lg transition-all"
          >
            <div>
              <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-[#f7dca1]">
                <Sparkles className="w-3 h-3" /> Interactive
              </span>
              <h3 className="font-serif text-2xl font-bold mt-3">Build Your Own</h3>
              <p className="text-xs text-white/80 mt-1 leading-relaxed">
                Pick a dynamic chain, choose size S/M/L, and place up to 9 charms.
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#f7dca1] mt-4 group-hover:translate-x-1 transition">
              Launch Charm Bar <ArrowRight className="w-4 h-4" />
            </span>
          </Link>
        </div>
      </section>

      {/* ================= 4. FEATURED BESTSELLERS ================= */}
      <section className="bg-[#f4ece2] border-y border-[#e7d8c8] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#9b6c2c]">
                Fresh From The Studio
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#231115] mt-1">
                Latest Arrivals
              </h2>
            </div>
            <Link
              href="/products"
              className="rounded-full border border-[#d6c2ae] bg-white px-5 py-2 text-xs font-bold text-[#231115] hover:border-[#6d172b] hover:text-[#6d172b] transition"
            >
              Browse Full Catalog →
            </Link>
          </div>

          <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4">
            {featured.map(p => (
              <div
                key={p.id}
                className="group flex w-[76vw] max-w-[280px] shrink-0 snap-start flex-col rounded-3xl border border-[#e7d8c9] bg-white p-3.5 shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl"
              >
                <Link href={`/products/${p.slug}`} className="block aspect-square rounded-2xl overflow-hidden">
                  <ProductVisual product={p} />
                </Link>
                <div className="mt-3 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-[10px] font-bold uppercase tracking-wider text-[#9b6c2c]">
                      <span>{p.category_name || 'Jewelry'}</span>
                      {p.material && <span className="text-[#7c6267]">{p.material}</span>}
                    </div>
                    <Link href={`/products/${p.slug}`}>
                      <h3 className="font-serif text-lg font-bold text-[#231115] mt-1 group-hover:text-[#6d172b] transition line-clamp-1">
                        {p.name}
                      </h3>
                    </Link>
                  </div>
                  <div className="mt-3 pt-3 border-t border-[#f3e8dc] flex items-center justify-between gap-2">
                    <span className="font-bold text-sm text-[#6d172b]">{formatPKR(p.price)}</span>
                    <AddToCartButton product={p} variant="compact" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= 5. CUSTOM BRACELET FEATURE ================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16 lg:py-24">
        <div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div className="max-w-xl">
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#9b6c2c]">A little piece of you</span>
            <h2 className="mt-3 font-serif text-4xl font-bold leading-tight text-[#231115] sm:text-5xl">
              Not just jewellery. <span className="italic text-[#6d172b]">Your kind of story.</span>
            </h2>
            <p className="mt-5 text-sm leading-7 text-[#664e53] sm:text-base">
              Start with a chain you love, choose your finish, then add the charms that mean something to you. Build a bracelet that feels personal from the very first detail.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link href="/charm-bar" className="inline-flex items-center gap-2 rounded-full bg-[#6d172b] px-7 py-3.5 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#521020]">
                Create Your Bracelet <ArrowRight className="h-4 w-4" />
              </Link>
              <span className="text-xs text-[#806b6d]">Your design, your way.</span>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-xl">
            <div className="absolute -inset-4 rounded-[34px] bg-[#ead8c5]" />
            <div className="relative overflow-hidden rounded-[28px] bg-white p-3 shadow-[0_24px_60px_-30px_rgba(45,15,24,0.35)]">
              {siteSettings.customize_image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={siteSettings.customize_image} alt="Custom charm bracelet inspiration" className="aspect-[5/4] w-full rounded-[20px] object-cover" />
              ) : (
                <div className="rounded-[20px] bg-[#faf3eb] p-4 sm:p-7">
                  <BraceletPreview colorHex={heroChain?.color_hex || '#d4af37'} designStyle={heroChain?.design_style || 'paperclip'} size="M" charmKeys={['cherry', 'bow', 'pearl', 'heart', 'star']} />
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ================= 6. SERVICE PROMISES ================= */}
      <section className="border-y border-[#e7d8c8] bg-[#f4ece2] py-10">
        <div className="mx-auto grid max-w-7xl gap-7 px-4 sm:px-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: Headphones, title: '24/7 Customer Support', desc: 'Help with orders, sizing and custom bracelet designs whenever you need it.' },
            { icon: Clock3, title: 'Quick Dispatch', desc: 'Most ready-to-ship orders leave our studio within 24–48 hours.' },
            { icon: PackageCheck, title: 'Delivery Across Pakistan', desc: 'Carefully packed and delivered in around 2–4 working days.' },
            { icon: ShieldCheck, title: 'Made With Care', desc: 'Every piece is checked and packed before it leaves our hands.' },
          ].map(item => (
            <div key={item.title} className="flex items-start gap-3">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white text-[#6d172b]"><item.icon className="h-5 w-5" /></span>
              <div><h3 className="font-serif text-lg font-bold text-[#231115]">{item.title}</h3><p className="mt-1 text-xs leading-relaxed text-[#664e53]">{item.desc}</p></div>
            </div>
          ))}
        </div>
      </section>

      {/* ================= 7. CUSTOMER REVIEWS & FAQ ================= */}
      <section className="bg-[#f4ece2] border-t border-[#e7d8c8] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid gap-12 lg:grid-cols-2">
          {/* Reviews */}
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#9b6c2c]">
              Kind Words From Our Customers
            </span>
            <h2 className="font-serif text-3xl font-bold text-[#231115] mt-1 mb-6">
              A little love, shared
            </h2>
            <div className="space-y-4">
              {testimonials.map(t => (
                <div key={t.name} className="rounded-2xl border border-[#e7d8c9] bg-white p-5 shadow-sm">
                  <div className="flex items-center gap-1 text-[#d4af37] mb-2">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>
                  <p className="text-sm text-[#382126] leading-relaxed">&ldquo;{t.quote}&rdquo;</p>
                  <div className="mt-3 flex items-center justify-between text-xs text-[#6f575c]">
                    <span className="font-bold text-[#231115]">{t.name} · {t.city}</span>
                    <span className="rounded-full bg-[#faf3eb] px-2.5 py-0.5 text-[10px] font-semibold text-[#6d172b]">
                      {t.tag}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* FAQ */}
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#9b6c2c]">
              Good to Know
            </span>
            <h2 className="font-serif text-3xl font-bold text-[#231115] mt-1 mb-6">
              Frequently Asked Questions
            </h2>
            <div className="space-y-3">
              {faqs.map(f => (
                <details
                  key={f.q}
                  className="group rounded-2xl border border-[#e7d8c9] bg-white p-5 shadow-sm"
                >
                  <summary className="flex items-center justify-between gap-4 cursor-pointer font-semibold text-sm text-[#231115]">
                    <span>{f.q}</span>
                    <ChevronDown className="w-4 h-4 text-[#6d172b] shrink-0 transition-transform group-open:rotate-180" />
                  </summary>
                  <p className="mt-3 text-xs leading-relaxed text-[#664e53]">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================= 8. NEWSLETTER ================= */}
      <section className="bg-[#faf7f2] px-4 py-16 sm:px-6">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 rounded-[28px] border border-[#e7d8c8] bg-white px-6 py-9 shadow-sm sm:px-10 lg:flex-row lg:items-center">
          <div className="max-w-xl">
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#9b6c2c]">A note from our studio</span>
            <h2 className="mt-2 font-serif text-3xl font-bold text-[#231115] sm:text-4xl">Good things, in your inbox.</h2>
            <p className="mt-2 text-sm leading-relaxed text-[#664e53]">Be first to hear about new drops, thoughtful little offers and fresh ways to style your favourites.</p>
          </div>
          <NewsletterForm />
        </div>
      </section>
    </div>
  );
}
