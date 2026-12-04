'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { CategoryArt } from '@/components/ProductVisual';

type Item = { id: number; name: string; slug: string; count: number };
const TINTS = ['bg-[#f4d9d3]', 'bg-[#efdcbd]', 'bg-[#dcdbea]', 'bg-[#f1e3b8]'];

// Big editorial list. On desktop a preview arch follows the cursor; on mobile each row shows a small thumbnail.
export default function CategoryList({ items }: { items: Item[] }) {
  const [active, setActive] = useState<number | null>(null);
  const preview = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLUListElement>(null);

  return (
    <ul
      ref={list}
      className="relative border-b border-ink/15"
      onMouseMove={e => {
        const l = list.current;
        const p = preview.current;
        if (!l || !p) return;
        const r = l.getBoundingClientRect();
        p.style.transform = `translate3d(${e.clientX - r.left - 110}px, ${e.clientY - r.top - 150}px, 0)`;
      }}
      onMouseLeave={() => setActive(null)}
    >
      {items.map((c, i) => (
        <li key={c.id}>
          <Link
            href={`/products?category=${c.slug}`}
            onMouseEnter={() => setActive(i)}
            className="group flex items-center gap-4 border-t border-ink/15 py-5 transition-[padding] duration-500 hover:pl-3 sm:gap-8 sm:py-7 sm:hover:pl-8"
          >
            <span className="w-8 text-sm tabular-nums text-ink/40 sm:w-14">{String(i + 1).padStart(2, '0')}</span>
            <span className="flex-1 font-editorial text-[clamp(2.6rem,7.5vw,6.5rem)] leading-none text-ink transition-colors duration-300 group-hover:text-wine">
              {c.name}
            </span>
            <span className="hidden text-sm text-ink/55 sm:block">
              {c.count} piece{c.count === 1 ? '' : 's'}
            </span>
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-ink/25 text-ink transition duration-300 group-hover:-rotate-45 group-hover:border-wine group-hover:bg-wine group-hover:text-white sm:h-14 sm:w-14">
              <ArrowRight className="h-5 w-5" />
            </span>
          </Link>
        </li>
      ))}

      {/* cursor-following preview (desktop) */}
      <div
        ref={preview}
        aria-hidden="true"
        className={`pointer-events-none absolute left-0 top-0 z-10 hidden h-[300px] w-[220px] transition-opacity duration-300 lg:block ${
          active === null ? 'opacity-0' : 'opacity-100'
        }`}
        style={{ transition: 'opacity .3s, transform .18s ease-out' }}
      >
        <div className="relative h-full w-full -rotate-3">
          {items.map((c, i) => (
            <div
              key={c.id}
              className={`absolute inset-0 grid place-items-center overflow-hidden rounded-t-full rounded-b-3xl shadow-2xl transition duration-300 ${TINTS[i % TINTS.length]} ${
                active === i ? 'scale-100 opacity-100' : 'scale-90 opacity-0'
              }`}
            >
              <div className="scale-[1.9]">
                <CategoryArt slug={c.slug} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </ul>
  );
}
