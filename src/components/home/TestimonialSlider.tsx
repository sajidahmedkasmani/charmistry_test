'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Star } from 'lucide-react';
import type { Testimonial } from '@/lib/home-content';

export default function TestimonialSlider({ testimonials }: { testimonials: Testimonial[] }) {
  const track = useRef<HTMLUListElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const update = useCallback(() => {
    const el = track.current;
    if (!el) return;
    setAtStart(el.scrollLeft <= 4);
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, [update, testimonials.length]);

  const move = (direction: -1 | 1) => {
    const el = track.current;
    if (el) el.scrollBy({ left: direction * el.clientWidth * 0.85, behavior: 'smooth' });
  };

  const buttonClass =
    'group grid h-11 w-11 place-items-center rounded-full border border-[#103942]/20 bg-[#faf6f0] text-[#103942] transition-all duration-300 hover:border-[#103942] hover:bg-[#103942] hover:text-[#efd0a1] disabled:pointer-events-none disabled:opacity-30';

  return (
    <div>
      <div className="mb-5 flex justify-end gap-2">
        <button type="button" onClick={() => move(-1)} disabled={atStart} className={buttonClass} aria-label="Previous testimonials">
          <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
        </button>
        <button type="button" onClick={() => move(1)} disabled={atEnd} className={buttonClass} aria-label="Next testimonials">
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </button>
      </div>

      <ul ref={track} onScroll={update} className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-3 sm:-mx-6 sm:gap-5 sm:px-6">
        {testimonials.map((t, i) => (
          <li key={t.id ?? `${t.name}-${i}`} className="flex w-[88%] shrink-0 snap-start sm:w-[calc(50%-10px)] lg:w-[calc(33.333%-14px)]">
            <article className="flex min-h-[280px] w-full flex-col rounded-[26px] border border-[#103942]/10 bg-[#faf6f0] p-6 shadow-[0_18px_40px_-32px_rgba(16,57,66,0.32)] transition-all duration-500 hover:-translate-y-1 hover:border-[#c59f67]/55 sm:p-7">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-serif text-sm italic text-[#7f6037]">Verified wear</p>
                  <div className="mt-2.5 flex gap-1 text-[#c59f67]" aria-label="5 out of 5 stars">
                    {Array.from({ length: 5 }).map((_, k) => (
                      <Star key={k} className="h-3.5 w-3.5 fill-current" />
                    ))}
                  </div>
                </div>
                <span aria-hidden="true" className="font-serif text-4xl leading-none text-[#c59f67]/60">
                  &ldquo;
                </span>
              </div>
              <blockquote className="mt-5 flex-1 font-serif text-xl leading-snug text-[#103942]">{t.quote}</blockquote>
              <div className="mt-6 flex items-center gap-3 border-t border-[#103942]/10 pt-4">
                <span
                  aria-hidden="true"
                  className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#103942] font-serif text-lg text-[#efd0a1]"
                >
                  {t.name?.charAt(0)?.toUpperCase() ?? 'C'}
                </span>
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-[#103942]">
                    {t.name}
                    {t.city ? ` · ${t.city}` : ''}
                  </p>
                  <p className="truncate text-xs text-[#103942]/55">{t.item}</p>
                </div>
              </div>
            </article>
          </li>
        ))}
      </ul>
      <p className="mt-2 text-center text-xs text-[#103942]/50 sm:hidden">Swipe to read more</p>
    </div>
  );
}
