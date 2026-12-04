'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Pause, Play } from 'lucide-react';

// Plays the admin's hero videos one after another (cross-fading). One video simply loops.
export default function HeroVideo({ sources, children }: { sources: string[]; children: ReactNode }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const refs = useRef<(HTMLVideoElement | null)[]>([]);
  const prevActive = useRef(-1);
  const multiple = sources.length > 1;

  // Visitors who ask for reduced motion get a still frame; they can still press play.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) setPaused(true);
  }, []);

  useEffect(() => {
    refs.current.forEach((v, i) => {
      if (!v) return;
      if (i !== active) {
        v.pause();
        return;
      }
      if (prevActive.current !== active) v.currentTime = 0;
      if (paused) v.pause();
      else v.play().catch(() => {});
    });
    prevActive.current = active;
  }, [active, paused]);

  return (
    <section className="on-dark relative isolate -mt-[100px] flex min-h-[100svh] items-end overflow-hidden bg-night pt-[100px]">
      {sources.map((src, i) => (
        <video
          key={src}
          ref={el => {
            refs.current[i] = el;
          }}
          src={src}
          muted
          playsInline
          autoPlay={i === 0}
          loop={!multiple}
          preload={i === 0 ? 'auto' : 'metadata'}
          disablePictureInPicture
          aria-hidden="true"
          onEnded={() => multiple && setActive(a => (a + 1) % sources.length)}
          className={`absolute inset-0 -z-20 h-full w-full object-cover transition-opacity duration-700 ${
            i === active ? 'opacity-100' : 'opacity-0'
          }`}
        />
      ))}

      {/* keeps white text readable on any footage */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-[#12060b]/85 via-[#12060b]/45 to-[#12060b]/10" />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-gradient-to-t from-[#12060b]/75 to-transparent" />

      <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 pb-20 pt-32 sm:pb-24">{children}</div>

      <div className="absolute bottom-5 right-4 sm:right-6 flex items-center gap-3">
        {multiple && (
          <div className="flex items-center gap-1.5">
            {sources.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setActive(i)}
                aria-label={`Play video ${i + 1}`}
                aria-current={i === active}
                className={`h-1.5 rounded-full transition-all ${i === active ? 'w-6 bg-white' : 'w-1.5 bg-white/50 hover:bg-white/80'}`}
              />
            ))}
          </div>
        )}
        <button
          type="button"
          onClick={() => setPaused(p => !p)}
          aria-label={paused ? 'Play background video' : 'Pause background video'}
          className="grid h-9 w-9 place-items-center rounded-full bg-white/15 text-white backdrop-blur hover:bg-white/30 transition"
        >
          {paused ? <Play className="h-4 w-4 fill-current" /> : <Pause className="h-4 w-4 fill-current" />}
        </button>
      </div>
    </section>
  );
}
