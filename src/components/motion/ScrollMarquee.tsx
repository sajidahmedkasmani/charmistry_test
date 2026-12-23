'use client';

import { useEffect, useRef } from 'react';

function Star() {
  return (
    <svg viewBox="0 0 24 24" className="mx-6 h-6 w-6 shrink-0 text-[color:var(--mo-gold)] sm:mx-10 sm:h-8 sm:w-8" aria-hidden="true">
      <path d="M12 0 L15 9 L24 12 L15 15 L12 24 L9 15 L0 12 L9 9 Z" fill="currentColor" />
    </svg>
  );
}

// Two oversized text rows moving in opposite directions. They speed up and skew with scroll velocity.
export default function ScrollMarquee({ items }: { items: string[] }) {
  const rows = [useRef<HTMLDivElement>(null), useRef<HTMLDivElement>(null)];
  const wrap = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;

    let raf = 0, last = window.scrollY, vel = 0, visible = false;
    const x = [0, 0];

    const tick = () => {
      const cur = window.scrollY;
      vel += (cur - last - vel) * 0.12;
      last = cur;
      const boost = Math.min(Math.abs(vel), 70) * 0.14;
      const skew = Math.max(-9, Math.min(9, -vel * 0.16));

      rows.forEach((r, i) => {
        const el = r.current;
        if (!el) return;
        const half = el.scrollWidth / 2;
        const dir = i === 0 ? -1 : 1;
        if (i === 1 && x[1] === 0) x[1] = -half;
        x[i] += dir * (0.7 + boost);
        if (dir < 0 && x[i] <= -half) x[i] += half;
        if (dir > 0 && x[i] >= 0) x[i] -= half;
        el.style.transform = `translate3d(${x[i].toFixed(1)}px,0,0) skewX(${skew.toFixed(2)}deg)`;
      });
      raf = visible ? requestAnimationFrame(tick) : 0;
    };

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !raf) {
        last = window.scrollY;
        raf = requestAnimationFrame(tick);
      }
    });
    if (wrap.current) io.observe(wrap.current);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  const row = (outline: boolean, hidden: boolean) => (
    <div className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {items.map(t => (
        <span key={t} className="flex items-center">
          <span
            className={`whitespace-nowrap font-editorial text-[clamp(3.2rem,9vw,8rem)] leading-[1.05] ${
              outline ? 'mo-outline-dark' : 'text-[color:var(--mo-espresso)]'
            }`}
          >
            {t}
          </span>
          <Star />
        </span>
      ))}
    </div>
  );

  return (
    <div ref={wrap} className="overflow-hidden py-8 sm:py-12" aria-label={items.join(', ')} role="img">
      <div ref={rows[0]} className="flex w-max will-change-transform">
        {row(false, false)}
        {row(false, true)}
      </div>
      <div ref={rows[1]} className="mt-2 flex w-max will-change-transform sm:mt-4">
        {row(true, true)}
        {row(true, true)}
      </div>
    </div>
  );
}
