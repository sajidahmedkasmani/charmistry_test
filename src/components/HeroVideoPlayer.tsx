'use client';

import { useRef, useState } from 'react';

type Video = { id: number; url: string };

export default function HeroVideoPlayer({ videos }: { videos: Video[] }) {
  const [index, setIndex] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);
  if (!videos.length) return null;
  const current = videos[index % videos.length];

  return (
    <div className="relative aspect-[4/5] sm:aspect-[5/4] lg:aspect-[4/5] overflow-hidden rounded-[28px] bg-[#231115]">
      <video
        ref={videoRef}
        key={current.id}
        src={current.url}
        autoPlay
        muted
        playsInline
        loop={videos.length === 1}
        preload="metadata"
        onEnded={() => {
          if (videos.length > 1) setIndex(value => (value + 1) % videos.length);
        }}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#1b0d10]/55 via-transparent to-transparent" />
      <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-3 text-white">
        <div>
          <p className="text-[10px] uppercase tracking-[0.24em] text-[#f7dca1]">Inside the studio</p>
          <p className="mt-1 font-serif text-2xl">Made to be yours.</p>
        </div>
        {videos.length > 1 && (
          <span className="rounded-full border border-white/30 bg-black/20 px-3 py-1.5 text-[10px] backdrop-blur-sm">
            {index + 1} / {videos.length}
          </span>
        )}
      </div>
    </div>
  );
}
