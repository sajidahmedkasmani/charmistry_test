'use client';

import { useRef, type CSSProperties, type ReactNode } from 'react';
import { GoldRing, Pearl, GoldHeart, GoldStar, Hoop } from './Decor';

const par = (d: number): CSSProperties => ({
  transform: `translate3d(calc(var(--mx, 0) * ${d}px), calc(var(--my, 0) * ${d}px), 0)`,
  transition: 'transform 0.4s ease-out',
});
const fl = (t: number, r: number, dl = 0) => ({ ['--t' as string]: `${t}s`, ['--r' as string]: `${r}deg`, ['--dl' as string]: `${dl}s` });

// Text-only hero: animated dark backdrop with floating gold jewelry that reacts to the mouse.
export default function HeroStage({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  const raf = useRef(0);

  return (
    <section
      ref={ref}
      onPointerMove={e => {
        if (e.pointerType !== 'mouse') return;
        cancelAnimationFrame(raf.current);
        raf.current = requestAnimationFrame(() => {
          const el = ref.current;
          if (!el) return;
          const r = el.getBoundingClientRect();
          el.style.setProperty('--mx', ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
          el.style.setProperty('--my', ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
        });
      }}
      className="on-dark grain relative isolate -mt-[100px] flex min-h-[100svh] items-end overflow-hidden bg-night pt-[100px] text-white"
    >
      {/* aurora backdrop */}
      <div aria-hidden="true" className="absolute inset-0 -z-20">
        <div className="aurora absolute -left-[12%] -top-[22%] h-[62vw] w-[62vw] rounded-full bg-[#8c1c3a] opacity-70 blur-[120px]" />
        <div className="aurora absolute -right-[10%] top-[8%] h-[44vw] w-[44vw] rounded-full bg-[#c28a2c] opacity-30 blur-[110px]" style={{ animationDelay: '-6s' }} />
        <div className="aurora absolute bottom-[-24%] left-[28%] h-[50vw] w-[50vw] rounded-full bg-[#4a1536] opacity-80 blur-[120px]" style={{ animationDelay: '-11s' }} />
      </div>

      {/* floating jewelry */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute right-[3%] top-[17%] w-28 sm:w-40 lg:right-[9%] lg:w-64" style={par(-34)}>
          <div className="floaty drop-shadow-[0_30px_40px_rgba(0,0,0,0.5)]" style={fl(9, -10)}><GoldRing /></div>
        </div>
        <div className="absolute right-[26%] top-[27%] hidden w-16 lg:block xl:w-24" style={par(26)}>
          <div className="floaty drop-shadow-[0_20px_26px_rgba(0,0,0,0.5)]" style={fl(7, 0, -2)}><Pearl /></div>
        </div>
        <div className="absolute right-[2%] top-[52%] w-20 sm:w-28 lg:right-[6%] lg:w-40" style={par(-18)}>
          <div className="floaty drop-shadow-[0_24px_30px_rgba(0,0,0,0.5)]" style={fl(10, 12, -4)}><GoldHeart /></div>
        </div>
        <div className="absolute right-[30%] top-[62%] hidden w-14 md:block lg:w-20" style={par(34)}>
          <div className="floaty drop-shadow-[0_18px_22px_rgba(0,0,0,0.5)]" style={fl(6.5, -14, -1)}><GoldStar /></div>
        </div>
        <div className="absolute right-[44%] top-[14%] hidden w-24 xl:block" style={par(-12)}>
          <div className="floaty opacity-70 blur-[1.5px]" style={fl(12, 6, -5)}><Hoop /></div>
        </div>
      </div>

      <div className="relative mx-auto w-full max-w-7xl px-4 pb-20 pt-32 sm:px-6 sm:pb-24">{children}</div>
    </section>
  );
}
