import Link from 'next/link';
import { Check, Headphones, Truck, Banknote, ShieldCheck, Plus, Star, ArrowRight, ArrowUpRight } from 'lucide-react';
import { getCategories, getChains, getCharms, getLatestProducts, getProducts, getHeroVideos, getSiteSettings } from '@/lib/data';
// import { getCategories, getChains, getCharms, getLatestProducts, getProducts, getHeroVideos, getSiteSettings } from '@/lib/data';
import { formatPKR } from '@/lib/bracelet-config';
import { BraceletPreview } from '@/components/CharmBar/BraceletPreview';
import { CategoryArt } from '@/components/ProductVisual';
import HeroSection from '@/components/home/HeroSection';
import ProductSlider from '@/components/home/ProductSlider';
import NewsletterForm from '@/components/home/NewsletterForm';
import Ticker from '@/components/home/Ticker';
// import Reveal from '@/components/Reveal';
import CategorySlider from '@/components/home/CategorySlider';
import Magnetic from '@/components/home/Magnetic';
import { GoldDefs, GoldHeart, GoldStar, Pearl, Hoop } from '@/components/home/Decor';

import { Reveal, SplitText } from '@/components/home/Reveal';
import { TRUST_POINTS, TESTIMONIALS, FAQS } from '@/lib/home-content';



export default async function CustomizeInfo() {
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
    <div id="top" className="overflow-x-hidden">
      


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
      </section>

    </div>
  );
}