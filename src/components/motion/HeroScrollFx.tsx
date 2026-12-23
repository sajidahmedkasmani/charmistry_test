'use client';

import { useEffect, useRef, type ReactNode } from 'react';

// Wrap the hero in this: as you scroll, it drifts down slower than the page (parallax),
// shrinks slightly and dims, which makes the next section feel like it slides over it.
// The rest of the page must sit in a `relative z-10` wrapper (see page.tsx).
export default function HeroScrollFx({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = ref.current;
      if (!el) return;
      const p = Math.min(1, Math.max(0, window.scrollY / (window.innerHeight * 0.95)));
      el.style.transform = `translate3d(0, ${(p * 70).toFixed(1)}px, 0) scale(${(1 - p * 0.05).toFixed(4)})`;
      el.style.filter = p > 0.01 ? `brightness(${(1 - p * 0.45).toFixed(3)})` : '';
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={ref} className="relative z-0 origin-top will-change-transform">
      {children}
    </div>
  );
}
