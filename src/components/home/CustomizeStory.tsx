'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import type { Chain, Charm } from '@/lib/types';
import { BRACELET_SIZES, formatPKR } from '@/lib/bracelet-config';
import { BraceletPreview } from '@/components/CharmBar/BraceletPreview';
import { GoldDefs, Pearl, GoldStar, GoldHeart } from '@/components/home/Decor';
import Magnetic from '@/components/home/Magnetic';
import { SplitText } from '@/components/home/Reveal';
import { Tilt } from '@/components/motion/Interactive';

const STEPS = [
  { n: '01', title: 'Choose your chain', text: 'Pick a finish and link style in 18K gold, silver, or rose.' },
  { n: '02', title: 'Pick your fit', text: 'Select bracelet wrist size or necklace chain length.' },
  { n: '03', title: 'Place your charms', text: 'Arrange up to 9 charms exactly where you want them.' },
];
const SIZE_ORDER = ['S', 'L', 'M'] as const;
const FALLBACK_CHARMS = ['cherry', 'bow', 'pearl', 'heart', 'star', 'moon'];

type Snap = { step: 0 | 1 | 2; chainIdx: number; sizeIdx: number; count: number };

// Scroll-driven studio showcase: as the visitor scrolls, the piece is built step by step.
export default function CustomizeStory({ chains, charms, image }: { chains: Chain[]; charms: Charm[]; image?: string | null }) {
  const section = useRef<HTMLElement>(null);
  const rail = useRef<HTMLDivElement>(null);
  const [reduced, setReduced] = useState(false);
  const [snap, setSnap] = useState<Snap>({ step: 0, chainIdx: 0, sizeIdx: 2, count: 0 });

  const cycle = chains.slice(0, Math.min(3, chains.length));
  const charmList = charms.length
    ? charms.slice(0, 6)
    : FALLBACK_CHARMS.map((k, i) => ({ id: i, name: k, emoji: null, svg_key: k, price: 0 }) as Charm);
  const maxCount = charmList.length;

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const apply = () => {
      setReduced(mq.matches);
      if (mq.matches) setSnap({ step: 2, chainIdx: Math.max(0, cycle.length - 1), sizeIdx: 2, count: maxCount });
    };
    apply();
    if (mq.matches) return;

    let raf = 0;
    const update = () => {
      raf = 0;
      const el = section.current;
      if (!el) return;
      const top = 100;
      const rect = el.getBoundingClientRect();
      const total = rect.height - (window.innerHeight - top);
      const p = Math.min(1, Math.max(0, (top - rect.top) / Math.max(1, total)));
      if (rail.current) rail.current.style.transform = `scaleY(${p.toFixed(3)})`;

      const step: 0 | 1 | 2 = p < 0.3 ? 0 : p < 0.62 ? 1 : 2;
      const n = Math.max(1, cycle.length);
      const chainIdx = step === 0 ? Math.min(n - 1, Math.floor((p / 0.3) * n)) : n - 1;
      const q1 = (p - 0.3) / 0.32;
      const sizeIdx = step === 0 ? 2 : step === 1 ? Math.min(2, Math.floor(q1 * 3)) : 2;
      const q2 = (p - 0.62) / 0.38;
      const count = step < 2 ? 0 : Math.min(maxCount, 1 + Math.floor(q2 * maxCount));

      setSnap(s =>
        s.step === step && s.chainIdx === chainIdx && s.sizeIdx === sizeIdx && s.count === count
          ? s
          : { step, chainIdx, sizeIdx, count }
      );
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(raf);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cycle.length, maxCount]);

  const chain = cycle[snap.chainIdx] ?? chains[0];
  const sizeCode = SIZE_ORDER[snap.sizeIdx];
  const sizeInfo = BRACELET_SIZES[sizeCode];
  const shownCharms = charmList.slice(0, snap.count);
  const estimate =
    (chain ? Number(chain.base_price) + Number(chain.extra_price) : 0) +
    (snap.step >= 1 ? sizeInfo.extraPrice : 0) +
    shownCharms.reduce((s, c) => s + Number(c.price || 0), 0);
  const fromPrice = chains.length ? Math.min(...chains.map(c => Number(c.base_price) + Number(c.extra_price))) : null;
  const facts = [
    chains.length ? `${chains.length} chain styles & finishes` : null,
    charms.length ? `${charms.length} signature charms` : null,
    fromPrice ? `Starting from ${formatPKR(fromPrice)}` : null,
    'Complimentary velvet box',
  ].filter((t): t is string => !!t);

  const previewProps = {
    colorHex: chain?.color_hex || '#c59f67',
    designStyle: chain?.design_style || 'paperclip',
    size: sizeCode,
    charmKeys: shownCharms.map(c => c.svg_key),
    ...(chain?.image_url ? { imageUrl: chain.image_url } : {}),
  };

  return (
    <section
      ref={section}
      aria-label="Design your own bracelet or necklace"
      className={`on-dark relative bg-[#103942] text-[#faf6f0] ${reduced ? '' : 'h-[240svh] lg:h-[280svh]'}`}
    >
      <GoldDefs />
      <div
        className={`overflow-hidden ${reduced ? 'py-20' : 'sticky top-[100px] h-[calc(100svh-100px)]'}`}
        style={{
          background:
            'radial-gradient(65% 60% at 82% 24%, rgba(239,208,161,0.12), transparent 70%), linear-gradient(180deg, #103942 0%, #0a242a 100%)',
        }}
      >
        <div className="relative mx-auto flex h-full max-w-7xl flex-col justify-center gap-4 px-4 py-4 sm:px-6 lg:grid lg:grid-cols-[1.05fr_1fr] lg:items-center lg:gap-16 lg:py-0">
          {/* ---------- Narrative & Steps ---------- */}
          <div className="order-2 lg:order-1">
            <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-[#efd0a1]">
              <span className="h-px w-7 bg-[#c59f67]" /> Bespoke Charm Studio
            </p>
            <SplitText
              text="Design a piece that is only yours."
              className="mt-3 font-editorial text-[clamp(2.2rem,5vw,4.5rem)] leading-[1.02] tracking-[-0.015em] lg:mt-5"
            />

            <div className="relative mt-4 pl-5 lg:mt-8 lg:pl-8">
              <span aria-hidden="true" className="absolute bottom-1 left-0 top-1 w-px bg-[#faf6f0]/15" />
              <div
                ref={rail}
                aria-hidden="true"
                className="absolute bottom-1 left-0 top-1 w-px origin-top bg-[#efd0a1]"
                style={{ transform: 'scaleY(0)' }}
              />
              <ol className="space-y-2.5 lg:space-y-5">
                {STEPS.map((s, i) => {
                  const active = snap.step === i;
                  const done = snap.step > i;
                  return (
                    <li key={s.n} className={`transition-opacity duration-500 ${active || done ? 'opacity-100' : 'opacity-40'}`}>
                      <div className="flex items-baseline gap-3">
                        <span className={`font-editorial text-2xl leading-none transition-colors duration-500 lg:text-3xl ${active ? 'text-[#efd0a1]' : 'text-[#faf6f0]/75'}`}>
                          {s.n}
                        </span>
                        <span className="text-base font-semibold lg:text-lg">{s.title}</span>
                        {done && <Check className="h-4 w-4 text-[#efd0a1]" strokeWidth={2.5} />}
                      </div>
                      <p className={`mt-1 max-w-md pl-[2.6rem] text-sm leading-relaxed text-[#faf6f0]/70 lg:block lg:pl-[3.1rem] ${active ? 'block' : 'hidden'}`}>
                        {s.text}
                      </p>
                    </li>
                  );
                })}
              </ol>
            </div>

            <ul className="mt-6 hidden grid-cols-2 gap-x-6 gap-y-2.5 text-sm text-[#faf6f0]/80 lg:grid">
              {facts.map(t => (
                <li key={t} className="flex items-center gap-2.5">
                  <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#efd0a1]/15 text-[#efd0a1] ring-1 ring-[#efd0a1]/35">
                    <Check className="h-3 w-3" strokeWidth={2.5} />
                  </span>
                  {t}
                </li>
              ))}
            </ul>

            <div className="mt-5 flex flex-wrap items-center gap-3 lg:mt-9">
              <Magnetic>
                <Link
                  href="/customize/bracelet"
                  className="btn-gold group inline-flex items-center gap-2.5 rounded-full bg-[#efd0a1] px-7 py-3.5 text-sm font-semibold text-[#103942] transition hover:bg-[#faf6f0]"
                >
                  Customize bracelet
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </Magnetic>
              <Link
                href="/customize/necklace"
                className="inline-flex items-center gap-2 rounded-full border border-[#efd0a1]/35 px-6 py-3.5 text-sm font-semibold text-[#faf6f0] transition hover:border-[#efd0a1] hover:text-[#efd0a1]"
              >
                Customize necklace
              </Link>
            </div>
          </div>

          {/* ---------- Interactive Tray Preview ---------- */}
          <div className="relative order-1 flex justify-center lg:order-2">
            <div aria-hidden="true" className="pointer-events-none absolute -left-8 -top-4 z-10 hidden w-16 sm:block">
              <div className="mo-float drop-shadow-[0_18px_22px_rgba(0,0,0,0.45)]" style={{ ['--t' as string]: '7s' }}>
                <Pearl />
              </div>
            </div>
            <div aria-hidden="true" className="pointer-events-none absolute -right-1 top-8 z-10 w-10 sm:-right-6 sm:w-14">
              <div className="mo-float drop-shadow-[0_18px_22px_rgba(0,0,0,0.45)]" style={{ ['--t' as string]: '9s', ['--r' as string]: '10deg', ['--dl' as string]: '-4s' }}>
                <GoldStar />
              </div>
            </div>
            <div aria-hidden="true" className="pointer-events-none absolute -bottom-5 right-10 z-10 hidden w-14 sm:block lg:w-16">
              <div className="mo-float drop-shadow-[0_18px_22px_rgba(0,0,0,0.45)]" style={{ ['--t' as string]: '10s', ['--r' as string]: '-8deg', ['--dl' as string]: '-2s' }}>
                <GoldHeart />
              </div>
            </div>

            {image && snap.step === 2 && snap.count >= maxCount ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={image}
                alt="A custom charm bracelet made in our studio"
                className="aspect-[4/5] w-[min(78%,34svh)] rounded-[28px] object-cover shadow-2xl ring-1 ring-[#efd0a1]/30 lg:w-full"
              />
            ) : (
              <Tilt className="w-[min(100%,calc(34svh*1.3))] lg:w-full">
                <div className="rounded-[28px] bg-[#faf6f0] p-3.5 text-[#103942] shadow-[0_40px_90px_-24px_rgba(6,22,26,0.75)] ring-1 ring-[#efd0a1]/45 sm:p-6">
                  <div className="mb-2.5 flex items-center justify-between gap-2 text-[10px] font-semibold sm:mb-3 sm:text-xs">
                    <span className="inline-flex min-w-0 items-center gap-2 rounded-full border border-[#103942]/10 bg-[#f2ebe0] px-3 py-1">
                      <span
                        className="h-3 w-3 shrink-0 rounded-full border border-black/15"
                        style={{ backgroundColor: chain?.color_hex || '#c59f67' }}
                      />
                      <span className="truncate">{chain?.name ?? 'Paperclip'}</span>
                    </span>
                    <span className="uppercase tracking-[0.16em] text-[#7f6037]">Live Preview</span>
                  </div>

                  <BraceletPreview {...previewProps} />

                  <div className="mt-2.5 flex items-center justify-between text-xs sm:mt-3">
                    <span className="font-medium text-[#103942]/60">
                      {snap.count}/{maxCount > 9 ? 9 : maxCount} charms selected
                    </span>
                    <span className="font-editorial text-2xl leading-none text-[#103942] sm:text-3xl">
                      {formatPKR(estimate)}
                    </span>
                  </div>
                </div>
              </Tilt>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
