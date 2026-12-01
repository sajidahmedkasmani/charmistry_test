import Link from 'next/link';
import {
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Gift,
  Truck,
  Heart,
  Star,
  Ruler,
  ChevronDown,
  Gem,
} from 'lucide-react';
import { getCategories, getChains, getCharms, getProducts } from '@/lib/data';
import { formatPKR, BRACELET_SIZES } from '@/lib/bracelet-config';
import { BraceletPreview } from '@/components/CharmBar/BraceletPreview';
import { CharmSvg } from '@/lib/charms-svg';
import ProductVisual from '@/components/ProductVisual';
import AddToCartButton from '@/components/AddToCartButton';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const [featured, allProducts, categories, chains, charms] = await Promise.all([
    getProducts({ featured: true }),
    getProducts(),
    getCategories(),
    getChains(),
    getCharms(),
  ]);

  const heroChain = chains.find(c => c.design_style === 'paperclip') ?? chains[0];
  const silverChain = chains.find(c => c.color_name.toLowerCase().includes('silver')) ?? chains[1] ?? chains[0];
  const pearlChain = chains.find(c => c.design_style === 'beaded') ?? chains[2] ?? chains[0];

  const categoryCounts = new Map<number, number>();
  for (const p of allProducts) {
    if (p.category_id) categoryCounts.set(p.category_id, (categoryCounts.get(p.category_id) ?? 0) + 1);
  }

  const lookbookRecipes = [
    {
      title: 'The Coquette Edit',
      subtitle: 'Sweet cherries, satin bow & ruby heart on 18K gold links',
      chain: heroChain,
      size: 'M' as const,
      charms: ['cherry', 'bow', 'pearl', 'heart'],
    },
    {
      title: 'Celestial Midnight',
      subtitle: 'Crescent moon, north star & butterfly on cool sterling silver',
      chain: silverChain,
      size: 'S' as const,
      charms: ['moon', 'star', 'fly', 'snow', 'lock'],
    },
    {
      title: 'Lustre & Luck',
      subtitle: 'Freshwater pearls paired with golden clover, flower & initial',
      chain: pearlChain,
      size: 'L' as const,
      charms: ['clover', 'flower', 'a', 'pearl'],
    },
  ];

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

          {/* Hero Interactive Visual Showcase */}
          <div className="relative">
            <div className="rounded-[32px] border border-[#e5d4c3] bg-white p-5 sm:p-6 shadow-[0_32px_70px_-28px_rgba(45,15,24,0.28)]">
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
            </div>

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

      {/* ================= 2. LUXURY MARQUEE STRIP ================= */}
      <div className="bg-[#231115] text-[#f7dca1] py-3 border-y border-[#3b1e25] overflow-hidden">
        <div className="luxury-marquee text-xs font-bold tracking-[0.26em] uppercase">
          {[0, 1].map(loop => (
            <div key={loop} className="flex items-center gap-8 pr-8">
              <span>✦ 18K GOLD PLATED</span>
              <span>✦ WATERPROOF &amp; TARNISH-RESISTANT</span>
              <span>✦ DYNAMIC CHAIN DESIGNS</span>
              <span>✦ SIZES S · M · L</span>
              <span>✦ HAND-ASSEMBLED CHARM BAR</span>
              <span>✦ CASH ON DELIVERY NATIONWIDE</span>
            </div>
          ))}
        </div>
      </div>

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
                Most Loved Pieces
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#231115] mt-1">
                Featured Collection
              </h2>
            </div>
            <Link
              href="/products"
              className="rounded-full border border-[#d6c2ae] bg-white px-5 py-2 text-xs font-bold text-[#231115] hover:border-[#6d172b] hover:text-[#6d172b] transition"
            >
              Browse Full Catalog →
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            {featured.map(p => (
              <div
                key={p.id}
                className="group rounded-3xl border border-[#e7d8c9] bg-white p-3.5 shadow-sm hover:-translate-y-1 hover:shadow-xl transition-all flex flex-col"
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

      {/* ================= 5. HOW THE CHARM BAR WORKS (DYNAMIC CHAINS + SIZES) ================= */}
      <section id="how-it-works" className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#9b6c2c]">
            3 Steps to Bespoke
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#231115] mt-2">
            Craft Your Signature Bracelet
          </h2>
          <p className="text-sm sm:text-base text-[#664e53] mt-3">
            Every chain, finish, and charm in our studio is live-synced with our workshop inventory.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Step 1: Dynamic Chains */}
          <div className="rounded-3xl border border-[#e7d8c9] bg-white p-6 shadow-sm flex flex-col justify-between">
            <div>
              <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#6d172b] text-[#f7dca1] text-xs font-bold">
                01
              </span>
              <h3 className="font-serif text-2xl font-bold text-[#231115] mt-4">
                Choose Chain Color &amp; Design
              </h3>
              <p className="text-xs text-[#664e53] mt-1.5 leading-relaxed">
                Select from gold-plated paperclip, sterling silver curb, rose gold, pearl &amp; gold, or obsidian links.
              </p>

              <div className="mt-4 space-y-2">
                {chains.slice(0, 4).map(ch => (
                  <Link
                    key={ch.id}
                    href={`/charm-bar?chain=${ch.id}`}
                    className="flex items-center justify-between rounded-2xl border border-[#efe2d5] bg-[#fcf8f3] px-3 py-2 hover:border-[#6d172b] transition"
                  >
                    <span className="flex items-center gap-2.5 min-w-0">
                      <span
                        className="w-4 h-4 rounded-full border border-black/15 shrink-0"
                        style={{ backgroundColor: ch.color_hex }}
                      />
                      <span className="text-xs font-semibold text-[#231115] truncate">
                        {ch.name} · {ch.color_name}
                      </span>
                    </span>
                    <span className="text-[11px] font-bold text-[#6d172b] shrink-0">
                      {formatPKR(Number(ch.base_price) + Number(ch.extra_price))}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
            <Link href="/charm-bar" className="mt-5 text-xs font-bold text-[#6d172b] hover:underline">
              Explore all {chains.length} chains →
            </Link>
          </div>

          {/* Step 2: S / M / L Sizing */}
          <div className="rounded-3xl border border-[#e7d8c9] bg-white p-6 shadow-sm flex flex-col justify-between">
            <div>
              <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#6d172b] text-[#f7dca1] text-xs font-bold">
                02
              </span>
              <h3 className="font-serif text-2xl font-bold text-[#231115] mt-4">
                Pick Your Wrist Size (S, M, L)
              </h3>
              <p className="text-xs text-[#664e53] mt-1.5 leading-relaxed">
                Tailored comfort with a 2 cm extender chain so your custom piece drapes effortlessly.
              </p>

              <div className="mt-4 space-y-2.5">
                {(['S', 'M', 'L'] as const).map(code => {
                  const s = BRACELET_SIZES[code];
                  return (
                    <div
                      key={code}
                      className="flex items-center justify-between rounded-2xl border border-[#efe2d5] bg-[#fcf8f3] px-3.5 py-2.5"
                    >
                      <div className="flex items-center gap-3">
                        <span className="w-8 h-8 rounded-full bg-[#231115] text-[#f7dca1] text-xs font-black grid place-items-center">
                          {s.code}
                        </span>
                        <div>
                          <div className="text-xs font-bold text-[#231115]">{s.label} · {s.cm}</div>
                          <div className="text-[11px] text-[#6f575c]">{s.wrist}</div>
                        </div>
                      </div>
                      <Ruler className="w-4 h-4 text-[#b58b4c]" />
                    </div>
                  );
                })}
              </div>
            </div>
            <Link href="/charm-bar" className="mt-5 text-xs font-bold text-[#6d172b] hover:underline">
              Try live size preview →
            </Link>
          </div>

          {/* Step 3: Curate Charms */}
          <div className="rounded-3xl border border-[#e7d8c9] bg-white p-6 shadow-sm flex flex-col justify-between">
            <div>
              <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#6d172b] text-[#f7dca1] text-xs font-bold">
                03
              </span>
              <h3 className="font-serif text-2xl font-bold text-[#231115] mt-4">
                Place Up to 9 Charms
              </h3>
              <p className="text-xs text-[#664e53] mt-1.5 leading-relaxed">
                Drag, rearrange, and preview your exact charm sequence — we assemble it identically for your order.
              </p>

              <div className="mt-4 grid grid-cols-4 gap-2">
                {charms.slice(0, 8).map(ch => (
                  <div
                    key={ch.id}
                    className="rounded-2xl border border-[#efe2d5] bg-[#fcf8f3] p-2 flex flex-col items-center"
                    title={ch.name}
                  >
                    <span className="text-2xl leading-none">
                      <CharmSvg id={ch.svg_key} emoji={ch.emoji} />
                    </span>
                    <span className="text-[10px] font-semibold text-[#3d2329] mt-1 truncate max-w-full">
                      {ch.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
            <Link
              href="/charm-bar"
              className="mt-5 inline-flex items-center justify-center gap-2 rounded-full bg-[#6d172b] py-3 text-xs font-bold text-white hover:bg-[#521020] transition"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#f7dca1]" /> Start Designing Now
            </Link>
          </div>
        </div>
      </section>

      {/* ================= 6. CURATED LOOKBOOK ================= */}
      <section id="lookbook" className="bg-[#231115] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#e7c98f]">
                Atelier Lookbook
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold mt-1">
                Curated Charm Combinations
              </h2>
            </div>
            <Link
              href="/charm-bar"
              className="rounded-full bg-[#e7c98f] px-5 py-2.5 text-xs font-bold text-[#231115] hover:bg-[#f2dca9] transition"
            >
              Create Your Own →
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {lookbookRecipes.map(rec => (
              <div
                key={rec.title}
                className="rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm flex flex-col justify-between"
              >
                <div>
                  <BraceletPreview
                    colorHex={rec.chain?.color_hex || '#d4af37'}
                    designStyle={rec.chain?.design_style || 'cable'}
                    size={rec.size}
                    charmKeys={rec.charms}
                    compact
                  />
                  <h3 className="font-serif text-2xl font-bold text-white mt-4">{rec.title}</h3>
                  <p className="text-xs text-white/70 mt-1 leading-relaxed">{rec.subtitle}</p>
                </div>
                <Link
                  href={rec.chain ? `/charm-bar?chain=${rec.chain.id}` : '/charm-bar'}
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#e7c98f] hover:underline"
                >
                  Customize this chain <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= 7. QUALITY & CRAFT PROMISE ================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              icon: ShieldCheck,
              title: 'Tarnish-Resistant Finish',
              desc: 'High-grade electroplating engineered to resist daily moisture and keep its luster.',
            },
            {
              icon: Heart,
              title: 'Skin-Friendly & Nickel-Free',
              desc: 'Lightweight, smooth-edged chains and clasps safe for sensitive skin all day.',
            },
            {
              icon: Gem,
              title: 'Exact Custom Assembly',
              desc: 'Every charm is hand-linked with secure jump rings in the exact layout you previewed.',
            },
            {
              icon: Truck,
              title: 'Fast Nationwide COD',
              desc: 'Dispatched from our atelier in velvet gift packaging with Cash on Delivery.',
            },
          ].map(card => (
            <div
              key={card.title}
              className="rounded-3xl border border-[#e8d9cb] bg-white p-6 shadow-sm"
            >
              <div className="w-11 h-11 rounded-2xl bg-[#faf2e8] text-[#6d172b] grid place-items-center mb-4">
                <card.icon className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-xl font-bold text-[#231115]">{card.title}</h3>
              <p className="text-xs text-[#664e53] mt-1.5 leading-relaxed">{card.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ================= 8. REVIEWS & FAQ ================= */}
      <section className="bg-[#f4ece2] border-t border-[#e7d8c8] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid gap-12 lg:grid-cols-2">
          {/* Reviews */}
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#9b6c2c]">
              Community Love
            </span>
            <h2 className="font-serif text-3xl font-bold text-[#231115] mt-1 mb-6">
              Worn &amp; Adored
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
    </div>
  );
}
