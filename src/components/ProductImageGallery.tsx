'use client';

import { useState } from 'react';
import type { Product } from '@/lib/types';

function getImages(product: Pick<Product, 'image_url' | 'image_urls'>): string[] {
  let extra: unknown = product.image_urls;
  if (typeof extra === 'string') {
    try { extra = JSON.parse(extra); } catch { extra = []; }
  }
  const urls = Array.isArray(extra) ? extra.filter((url): url is string => typeof url === 'string' && url.trim().length > 0) : [];
  return Array.from(new Set([...(product.image_url ? [product.image_url] : []), ...urls])).slice(0, 3);
}

export default function ProductImageGallery({ product }: { product: Pick<Product, 'name' | 'image_url' | 'image_urls'> }) {
  const images = getImages(product);
  const [active, setActive] = useState(images[0] || '');

  if (!images.length) return <div className="grid h-full w-full place-items-center bg-[#f3e5d6] text-sm text-[#6f575c]">Product photo coming soon</div>;
  const current = images.includes(active) ? active : images[0];
  return <div className="flex h-full flex-col">
    <div className="min-h-0 flex-1 overflow-hidden">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={current} alt={product.name} className="h-full w-full object-cover" />
    </div>
    {images.length > 1 && <div className="flex gap-2 border-t border-[#eee2d6] bg-white p-3">
      {images.map((url, index) => <button key={`${url}-${index}`} type="button" onClick={() => setActive(url)} aria-label={`Show product image ${index + 1}`} aria-pressed={current === url} className={`h-16 w-16 overflow-hidden rounded-xl border-2 ${current === url ? 'border-[#103942]' : 'border-transparent'}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={url} alt="" className="h-full w-full object-cover" />
      </button>)}
    </div>}
  </div>;
}
