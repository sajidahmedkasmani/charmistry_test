// import { getCharms, getChains } from '@/lib/data';
import Link from 'next/link';
import CharmBar from '@/components/CharmBar/CharmBar';
import { Sparkles, ShieldCheck, Gift } from 'lucide-react';
import Reveal from '@/components/Reveal';
import { BraceletPreview } from '@/components/CharmBar/BraceletPreview';
import { getCategories, getChains, getCharms, getLatestProducts, getProducts, getHeroVideos, getSiteSettings } from '@/lib/data';
import { formatPKR } from '@/lib/bracelet-config';
import { Check, Headphones, Truck, Banknote, Plus, Star, ArrowRight, ArrowUpRight } from 'lucide-react';


export const dynamic = 'force-dynamic';

export default async function CharmBarPage({
  searchParams,
}: {
  searchParams: Promise<{ chain?: string }>;
}) {
  const { chain } = await searchParams;
  // const [charms, chains] = await Promise.all([getCharms(), getChains()]);
  const initialChainId = chain ? Number(chain) : undefined;


  const [videos, categories, allProducts, latest, chains, charms, settings] = await Promise.all([
    getHeroVideos(), getCategories(), getProducts(), getLatestProducts(10), getChains(), getCharms(), getSiteSettings(),
  ]);

  const counts = new Map<number, number>();
  for (const p of allProducts) if (p.category_id) counts.set(p.category_id, (counts.get(p.category_id) ?? 0) + 1);

  const previewChain = chains.find(c => c.design_style === 'paperclip') ?? chains[0];
  const fromPrice = chains.length ? Math.min(...chains.map(c => Number(c.base_price) + Number(c.extra_price))) : null;
  const customizeImage = settings.customize_image;

  return (
    <div className="bg-[#faf7f2] min-h-screen">


      {/* Customize */}
      <section className="on-dark relative overflow-hidden bg-ink py-20 text-pearl sm:py-28">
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
            <Link href="/customize/bracelet" className="btn-gold group mt-10 inline-flex items-center gap-3 rounded-full bg-gilt px-9 py-4 text-sm font-bold text-white transition-colors hover:bg-gilt-light">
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
                <BraceletPreview colorHex={previewChain?.color_hex || '#c9a24b'} designStyle={previewChain?.design_style || 'paperclip'} size="M" charmKeys={['cherry', 'bow', 'pearl', 'heart', 'star']} />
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
      </section>


      {/* Customize */}
      <section className="on-dark relative overflow-hidden bg-ink py-20 text-pearl sm:py-28">
        <div aria-hidden="true" className="absolute -left-40 top-0 h-[30rem] w-[30rem] rounded-full bg-wine/25 blur-3xl" />
        <div aria-hidden="true" className="absolute -bottom-40 -right-20 h-[26rem] w-[26rem] rounded-full bg-gilt/15 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:gap-24">
          <Reveal delay={0.15}>
            {customizeImage ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={customizeImage} alt="A custom charm bracelet made in our studio" className="hero-zoom aspect-[4/5] w-full rounded-t-[999px] rounded-b-[32px] object-cover shadow-2xl" />
            ) : (
              <div className="float-soft rounded-t-[999px] rounded-b-[32px] border border-white/10 bg-white/5 p-6 backdrop-blur sm:p-10">
                <BraceletPreview colorHex={previewChain?.color_hex || '#c9a24b'} designStyle={previewChain?.design_style || 'paperclip'} size="M" charmKeys={['cherry', 'bow', 'pearl', 'heart', 'star']} />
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

          
        </div>
      </section>

    </div>
  );
}
