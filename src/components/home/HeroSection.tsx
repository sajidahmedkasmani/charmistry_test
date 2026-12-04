import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Sparkles } from 'lucide-react';
import HeroVideo from './HeroVideo';
import { BraceletPreview } from '@/components/CharmBar/BraceletPreview';

function RotatingBadge({ className = '' }: { className?: string }) {
  return (
    <div className={`relative ${className}`}>
      <svg viewBox="0 0 100 100" className="spin-slow h-full w-full drop-shadow-lg">
        <circle cx="50" cy="50" r="49" className="fill-wine" />
        <defs>
          <path id="hero-badge-circle" d="M 50,50 m -36,0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0" />
        </defs>
        <text className="fill-gilt-light text-[8px] font-bold uppercase tracking-[0.24em]">
          <textPath href="#hero-badge-circle">Handmade • 18K Gold Plated • Tarnish Free •</textPath>
        </text>
      </svg>
      <div className="absolute inset-0 grid place-items-center text-gilt-light">
        <Sparkles className="h-7 w-7" />
      </div>
    </div>
  );
}

function Copy({ onVideo }: { onVideo: boolean }) {
  const solid = onVideo
    ? 'bg-pearl text-ink hover:bg-gilt-light'
    : 'btn-gold bg-ink text-pearl hover:bg-wine';
  const ghost = onVideo
    ? 'border border-pearl/50 text-pearl hover:bg-pearl/10'
    : 'border border-ink/25 text-ink hover:border-wine hover:text-wine';
  return (
    <div className={onVideo ? 'max-w-3xl text-pearl' : 'max-w-3xl text-ink'}>
      <p className="hero-fade flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.35em] text-gilt" style={{ ['--d' as string]: '0.05s' }}>
        <span className="h-px w-10 bg-gilt" /> New collection live
      </p>
      <h1 className="mt-6 font-serif text-[13.5vw] font-medium leading-[1.02] tracking-tight sm:text-7xl lg:text-8xl">
        <span className="hero-line"><span style={{ ['--d' as string]: '0.1s' }}>Jewelry you will</span></span>
        <span className="hero-line"><span style={{ ['--d' as string]: '0.22s' }}>actually <em className="italic text-wine">wear</em></span></span>
        <span className="hero-line"><span style={{ ['--d' as string]: '0.34s' }}>every single day.</span></span>
      </h1>
      <p className="hero-fade mt-7 max-w-xl text-base leading-relaxed sm:text-lg" style={{ ['--d' as string]: '0.5s' }}>
        Tarnish-resistant 18K gold-plated bracelets, necklaces and rings — or build a charm bracelet of your own, link by link.
      </p>
      <div className="hero-fade mt-10 flex flex-wrap items-center gap-4" style={{ ['--d' as string]: '0.62s' }}>
        <Link href="/#new" className={`group inline-flex items-center gap-3 rounded-full px-8 py-4 text-sm font-bold transition-colors ${solid}`}>
          Shop new arrivals
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1.5" />
        </Link>
        <Link href="/charm-bar" className={`group inline-flex items-center gap-3 rounded-full px-8 py-4 text-sm font-bold transition ${ghost}`}>
          Design a bracelet
          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </Link>
      </div>
    </div>
  );
}

export default function HeroSection({ videos }: { videos: string[] }) {
  if (videos.length > 0) {
    return (
      <section className="relative">
        <HeroVideo sources={videos}>
          <Copy onVideo />
        </HeroVideo>
        <RotatingBadge className="absolute -top-2 right-6 z-10 hidden h-28 w-28 lg:block" />
      </section>
    );
  }
  return (
    <section className="relative overflow-hidden bg-pearl">
      <div aria-hidden="true" className="absolute -left-32 top-1/3 h-96 w-96 rounded-full bg-gilt/15 blur-3xl" />
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 py-16 sm:px-6 lg:grid-cols-[1.15fr_1fr] lg:py-24">
        <Copy onVideo={false} />
        <div className="hero-fade relative" style={{ ['--d' as string]: '0.4s' }}>
          <div className="hero-zoom card-img-zoom overflow-hidden rounded-t-[999px] rounded-b-[32px] border border-ink/10 bg-gradient-to-b from-blush to-sand p-8 shadow-[0_40px_80px_-40px_rgba(32,20,16,0.35)]">
            <BraceletPreview colorHex="#c9a24b" designStyle="paperclip" size="M" charmKeys={['heart', 'pearl', 'star', 'bow', 'cherry']} />
          </div>
          <RotatingBadge className="absolute -bottom-6 -left-6 h-24 w-24 sm:h-28 sm:w-28" />
        </div>
      </div>
    </section>
  );
}