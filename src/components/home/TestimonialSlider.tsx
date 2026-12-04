'use client';

import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';

type T = { name: string; city: string; quote: string; item: string };
const DURATION = 7000;

export default function TestimonialSlider({ items }: { items: T[] }) {
  const [i, setI] = useState(0);
  const [hover, setHover] = useState(false);
  const go = (n: number) => setI((n + items.length) % items.length);

  useEffect(() => {
    if (hover || items.length < 2) return;
    const id = setTimeout(() => setI(c => (c + 1) % items.length), DURATION);
    return () => clearTimeout(id);
  }, [i, hover, items.length]);

  const t = items[i];
  const btn =
    'grid h-12 w-12 place-items-center rounded-full border border-white/25 text-white transition hover:border-gilt hover:bg-gilt hover:text-ink';

  return (
    <div onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
      <svg viewBox="0 0 60 48" className="h-12 w-14 text-gilt sm:h-16 sm:w-20" aria-hidden="true">
        <path
          fill="currentColor"
          d="M0 48V28C0 12 8 2 24 0v9c-8 2-12 7-12 14h12v25H0zm34 0V28C34 12 42 2 58 0v9c-8 2-12 7-12 14h12v25H34z"
        />
      </svg>

      <div key={i} className="fade-up mt-6 min-h-[17rem] sm:min-h-[15rem]" aria-live="polite">
        <blockquote className="max-w-5xl font-editorial text-[clamp(1.9rem,4.6vw,4rem)] leading-[1.1] text-white">{t.quote}</blockquote>
        <div className="mt-8 flex items-center gap-4">
          <div className="grid h-12 w-12 place-items-center rounded-full bg-gilt font-editorial text-2xl text-ink">{t.name[0]}</div>
          <div>
            <p className="text-sm font-bold text-white">
              {t.name}, {t.city}
            </p>
            <p className="text-xs text-white/55">{t.item}</p>
          </div>
          <div className="ml-2 flex gap-0.5 text-gilt" aria-label="5 out of 5 stars">
            {Array.from({ length: 5 }).map((_, k) => (
              <Star key={k} className="h-4 w-4 fill-current" />
            ))}
          </div>
        </div>
      </div>

      <div className="mt-10 flex items-center justify-between gap-6">
        <div className="flex flex-1 gap-2">
          {items.map((_, k) => (
            <button
              key={k}
              type="button"
              onClick={() => go(k)}
              aria-label={`Show review ${k + 1}`}
              className="h-6 max-w-28 flex-1"
            >
              <span className="relative block h-0.5 overflow-hidden rounded bg-white/20">
                <span
                  className="absolute inset-0 origin-left rounded bg-gilt"
                  style={{
                    transform: k < i ? 'scaleX(1)' : 'scaleX(0)',
                    ...(k === i ? { animation: `barFill ${DURATION}ms linear forwards`, animationPlayState: hover ? 'paused' : 'running' } : {}),
                  }}
                />
              </span>
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          <button type="button" className={btn} onClick={() => go(i - 1)} aria-label="Previous review">
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button type="button" className={btn} onClick={() => go(i + 1)} aria-label="Next review">
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
