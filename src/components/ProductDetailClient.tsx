'use client';

import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import AddToCartButton from './AddToCartButton';
import WishlistButton from './WishlistButton';
import type { Product } from '@/lib/types';

export default function ProductDetailClient({ product }: { product: Product }) {
  const [qty, setQty] = useState(1);

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-4">
        <span className="text-xs font-bold uppercase tracking-wider text-[#6f575c]">Quantity</span>
        <div className="inline-flex items-center rounded-full border border-[#dfd0c0] bg-white">
          <button
            type="button"
            onClick={() => setQty(q => Math.max(1, q - 1))}
            className="p-2.5 text-[#103942] hover:text-[#103942]"
            aria-label="Decrease quantity"
          >
            <Minus className="w-3.5 h-3.5" />
          </button>
          <span className="w-8 text-center text-sm font-bold">{qty}</span>
          <button
            type="button"
            onClick={() => setQty(q => q + 1)}
            className="p-2.5 text-[#103942] hover:text-[#103942]"
            aria-label="Increase quantity"
          >
            <Plus className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <AddToCartButton product={product} quantity={qty} variant="full" />
      <WishlistButton productId={product.id} />
    </div>
  );
}
