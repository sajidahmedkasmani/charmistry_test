import Link from 'next/link';
import HeroVideo from './HeroVideo';
import HeroStage from './HeroStage';
import Magnetic from './Magnetic';
import SpinBadge from './SpinBadge';

const LINES = ['Your story,', 'link by link.'];

function Words() {
  let i = 0;
  return (
    <h1
      className="hero-words font-editorial text-[clamp(4.4rem,10.5vw,9.5rem)] leading-[0.92] tracking-[-0.02em]"
      aria-label={LINES.join(' ')}
    >
      {LINES.map((line, l) => (
        <span key={l} aria-hidden="true" className={`block ${l === 1 ? 'italic' : ''}`}>
          {line.split(' ').map(word => (
            <span key={word}>
              <span className="w">
                <span style={{ ['--i' as string]: i++ }}>{word}</span>
              </span>{' '}
            </span>
          ))}
        </span>
      ))}
    </h1>
  );
}

function Copy() {
  return (
    <>
      <div className="max-w-5xl">
        <Words />
        <p className="fade-up mt-8 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg" style={{ ['--d' as string]: '0.9s' }}>
          Tarnish-resistant 18K gold-plated jewelry, and a charm bar where you design the bracelet yourself.
        </p>
        <div className="fade-up mt-10 flex flex-wrap gap-3" style={{ ['--d' as string]: '1.1s' }}>
          <Magnetic>
            <Link href="/#new" className="inline-flex rounded-full bg-gilt px-8 py-4 text-sm font-bold text-ink transition hover:bg-white">
              Shop new arrivals
            </Link>
          </Magnetic>
          <Magnetic>
            <Link href="/charm-bar" className="inline-flex rounded-full border border-white/40 px-8 py-4 text-sm font-bold text-white transition hover:border-white hover:bg-white/10">
              Design a bracelet
            </Link>
          </Magnetic>
        </div>
      </div>
      <SpinBadge className="absolute bottom-24 right-4 hidden md:grid sm:right-6" />
    </>
  );
}

export default function HeroSection({ videos }: { videos: string[] }) {
  if (videos.length > 0) {
    return (
      <HeroVideo sources={videos}>
        <Copy />
      </HeroVideo>
    );
  }
  // No video uploaded: text hero
  return (
    <HeroStage>
      <Copy />
    </HeroStage>
  );
}
