import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Headphones,
  PackageCheck,
  ShieldCheck,
  Sparkles,
  Star,
} from 'lucide-react';
import {
  getCategories,
  getChains,
  getCharms,
  getProducts,
  getLatestProducts,
  getHeroVideos,
  getSiteSettings,
} from '@/lib/data';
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
  for (const product of allProducts) {
    if (product.category_id) {
      categoryCounts.set(product.category_id, (categoryCounts.get(product.category_id) ?? 0) + 1);
    }
  }

  const testimonials = [
    {
      name: 'Areeba K.',
      city: 'Lahore',
      quote: 'Built my own paperclip bracelet with 5 charms — it arrived in a velvet box with every charm in the exact spot I arranged it!',
      tag: 'Paperclip Gold · Size M',
    },
    {
      name: 'Zoya M.',
      city: 'Karachi',
      quote: 'Wore my silver curb charm bracelet through summer humidity and zero tarnish so far. The clasp and S/M/L sizing fit is spot on.',
      tag: 'Chunky Curb Silver · Size S',
    },
    {
      name: 'Hira S.',
      city: 'Islamabad',
      quote: 'Ordered the Kundan Choker and a custom pearl bracelet for my sister’s birthday. Feels like a luxury boutique brand.',
      tag: 'Pearl & Gold · Size M',
    },
  ];

  const faqs = [
    {
      q: 'Does the jewellery tarnish or turn skin green?',
      a: 'Our pieces use tarnish-resistant 18K gold, rose gold, and rhodium platings over stainless steel and brass bases. Avoid direct perfume or harsh chemicals to help keep the finish looking its best.',
    },
    {
      q: 'How do I choose between sizes S, M, and L?',
      a: 'Size S fits 15–16 cm petite wrists, Size M fits 17–18 cm standard wrists, and Size L fits 19–20 cm relaxed wrists. Every custom chain also includes a 2 cm adjustable extender.',
    },
    {
      q: 'Will my charms arrive in the exact order I designed?',
      a: 'Yes. Your bracelet is assembled using your selected chain, finish, wrist size and the left-to-right charm placement from your Charm Bar design.',
    },
    {
      q: 'How long does delivery take?',
      a: 'Custom charm bracelets are hand-assembled before dispatch. Delivery across Pakistan generally takes 2–4 working days, depending on your location.',
    },
  ];

  return (
    <main className="cc-home overflow-hidden bg-[#fbf8f3] text-[#29201e]">
      {/* A small, human-feeling store note instead of a stack of promotional badges. */}
      <div className="cc-topline">
        <span>Little details. Big meaning.</span>
        <span className="hidden sm:inline">Thoughtfully picked, made yours.</span>
        <Link href="/products">Explore the collection <ArrowUpRight size={13} /></Link>
      </div>

      {/* HERO */}
      <section className="cc-hero">
        <div className="cc-hero-copy">
          <p className="cc-kicker"><span /> THE EVERYDAY JEWELLERY EDITION</p>
          <h1>Made to be<br /><em>kept close.</em></h1>
          <p className="cc-hero-intro">
            Jewellery for the things you love, the people you carry with you, and all the little moments in between.
          </p>
          <div className="cc-hero-actions">
            <Link href="/products" className="cc-button cc-button-dark">Shop the collection <ArrowUpRight size={16} /></Link>
            <Link href="/charm-bar" className="cc-text-link">Make it personal <ArrowRight size={15} /></Link>
          </div>
          <div className="cc-hero-footnote">
            <span className="cc-handwritten">A little something, just for you.</span>
            <span className="cc-hero-index">01 <i /> 04</span>
          </div>
        </div>

        <div className="cc-hero-art">
          <div className="cc-hero-image-wrap">
            {heroVideos.length > 0 ? (
              <HeroVideoPlayer videos={heroVideos} />
            ) : (
              <div className="cc-hero-bracelet">
                <div className="cc-image-note">THE CHARM BAR <span>✳</span></div>
                <BraceletPreview
                  colorHex={heroChain?.color_hex || '#c99a52'}
                  designStyle={heroChain?.design_style || 'paperclip'}
                  size="M"
                  charmKeys={['cherry', 'bow', 'pearl', 'heart', 'star']}
                />
                <div className="cc-image-caption">Your story, on a chain.</div>
              </div>
            )}
          </div>
          <div className="cc-hero-sticker"><span>Made</span><span>personal</span><b>✳</b></div>
          <div className="cc-hero-side-label">CHARM & CHAIN — EST. FOR YOUR EVERYDAY</div>
        </div>
      </section>

      {/* SHOP BY CATEGORY */}
      <section className="cc-categories cc-section-shell">
        <div className="cc-section-heading">
          <div>
            <p className="cc-kicker">FIND YOUR FAVOURITE</p>
            <h2>What are you <em>in the mood for?</em></h2>
          </div>
          <Link href="/products" className="cc-text-link">See everything <ArrowUpRight size={15} /></Link>
        </div>
        <div className="cc-category-grid">
          {categories.map((category, index) => (
            <Link key={category.id} href={`/products?category=${category.slug}`} className={`cc-category cc-category-${index % 4}`}>
              <div className="cc-category-image">
                <ProductVisual
                  product={{ name: category.name, image_url: null, plating: null, category_slug: category.slug }}
                  categorySlug={category.slug}
                />
                <span className="cc-category-arrow"><ArrowUpRight size={18} /></span>
              </div>
              <div className="cc-category-meta">
                <div><h3>{category.name}</h3><p>{categoryCounts.get(category.id) ?? 0} pieces to explore</p></div>
                <span>0{index + 1}</span>
              </div>
            </Link>
          ))}
          <Link href="/charm-bar" className="cc-category cc-category-build">
            <div className="cc-build-art"><span className="cc-build-spark">✳</span><span className="cc-build-word">YOUR<br /><em>design.</em></span><span className="cc-build-small">A bracelet that feels like you.</span></div>
            <div className="cc-category-meta"><div><h3>Build your own</h3><p>{chains.length || 7} chains · {charms.length || 12} charms and counting</p></div><ArrowUpRight size={18} /></div>
          </Link>
        </div>
      </section>

      {/* LATEST ARRIVALS */}
      <section className="cc-latest">
        <div className="cc-section-shell">
          <div className="cc-section-heading cc-latest-heading">
            <div><p className="cc-kicker">JUST LANDED</p><h2>New things to <em>love.</em></h2></div>
            <Link href="/products" className="cc-button cc-button-outline">Shop all pieces <ArrowUpRight size={15} /></Link>
          </div>
          <div className="cc-product-rail">
            {featured.map((product, index) => (
              <article key={product.id} className="cc-product">
                <Link href={`/products/${product.slug}`} className="cc-product-image">
                  <ProductVisual product={product} />
                  <span className="cc-product-number">0{index + 1}</span>
                  <span className="cc-product-view">Take a closer look <ArrowUpRight size={14} /></span>
                </Link>
                <div className="cc-product-info">
                  <div><p className="cc-product-category">{product.category_name || 'THE COLLECTION'}</p><Link href={`/products/${product.slug}`}><h3>{product.name}</h3></Link></div>
                  <div className="cc-product-buy"><span>{formatPKR(product.price)}</span><AddToCartButton product={product} variant="compact" /></div>
                </div>
              </article>
            ))}
          </div>
          <div className="cc-rail-hint"><span /> DRAG TO DISCOVER MORE <ArrowRight size={13} /></div>
        </div>
      </section>

      {/* CUSTOM BRACELET — strong colour block, not another floating card. */}
      <section className="cc-custom">
        <div className="cc-custom-copy">
          <p className="cc-kicker cc-kicker-light">A LITTLE MORE YOU</p>
          <p className="cc-custom-pretitle">Not just picked.</p>
          <h2>Put your<br /><em>story on it.</em></h2>
          <p className="cc-custom-description">Choose the chain. Find the charms that mean something. Put them together in an order that only makes sense to you.</p>
          <Link href="/charm-bar" className="cc-button cc-button-light">Create your bracelet <ArrowUpRight size={16} /></Link>
          <span className="cc-custom-foot">YOUR BRACELET. YOUR LITTLE WORLD.</span>
        </div>
        <div className="cc-custom-visual">
          {siteSettings.customize_image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={siteSettings.customize_image} alt="A custom charm bracelet made personal" />
          ) : (
            <div className="cc-custom-preview"><BraceletPreview colorHex={heroChain?.color_hex || '#c99a52'} designStyle={heroChain?.design_style || 'paperclip'} size="M" charmKeys={['cherry', 'bow', 'pearl', 'heart', 'star']} /></div>
          )}
          <span className="cc-custom-caption">A keepsake in the making <span>↗</span></span>
        </div>
        <span className="cc-custom-outline">MAKE IT YOURS</span>
      </section>

      {/* SERVICE DETAILS */}
      <section className="cc-service cc-section-shell">
        <div className="cc-service-intro"><p className="cc-kicker">THE LITTLE THINGS MATTER</p><h2>From our hands<br />to <em>your hands.</em></h2></div>
        <div className="cc-service-list">
          <div><span className="cc-service-icon"><Headphones size={19} /></span><div><h3>Here when you need us</h3><p>Help with sizing, orders and finding your next favourite.</p></div><span className="cc-service-no">01</span></div>
          <div><span className="cc-service-icon"><PackageCheck size={19} /></span><div><h3>Carefully on its way</h3><p>Thoughtful packing and delivery across Pakistan.</p></div><span className="cc-service-no">02</span></div>
          <div><span className="cc-service-icon"><ShieldCheck size={19} /></span><div><h3>Checked with care</h3><p>Every piece gets a final look before it leaves us.</p></div><span className="cc-service-no">03</span></div>
        </div>
      </section>

      {/* CUSTOMER WORDS + FAQ */}
      <section className="cc-love-faq">
        <div className="cc-love">
          <p className="cc-kicker">NOT JUST OUR WORD</p>
          <h2>Little notes<br />from <em>you.</em></h2>
          <div className="cc-review-mark">“</div>
          <div className="cc-review-quote">{testimonials[0].quote}</div>
          <div className="cc-review-stars">{Array.from({ length: 5 }).map((_, i) => <Star key={i} size={13} fill="currentColor" />)}</div>
          <div className="cc-review-by"><span>{testimonials[0].name} <i>·</i> {testimonials[0].city}</span><span>{testimonials[0].tag}</span></div>
          <div className="cc-review-extra">{testimonials.slice(1).map(review => <div key={review.name}><span>“{review.quote}”</span><b>{review.name} · {review.city}</b></div>)}</div>
        </div>
        <div className="cc-faq">
          <p className="cc-kicker">A FEW THINGS YOU MIGHT WONDER</p>
          <h2>Good to <em>know.</em></h2>
          <div className="cc-faq-list">
            {faqs.map((faq, index) => (
              <details key={faq.q} className="cc-faq-item" open={index === 0}>
                <summary><span>{faq.q}</span><ChevronDown size={17} /></summary>
                <p>{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="cc-newsletter">
        <div className="cc-newsletter-stamp">✳</div>
        <div className="cc-newsletter-copy"><p className="cc-kicker cc-kicker-light">A LETTER FROM US</p><h2>A little lovely<br /><em>in your inbox.</em></h2><p>New pieces, styling notes and the occasional something special. No noise, promise.</p></div>
        <div className="cc-newsletter-form"><NewsletterForm /><span>Only the good stuff. Unsubscribe whenever.</span></div>
      </section>

      <div className="cc-endnote"><span>CHARM & CHAIN</span><span>Made for the everyday, kept for the memories. <Sparkles size={13} /></span><span>✳</span></div>
    </main>
  );
}
