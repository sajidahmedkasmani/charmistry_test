'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Trash2, Sparkles, ShoppingBag, ArrowRight, Minus, Plus } from 'lucide-react';
import { BraceletPreview } from '@/components/CharmBar/BraceletPreview';
import { CharmSvg } from '@/lib/charms-svg';
import { formatPKR } from '@/lib/bracelet-config';
import type { CartItem } from '@/app/api/cart/route';

export default function CartPage() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  const load = () =>
    fetch('/api/cart', { cache: 'no-store' })
      .then(r => r.json())
      .then(d => {
        setCart(Array.isArray(d) ? d : []);
        setLoading(false);
      });

  useEffect(() => {
    load();
  }, []);

  const remove = async (id: string) => {
    await fetch(`/api/cart?id=${id}`, { method: 'DELETE' });
    await load();
    router.refresh();
  };

  const updateQty = async (id: string, qty: number) => {
    await fetch('/api/cart', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, quantity: qty }),
    });
    await load();
    router.refresh();
  };

  const total = cart.reduce((s, c) => s + Number(c.total) * (c.quantity ?? 1), 0);

  return (
    <div className="bg-[#fbf8f3] min-h-screen py-10 pb-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#9b6c2c]">
              Charm &amp; Chain
            </span>
            <h1 className="font-serif text-4xl font-bold text-[#103942] mt-1">Your Shopping Bag</h1>
          </div>
          <Link href="/charm-bar" className="text-xs font-bold text-[#103942] hover:underline">
            + Design Another Bracelet
          </Link>
        </div>

        {loading ? (
          <div className="rounded-3xl border border-[#e7d8c9] bg-white p-12 text-center text-sm text-[#6f575c]">
            Loading your bag…
          </div>
        ) : cart.length === 0 ? (
          <div className="rounded-3xl border border-[#e7d8c9] bg-white p-12 text-center space-y-4">
            <div className="w-14 h-14 mx-auto rounded-full bg-[#faf2e8] text-[#103942] grid place-items-center">
              <ShoppingBag className="w-6 h-6" />
            </div>
            <h2 className="font-serif text-2xl font-bold text-[#103942]">Your bag is empty</h2>
            <p className="text-sm text-[#6f575c] max-w-md mx-auto">
              Start by crafting a custom bracelet in the Charm Bar or exploring our ready-to-wear jewelry.
            </p>
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <Link
                href="/charm-bar"
                className="inline-flex items-center gap-2 rounded-full bg-[#103942] px-6 py-3 text-xs font-bold text-white hover:bg-[#0a2930] transition"
              >
                <Sparkles className="w-4 h-4 text-[#f7dca1]" /> Build a Bracelet
              </Link>
              <Link
                href="/products"
                className="inline-flex items-center gap-2 rounded-full border border-[#d6c2ae] bg-white px-6 py-3 text-xs font-bold text-[#103942] hover:border-[#103942] transition"
              >
                Shop Jewelry
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid gap-8 lg:grid-cols-[1fr_340px] items-start">
            <div className="space-y-4">
              {cart.map(c => (
                <div
                  key={c.id}
                  className="rounded-3xl border border-[#e7d8c9] bg-white p-5 shadow-sm"
                >
                  {c.type.startsWith('custom_') && c.type !== 'custom_locket' ? (
                    <div className="grid sm:grid-cols-[190px_1fr] gap-5 items-center">
                      <BraceletPreview
                        variant={c.jewelryType || (c.type === 'custom_necklace' ? 'necklace' : 'bracelet')}
                        colorHex={c.chainColorHex || '#d4af37'}
                        designStyle={c.chainDesign || 'cable'}
                        imageUrl={c.chainImageUrl}
                        size={c.size || 'M'}
                        placedCharms={c.placedCharms}
                        charmKeys={c.charms}
                        compact
                      />
                      <div className="space-y-2.5">
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <span className="inline-flex items-center gap-1 rounded-full bg-[#103942]/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#103942]">
                              {`Custom ${(c.jewelryType || (c.type === 'custom_necklace' ? 'necklace' : 'bracelet')).replaceAll('_', ' ')}`}
                            </span>
                            <h2 className="font-serif text-xl font-bold text-[#103942] mt-1">
                              {c.chainName || c.name}
                            </h2>
                            <p className="text-xs text-[#6f575c]">
                              Finish: <strong className="text-[#103942]">{c.chainColor || 'Standard'}</strong> · Design:{' '}
                              <strong className="text-[#103942] capitalize">{c.chainDesign || 'cable'}</strong> · Size:{' '}
                              <strong className="text-[#103942]">{c.sizeLabel || c.size || 'M'}</strong>
                            </p>
                          </div>
                          <span className="font-bold text-base text-[#103942] shrink-0">
                            {formatPKR(c.total)}
                          </span>
                        </div>

                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {(c.placedCharms && c.placedCharms.length > 0
                            ? c.placedCharms
                            : (c.charms ?? []).map(k => ({ svg_key: k, name: k, emoji: null }))
                          ).map((ch, idx) => (
                            <span
                              key={`${ch.svg_key}-${idx}`}
                              className="inline-flex items-center gap-1 rounded-full border border-[#ead9c8] bg-[#fcf8f3] px-2.5 py-1 text-[11px] font-medium text-[#3d2329]"
                            >
                              <span className="text-base leading-none">
                                <CharmSvg
                                  id={ch.svg_key}
                                  emoji={ch.emoji}
                                  bailColor={c.chainColorHex || '#d4af37'}
                                />
                              </span>
                              <span>{ch.name}</span>
                            </span>
                          ))}
                        </div>

                        <div className="pt-2 flex justify-end">
                          <button
                            type="button"
                            onClick={() => remove(c.id)}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-red-700 hover:underline"
                          >
                            <Trash2 className="w-3.5 h-3.5" /> Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <h2 className="font-serif text-xl font-bold text-[#103942]">{c.name}</h2>
                        {(c.material || c.plating) && (
                          <p className="text-xs text-[#6f575c] mt-0.5">
                            {[c.material, c.plating].filter(Boolean).join(' · ')}
                          </p>
                        )}
                        <div className="mt-3 inline-flex items-center rounded-full border border-[#e3d3c3]">
                          <button
                            type="button"
                            onClick={() => updateQty(c.id, (c.quantity ?? 1) - 1)}
                            className="p-1.5 text-[#103942] hover:text-[#103942]"
                            aria-label="Decrease"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="px-3 text-xs font-bold">{c.quantity ?? 1}</span>
                          <button
                            type="button"
                            onClick={() => updateQty(c.id, (c.quantity ?? 1) + 1)}
                            className="p-1.5 text-[#103942] hover:text-[#103942]"
                            aria-label="Increase"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                      <div className="text-right space-y-2">
                        <div className="font-bold text-base text-[#103942]">
                          {formatPKR(Number(c.total) * (c.quantity ?? 1))}
                        </div>
                        <button
                          type="button"
                          onClick={() => remove(c.id)}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-red-700 hover:underline"
                        >
                          <Trash2 className="w-3.5 h-3.5" /> Remove
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Summary */}
            <aside className="rounded-3xl bg-[#103942] text-white p-6 shadow-xl space-y-4">
              <h2 className="font-serif text-2xl font-bold">Order Summary</h2>
              <div className="space-y-2 text-sm border-y border-white/15 py-4">
                <div className="flex justify-between text-white/80">
                  <span>Items ({cart.reduce((s, i) => s + (i.quantity ?? 1), 0)})</span>
                  <span>{formatPKR(total)}</span>
                </div>
                <div className="flex justify-between text-white/80">
                  <span>Velvet Gift Box</span>
                  <span className="text-[#f7dca1] font-semibold">Included</span>
                </div>
                <div className="flex justify-between text-white/80">
                  <span>Shipping (COD)</span>
                  <span className="text-[#f7dca1] font-semibold">Free</span>
                </div>
              </div>
              <div className="flex justify-between items-baseline">
                <span className="text-xs uppercase tracking-widest text-white/70">Total</span>
                <span className="font-serif text-3xl font-bold text-[#f7dca1]">{formatPKR(total)}</span>
              </div>
              <button
                type="button"
                onClick={() => router.push('/checkout')}
                className="w-full py-3.5 rounded-full bg-gradient-to-r from-[#e5c27b] via-[#f2d699] to-[#d4af37] text-[#103942] font-bold text-sm inline-flex items-center justify-center gap-2 hover:brightness-105 transition"
              >
                Proceed to Checkout <ArrowRight className="w-4 h-4" />
              </button>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}
