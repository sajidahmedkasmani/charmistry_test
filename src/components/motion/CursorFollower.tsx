'use client';

import { useEffect, useRef } from 'react';

// Desktop-only cursor ring that follows the mouse, grows over links and shows a label
// over anything with data-cursor="Label". Touch devices and reduced-motion users never see it.
export default function CursorFollower() {
  const ring = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLElement>(null);

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fine || reduce) return;

    let x = -100, y = -100, rx = -100, ry = -100, raf = 0, shown = false;

    const loop = () => {
      rx += (x - rx) * 0.18;
      ry += (y - ry) * 0.18;
      if (ring.current) ring.current.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      raf = Math.abs(x - rx) > 0.2 || Math.abs(y - ry) > 0.2 ? requestAnimationFrame(loop) : 0;
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(loop);
    };

    const setState = (state: string, text = '') => {
      for (const el of [ring.current, dot.current]) if (el) el.dataset.state = state;
      if (label.current) label.current.textContent = text;
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      x = e.clientX;
      y = e.clientY;
      if (!shown) {
        shown = true;
        rx = x;
        ry = y;
        ring.current?.setAttribute('data-show', '');
        dot.current?.setAttribute('data-show', '');
      }
      if (dot.current) dot.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      kick();
    };

    const onOver = (e: PointerEvent) => {
      const t = e.target as HTMLElement | null;
      if (!t?.closest) return;
      const tagged = t.closest<HTMLElement>('[data-cursor]');
      const control = t.closest('button, input, textarea, select, summary, [role="button"]');
      if (tagged && !control) setState('label', tagged.dataset.cursor);
      else if (control || t.closest('a')) setState('link');
      else setState('');
    };

    const onLeave = () => {
      shown = false;
      ring.current?.removeAttribute('data-show');
      dot.current?.removeAttribute('data-show');
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerover', onOver, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerover', onOver);
      document.documentElement.removeEventListener('pointerleave', onLeave);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <div ref={ring} className="mo-cursor" aria-hidden="true">
        <i ref={label} />
      </div>
      <div ref={dot} className="mo-dot" aria-hidden="true">
        <i />
      </div>
    </>
  );
}
