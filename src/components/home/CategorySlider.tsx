'use client';

import { useRef, useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { CategoryArt } from '@/components/ProductVisual';

export interface CategoryItem {
  id: number | string;
  name: string;
  slug: string;
  count: number;
  image_url?: string | null;
  image?: string | null;
}

const ARCH_TINTS = [
  'bg-[#f2ebe0]',
  'bg-[#ebe2d4]',
  'bg-[#efe7da]',
  'bg-[#e6dccd]',
  'bg-[#ede4d6]',
  'bg-[#e8dfd0]',
];

export default function CategorySlider({ categories }: { categories: CategoryItem[] }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);

  const sync = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    sync();
    window.addEventListener('resize', sync);
    return () => window.removeEventListener('resize', sync);
  }, [sync, categories.length]);

  const slide = (dir: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.max(el.clientWidth * 0.75, 280);
    el.scrollBy({ left: dir * step, behavior: 'smooth' });
  };

  if (!categories.length) return null;

  return (
    <div className="relative">
      <div
        ref={trackRef}
        onScroll={sync}
        className="flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pb-4 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {categories.map((cat, i) => {
          const imgSrc = cat.image_url || cat.image || '';

          return (
            <div
              key={cat.id}
              className="w-[calc(50%-10px)] shrink-0 snap-start sm:w-[calc(33.333%-14px)] lg:w-[calc(16.666%-17px)]"
            >
              <Link href={`/shop?category=${encodeURIComponent(cat.slug)}`} className="group block text-center">
                <div
                  className={`card-img-zoom relative grid aspect-[3/4] place-items-center overflow-hidden rounded-t-full rounded-b-3xl ring-1 ring-[#103942]/10 transition-all duration-500 group-hover:ring-[#c59f67]/60 group-hover:shadow-[0_26px_54px_-28px_rgba(16,57,66,0.34)] ${ARCH_TINTS[i % ARCH_TINTS.length]}`}
                >
                  <span className="absolute left-1/2 top-5 z-10 -translate-x-1/2 font-serif text-xs italic text-[#103942]/50">
                    {String(i + 1).padStart(2, '0')}
                  </span>

                  {imgSrc ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={imgSrc}
                      alt={cat.name}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="scale-110 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1.5">
                      <CategoryArt slug={cat.slug} />
                    </div>
                  )}
                </div>

                <h3 className="mt-5 font-serif text-xl font-semibold text-[#103942] transition-colors group-hover:text-[#7f6037]">
                  {cat.name}
                </h3>
                <p className="mt-0.5 text-xs text-[#103942]/55">
                  {cat.count} piece{cat.count === 1 ? '' : 's'}
                </p>
              </Link>
            </div>
          );
        })}
      </div>

      {canPrev && (
        <button
          type="button"
          onClick={() => slide(-1)}
          aria-label="Previous categories"
          className="absolute -left-3 top-[38%] z-20 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-[#103942]/15 bg-[#faf6f0]/95 text-[#103942] shadow-md backdrop-blur transition hover:border-[#103942] hover:bg-[#103942] hover:text-[#efd0a1]"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
      )}

      {canNext && (
        <button
          type="button"
          onClick={() => slide(1)}
          aria-label="Next categories"
          className="absolute -right-3 top-[38%] z-20 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-[#103942]/15 bg-[#faf6f0]/95 text-[#103942] shadow-md backdrop-blur transition hover:border-[#103942] hover:bg-[#103942] hover:text-[#efd0a1]"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      )}
    </div>
  );
}
