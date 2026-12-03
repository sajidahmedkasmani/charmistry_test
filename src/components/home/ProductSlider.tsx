'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';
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
    'group grid h-12 w-12 place-items-center rounded-full border border-ink/20 text-ink transition-all hover:border-ink hover:bg-ink hover:text-pearl disabled:pointer-events-none disabled:opacity-25';

  return (
    <div className="relative">
      <div className="mb-6 flex justify-end gap-2">
        <button type="button" onClick={() => scrollBy(-1)} disabled={atStart} className={arrow} aria-label="Previous products">
          <ArrowLeft className="h-5 w-5 transition-transform group-hover:-translate-x-0.5" />
        </button>
        <button type="button" onClick={() => scrollBy(1)} disabled={atEnd} className={arrow} aria-label="Next products">
          <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5" />
        </button>
      </div>

      <ul ref={track} onScroll={update} className="no-scrollbar -mx-4 flex snap-x gap-6 overflow-x-auto px-4 pb-2 sm:-mx-6 sm:px-6">
        {products.map((p, i) => {
          const onSale = p.compare_price && Number(p.compare_price) > Number(p.price);
          return (
            <li key={p.id} className="group w-[74%] shrink-0 snap-start sm:w-[46%] md:w-[31.5%] lg:w-[23.4%]" style={{ ['--d' as string]: `${Math.min(i * 0.06, 0.3)}s` }}>
              <Link href={`/products/${p.slug}`} className="block">
                <div className="card-img-zoom relative aspect-[4/5] overflow-hidden rounded-t-[999px] rounded-b-3xl bg-sand">
                  <ProductVisual product={p} />
                  {onSale && (
                    <span className="absolute left-3 top-6 rounded-full bg-wine px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-white">
                      Sale
                    </span>
                  )}
                  <div className="absolute inset-x-3 bottom-3 translate-y-16 opacity-0 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0 group-hover:opacity-100">
                    <div onClick={e => e.preventDefault()} className="rounded-2xl bg-pearl/95 p-2 shadow-lg backdrop-blur">
                      <AddToCartButton product={p} variant="full" />
                    </div>
                  </div>
                </div>
                <div className="mt-4 px-1 text-center">
                  <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-ink/45">{p.category_name || 'Jewelry'}</p>
                  <h3 className="mt-1 line-clamp-1 font-serif text-xl font-semibold transition-colors group-hover:text-wine">
                    {p.name}
                  </h3>
                  <p className="mt-1 text-sm font-bold text-wine">
                    {formatPKR(p.price)}
                    {onSale && <span className="ml-2 font-medium text-ink/40 line-through">{formatPKR(p.compare_price)}</span>}
                  </p>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}