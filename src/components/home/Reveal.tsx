'use client';

import { createElement, useEffect, useRef, type ReactNode } from 'react';

function useInView<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!('IntersectionObserver' in window)) {
      el.classList.add('in');
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.classList.add('in');
          io.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -8% 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return ref;
}

type Tag = 'div' | 'li' | 'section' | 'p' | 'span';

// Fades + slides its children in when they scroll into view.
export function Reveal({
  children,
  className = '',
  delay = 0,
  as = 'div',
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: Tag;
}) {
  const ref = useInView<HTMLElement>();
  return createElement(as, { ref, className: `rv ${className}`, style: { ['--d' as string]: `${delay}ms` } }, children);
}

// Headline whose words rise out of a mask when scrolled into view.
export function SplitText({
  text,
  as = 'h2',
  className = '',
  delay = 0,
}: {
  text: string;
  as?: 'h1' | 'h2' | 'h3' | 'p';
  className?: string;
  delay?: number;
}) {
  const ref = useInView<HTMLElement>();
  const words = text.split(' ');
  return createElement(
    as,
    { ref, className: `split ${className}`, 'aria-label': text, style: { ['--d' as string]: `${delay}ms` } },
    words.map((w, i) => (
      <span key={i} aria-hidden="true">
        <span className="w">
          <span style={{ ['--i' as string]: i }}>{w}</span>
        </span>
        {i < words.length - 1 ? ' ' : ''}
      </span>
    ))
  );
}
