import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import HeroVideo from './HeroVideo';
import { BraceletPreview } from '@/components/CharmBar/BraceletPreview';

function Copy({ onVideo }: { onVideo: boolean }) {
  const primary = onVideo
    ? 'btn-gold bg-[#faf6f0] text-[#103942] hover:bg-[#efd0a1]'
    : 'btn-gold bg-[#103942] text-[#faf6f0] hover:bg-[#164853]';
  const secondary = onVideo
    ? 'border border-[#faf6f0]/40 bg-[#103942]/30 text-[#faf6f0] backdrop-blur-md hover:border-[#efd0a1] hover:text-[#efd0a1]'
    : 'border border-[#103942]/20 bg-[#f2ebe0]/60 text-[#103942] hover:border-[#103942] hover:bg-[#f2ebe0]';

  return (
    <div className={onVideo ? 'max-w-3xl text-[#faf6f0]' : 'max-w-2xl text-[#103942]'}>
      <p
        className={`hero-fade flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.28em] ${
          onVideo ? 'text-[#efd0a1]' : 'text-[#7f6037]'
        }`}
        style={{ ['--d' as string]: '0.05s' }}
      >
        <span className={`h-px w-8 ${onVideo ? 'bg-[#efd0a1]/70' : 'bg-[#c59f67]'}`} />
        18K Gold Plated &middot; Handmade Studio
      </p>

      <h1 className="mt-6 font-serif text-[12.5vw] font-medium leading-[1.01] tracking-[-0.015em] sm:text-7xl lg:text-[5.25rem]">
        <span className="hero-line">
          <span style={{ ['--d' as string]: '0.1s' }}>Jewelry you will</span>
        </span>
        <span className="hero-line">
          <span style={{ ['--d' as string]: '0.2s' }}>
            actually <em className={`italic ${onVideo ? 'text-[#efd0a1]' : 'text-[#7f6037]'}`}>wear</em>
          </span>
        </span>
        <span className="hero-line">
          <span style={{ ['--d' as string]: '0.3s' }}>every single day.</span>
        </span>
      </h1>

      <p
        className={`hero-fade mt-7 max-w-xl text-base leading-relaxed sm:text-lg ${
          onVideo ? 'text-[#faf6f0]/80' : 'text-[#103942]/70'
        }`}
        style={{ ['--d' as string]: '0.44s' }}
      >
        Tarnish-resistant 18K gold-plated bracelets, necklaces, and everyday essentials — or craft your own charm piece, link by link.
      </p>

      <div className="hero-fade mt-9 flex flex-wrap items-center gap-3.5" style={{ ['--d' as string]: '0.56s' }}>
        <Link
          href="/#new"
          className={`group inline-flex items-center gap-3 rounded-full px-8 py-4 text-sm font-semibold transition-all duration-300 ${primary}`}
        >
          Shop new arrivals
          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
        </Link>
        <Link
          href="/customize"
          className={`group inline-flex items-center gap-2.5 rounded-full px-8 py-4 text-sm font-semibold transition-all duration-300 ${secondary}`}
        >
          Design yours
          <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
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
      </section>
    );
  }

  return (
    <section className="relative overflow-hidden border-b border-[#103942]/10 bg-[#faf6f0]">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1.15fr_1fr] lg:gap-16 lg:py-24">
        <Copy onVideo={false} />
        <div className="hero-fade relative" style={{ ['--d' as string]: '0.38s' }}>
          <div className="overflow-hidden rounded-[32px] border border-[#103942]/12 bg-[#f2ebe0] p-6 shadow-[0_36px_80px_-42px_rgba(16,57,66,0.32)] sm:p-8">
            <div className="mb-4 flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.2em] text-[#7f6037]">
              <span>Signature Charm Studio</span>
              <span>18K Plated</span>
            </div>
            <BraceletPreview
              colorHex="#c59f67"
              designStyle="paperclip"
              size="M"
              charmKeys={['heart', 'pearl', 'star', 'bow', 'cherry']}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
