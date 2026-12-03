import Link from 'next/link';
import HeroVideo from './HeroVideo';

function Copy({ onVideo }: { onVideo: boolean }) {
  const primary = onVideo
    ? 'bg-white text-ink hover:bg-pearl'
    : 'bg-wine text-white hover:bg-wine-deep';
  const secondary = onVideo
    ? 'border border-white/60 text-white hover:bg-white/10'
    : 'border border-ink/25 text-ink hover:border-wine hover:text-wine';

  return (
    <div className={onVideo ? 'max-w-2xl text-white' : 'max-w-3xl text-ink'}>
      <h1 className="hero-rise font-serif text-5xl sm:text-6xl lg:text-7xl font-semibold leading-[1.02] tracking-tight">
        Jewelry you will actually wear every day.
      </h1>
      <p
        className={`hero-rise mt-6 max-w-xl text-base sm:text-lg leading-relaxed ${onVideo ? 'text-white/85' : 'text-ink/70'}`}
        style={{ ['--d' as string]: '0.12s' }}
      >
        Tarnish-resistant 18K gold-plated bracelets, necklaces and rings. Or build a charm bracelet of your own, link by link.
      </p>
      <div className="hero-rise mt-9 flex flex-wrap gap-3" style={{ ['--d' as string]: '0.24s' }}>
        <Link href="/#new" className={`rounded-full px-7 py-3.5 text-sm font-bold transition ${primary}`}>
          Shop new arrivals
        </Link>
        <Link href="/charm-bar" className={`rounded-full px-7 py-3.5 text-sm font-bold transition ${secondary}`}>
          Design a bracelet
        </Link>
      </div>
    </div>
  );
}

export default function HeroSection({ videos }: { videos: string[] }) {
  if (videos.length > 0) {
    return (
      <HeroVideo sources={videos}>
        <Copy onVideo />
      </HeroVideo>
    );
  }

  // No video uploaded: plain text hero
  return (
    <section className="bg-blush">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-20 sm:py-28 lg:py-32">
        <Copy onVideo={false} />
      </div>
    </section>
  );
}
