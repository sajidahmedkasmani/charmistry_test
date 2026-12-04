'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ShoppingBag, Check } from 'lucide-react';
import type { Product } from '@/lib/types';

export default function AddToCartButton({
  product,
  quantity = 1,
  variant = 'full',
  tone = 'light',
}: {
  product: Product;
  quantity?: number;
  variant?: 'full' | 'compact';
  tone?: 'light' | 'dark';
}) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [added, setAdded] = useState(false);

  const handleAdd = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setLoading(true);
    try {
      const res = await fetch('/api/cart', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          item: {
            type: 'product',
            productId: product.id,
            name: product.name,
            total: Number(product.price),
            quantity,
            imageUrl: product.image_url,
            material: product.material,
            plating: product.plating,
          },
        }),
      });
      if (res.ok) {
        setAdded(true);
        router.refresh();
        setTimeout(() => setAdded(false), 1800);
      }
    } finally {
      setLoading(false);
    }
  };

  if (variant === 'compact') {
    return (
      <button
        type="button"
        onClick={handleAdd}
        disabled={loading}
        className={`inline-flex items-center justify-center gap-1.5 rounded-full px-3.5 py-1.5 text-[11px] font-bold transition disabled:opacity-60 ${tone === 'dark' ? 'bg-[#e7c98f] text-[#231115] hover:bg-white' : 'bg-[#231115] text-white hover:bg-[#6d172b]'}`}
      >
        {added ? <Check className="w-3.5 h-3.5 text-[#f7dca1]" /> : <ShoppingBag className="w-3.5 h-3.5" />}
        {added ? 'Added' : loading ? '...' : 'Add'}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleAdd}
      disabled={loading}
      className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#6d172b] px-6 py-3.5 text-sm font-bold text-white shadow-lg hover:bg-[#521020] active:scale-[0.99] transition disabled:opacity-60"
    >
      {added ? <Check className="w-4 h-4 text-[#f7dca1]" /> : <ShoppingBag className="w-4 h-4" />}
      {added ? 'Added to Bag ✓' : loading ? 'Adding to Bag…' : 'Add to Shopping Bag'}
    </button>
  );
}
