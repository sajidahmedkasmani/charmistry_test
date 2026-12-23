'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import type { Product } from '@/lib/types';
import { formatPKR } from '@/lib/bracelet-config';
import ProductVisual from '@/components/ProductVisual';
import AddToCartButton from '@/components/AddToCartButton';
import WishlistButton from '@/components/WishlistButton';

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
    'group grid h-11 w-11 place-items-center rounded-full border border-[#103942]/20 bg-[#faf6f0] text-[#103942] transition-all duration-300 hover:border-[#103942] hover:bg-[#103942] hover:text-[#efd0a1] disabled:pointer-events-none disabled:opacity-25';

  return (
    <div className="relative">
      <div className="mb-6 flex justify-end gap-2">
        <button type="button" onClick={() => scrollBy(-1)} disabled={atStart} className={arrow} aria-label="Previous products">
          <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
        </button>
        <button type="button" onClick={() => scrollBy(1)} disabled={atEnd} className={arrow} aria-label="Next products">
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </button>
      </div>

      <ul ref={track} onScroll={update} className="no-scrollbar -mx-4 flex snap-x gap-6 overflow-x-auto px-4 pb-2 sm:-mx-6 sm:px-6">
        {products.map((p, i) => {
          const onSale = p.compare_price && Number(p.compare_price) > Number(p.price);
          return (
            <li
              key={p.id}
              className="group w-[74%] shrink-0 snap-start sm:w-[46%] md:w-[31.5%] lg:w-[23.4%]"
              style={{ ['--d' as string]: `${Math.min(i * 0.06, 0.3)}s` }}
            >
              <div>
                <div className="card-img-zoom relative aspect-4/5 overflow-hidden rounded-3xl border border-[#103942]/10 bg-[#faf6f0] shadow-[0_14px_34px_-24px_rgba(16,57,66,0.28)]">
                  <Link href={`/shop/${p.slug}`} className="absolute inset-0 z-0" aria-label={`View ${p.name}`}>
                    <ProductVisual product={p} />
                  </Link>
                  {onSale && (
                    <span className="absolute left-3.5 top-4 z-10 rounded-full bg-[#103942] px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-[#efd0a1]">
                      Sale
                    </span>
                  )}
                  <div className="absolute right-3.5 top-4 z-20">
                    <WishlistButton productId={p.id} compact />
                  </div>
                  <div className="absolute inset-x-3 bottom-3 z-20 translate-y-12 opacity-0 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0 group-hover:opacity-100">
                    <div className="rounded-2xl border border-[#103942]/10 bg-[#faf6f0]/95 p-2 shadow-lg backdrop-blur-md">
                      <AddToCartButton product={p} variant="full" />
                    </div>
                  </div>
                </div>
                <div className="mt-4 px-1 text-center">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#7f6037]">
                    {p.category_name || 'Jewelry'}
                  </p>
                  <Link
                    href={`/shop/${p.slug}`}
                    className="mt-1 block line-clamp-1 font-serif text-xl font-semibold text-[#103942] transition-colors group-hover:text-[#7f6037]"
                  >
                    {p.name}
                  </Link>
                  <p className="mt-1 text-sm font-semibold text-[#103942]">
                    {formatPKR(p.price)}
                    {onSale && (
                      <span className="ml-2 font-normal text-[#103942]/45 line-through">
                        {formatPKR(p.compare_price)}
                      </span>
                    )}
                  </p>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
