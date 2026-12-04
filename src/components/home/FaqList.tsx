'use client';

import { useState } from 'react';
import { Plus } from 'lucide-react';

export default function FaqList({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="border-b border-ink/15">
      {items.map((f, i) => {
        const isOpen = open === i;
        return (
          <div key={f.q} className="border-t border-ink/15">
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={`faq-${i}`}
              onClick={() => setOpen(isOpen ? null : i)}
              className="group flex w-full items-center justify-between gap-6 py-6 text-left"
            >
              <span className={`font-editorial text-[clamp(1.5rem,2.6vw,2.2rem)] leading-tight transition-colors ${isOpen ? 'text-wine' : 'text-ink group-hover:text-wine'}`}>
                {f.q}
              </span>
              <span
                className={`grid h-11 w-11 shrink-0 place-items-center rounded-full border transition duration-500 ${
                  isOpen ? 'rotate-[135deg] border-wine bg-wine text-white' : 'border-ink/25 text-ink group-hover:border-wine'
                }`}
              >
                <Plus className="h-5 w-5" />
              </span>
            </button>
            <div
              id={`faq-${i}`}
              role="region"
              className={`grid transition-[grid-template-rows,opacity] duration-500 ease-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
            >
              <div className="overflow-hidden">
                <p className="max-w-2xl pb-7 text-base leading-relaxed text-ink/70">{f.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
