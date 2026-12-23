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
    <section className="on-dark relative isolate flex min-h-[min(84svh,780px)] items-end overflow-hidden bg-[#103942]">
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

      {/* Deep logo-green scrim keeps cream/gold typography effortless to read */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0a242a]/88 via-[#103942]/50 to-transparent" />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-2/5 bg-gradient-to-t from-[#0a242a]/75 via-[#0a242a]/25 to-transparent" />

      <div className="relative mx-auto w-full max-w-7xl px-4 pb-16 pt-28 sm:px-6 sm:pb-24">{children}</div>

      <div className="absolute bottom-6 right-4 flex items-center gap-3 sm:right-6">
        {multiple && (
          <div className="flex items-center gap-1.5">
            {sources.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setActive(i)}
                aria-label={`Play video ${i + 1}`}
                aria-current={i === active}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  i === active ? 'w-6 bg-[#efd0a1]' : 'w-1.5 bg-[#faf6f0]/45 hover:bg-[#faf6f0]/80'
                }`}
              />
            ))}
          </div>
        )}
        <button
          type="button"
          onClick={() => setPaused(p => !p)}
          aria-label={paused ? 'Play background video' : 'Pause background video'}
          className="grid h-9 w-9 place-items-center rounded-full border border-[#faf6f0]/20 bg-[#103942]/60 text-[#faf6f0] backdrop-blur-md transition hover:border-[#efd0a1]/60 hover:bg-[#103942]/85"
        >
          {paused ? <Play className="h-3.5 w-3.5 fill-current" /> : <Pause className="h-3.5 w-3.5 fill-current" />}
        </button>
      </div>
    </section>
  );
}
