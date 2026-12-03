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
  }, [update, products.length]);

  const scrollBy = (dir: 1 | -1) => {
    const el = track.current;
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.85, behavior: 'smooth' });
  };

  const arrow =
    'grid h-11 w-11 place-items-center rounded-full border border-ink/20 text-ink transition hover:border-wine hover:bg-wine hover:text-white disabled:pointer-events-none disabled:opacity-30';

  return (
    <div>
      <div className="mb-5 flex justify-end gap-2">
        <button type="button" onClick={() => scrollBy(-1)} disabled={atStart} className={arrow} aria-label="Previous products">
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button type="button" onClick={() => scrollBy(1)} disabled={atEnd} className={arrow} aria-label="Next products">
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      <ul
        ref={track}
        onScroll={update}
        className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 sm:-mx-6 sm:px-6 scroll-px-4 sm:scroll-px-6"
      >
        {products.map(p => {
          const onSale = p.compare_price && Number(p.compare_price) > Number(p.price);
          return (
            <li key={p.id} className="group w-[68%] shrink-0 snap-start sm:w-[42%] md:w-[31%] lg:w-[23.5%]">
              <Link href={`/products/${p.slug}`} className="block aspect-[4/5] overflow-hidden rounded-2xl bg-sand">
                <ProductVisual product={p} />
              </Link>
              <div className="mt-4">
                <p className="text-xs text-ink/55">{p.category_name || 'Jewelry'}</p>
                <Link href={`/products/${p.slug}`}>
                  <h3 className="mt-0.5 line-clamp-1 font-serif text-xl font-semibold text-ink transition group-hover:text-wine">
                    {p.name}
                  </h3>
                </Link>
                <div className="mt-2 flex items-center justify-between gap-2">
                  <p className="text-sm font-bold text-wine">
                    {formatPKR(p.price)}
                    {onSale && <span className="ml-2 font-medium text-ink/45 line-through">{formatPKR(p.compare_price)}</span>}
                  </p>
                  <AddToCartButton product={p} variant="compact" />
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
