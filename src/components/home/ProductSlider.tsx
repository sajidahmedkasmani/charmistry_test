'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { Product } from '@/lib/types';
import { formatPKR } from '@/lib/bracelet-config';
import ProductVisual from '@/components/ProductVisual';
import AddToCartButton from '@/components/AddToCartButton';

export default function ProductSlider({ products }: { products: Product[] }) {
  const track = useRef<HTMLUListElement>(null);
  const drag = useRef({ down: false, x: 0, left: 0, moved: false });
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);
  const [progress, setProgress] = useState(0);

  const update = useCallback(() => {
    const el = track.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setAtStart(el.scrollLeft <= 4);
    setAtEnd(el.scrollLeft >= max - 4);
    setProgress(max > 0 ? el.scrollLeft / max : 0);
  }, []);

  useEffect(() => {
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, [update, products.length]);

  const scrollBy = (dir: 1 | -1) => {
    const el = track.current;
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: 'smooth' });
  };

  const arrow =
    'grid h-12 w-12 place-items-center rounded-full border border-white/25 text-white transition hover:border-gilt hover:bg-gilt hover:text-ink disabled:pointer-events-none disabled:opacity-30';

  return (
    <div>
      <div className="mb-8 flex items-center gap-6">
        <div className="h-px flex-1 bg-white/15">
          <div className="h-px origin-left bg-gilt transition-transform duration-300" style={{ transform: `scaleX(${0.15 + progress * 0.85})` }} />
        </div>
        <div className="flex gap-2">
          <button type="button" onClick={() => scrollBy(-1)} disabled={atStart} className={arrow} aria-label="Previous products">
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button type="button" onClick={() => scrollBy(1)} disabled={atEnd} className={arrow} aria-label="Next products">
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>

      <ul
        ref={track}
        onScroll={update}
        onPointerDown={e => {
          if (e.pointerType !== 'mouse' || !track.current) return;
          drag.current = { down: true, x: e.clientX, left: track.current.scrollLeft, moved: false };
        }}
        onPointerMove={e => {
          const d = drag.current;
          if (!d.down || !track.current) return;
          const dx = e.clientX - d.x;
          if (Math.abs(dx) > 5) {
            d.moved = true;
            track.current.style.scrollSnapType = 'none';
            track.current.style.cursor = 'grabbing';
          }
          if (d.moved) track.current.scrollLeft = d.left - dx;
        }}
        onPointerUp={() => {
          drag.current.down = false;
          if (track.current) {
            track.current.style.scrollSnapType = '';
            track.current.style.cursor = '';
          }
        }}
        onPointerLeave={() => {
          drag.current.down = false;
          if (track.current) {
            track.current.style.scrollSnapType = '';
            track.current.style.cursor = '';
          }
        }}
        onClickCapture={e => {
          if (drag.current.moved) {
            e.preventDefault();
            e.stopPropagation();
            drag.current.moved = false;
          }
        }}
        className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 sm:-mx-6 sm:px-6 scroll-px-4 sm:scroll-px-6 lg:cursor-grab"
      >
        {products.map((p, i) => {
          const onSale = p.compare_price && Number(p.compare_price) > Number(p.price);
          return (
            <li key={p.id} className="group w-[76%] shrink-0 snap-start select-none sm:w-[44%] md:w-[32%] lg:w-[24%]">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[26px] bg-plum ring-1 ring-white/10">
                <Link href={`/products/${p.slug}`} draggable={false} className="absolute inset-0 block transition-transform duration-700 ease-out group-hover:scale-[1.07]">
                  <ProductVisual product={p} />
                </Link>
                <span className="pointer-events-none absolute left-4 top-4 rounded-full bg-white/90 px-2.5 py-1 text-xs font-bold tabular-nums text-ink">
                  {String(i + 1).padStart(2, '0')}
                </span>
                {onSale && (
                  <span className="pointer-events-none absolute right-4 top-4 rounded-full bg-gilt px-2.5 py-1 text-xs font-bold text-ink">Sale</span>
                )}
                <div className="absolute inset-x-3 bottom-3 hidden translate-y-[130%] transition-transform duration-500 ease-out group-hover:translate-y-0 lg:block">
                  <AddToCartButton product={p} />
                </div>
              </div>
              <div className="mt-4 flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-xs text-white/50">{p.category_name || 'Jewelry'}</p>
                  <Link href={`/products/${p.slug}`} draggable={false}>
                    <h3 className="mt-0.5 line-clamp-1 font-editorial text-[26px] leading-tight text-white transition group-hover:text-gilt">{p.name}</h3>
                  </Link>
                  <p className="mt-1 text-sm font-bold text-gilt">
                    {formatPKR(p.price)}
                    {onSale && <span className="ml-2 font-medium text-white/40 line-through">{formatPKR(p.compare_price)}</span>}
                  </p>
                </div>
                <div className="pt-5 lg:hidden">
                  <AddToCartButton product={p} variant="compact" tone="dark" />
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
