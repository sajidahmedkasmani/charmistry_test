'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ShieldCheck, Truck, Lock } from 'lucide-react';
import { BraceletPreview } from '@/components/CharmBar/BraceletPreview';
import { formatPKR } from '@/lib/bracelet-config';
import type { CartItem } from '@/app/api/cart/route';

export default function CheckoutPage() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ name: '', email: '', phone: '', address: '' });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();

  useEffect(() => {
    fetch('/api/cart', { cache: 'no-store' })
      .then(r => r.json())
      .then(d => {
        setCart(Array.isArray(d) ? d : []);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    fetch('/api/customer/auth', { cache: 'no-store' })
      .then(async response => {
        if (!response.ok) return;
        const data = await response.json() as { customer?: { name: string; email: string } | null };
        if (data.customer) {
          setForm(current => ({
            ...current,
            name: current.name || data.customer!.name,
            email: current.email || data.customer!.email,
          }));
        }
      })
      .catch(() => {});
  }, []);

  const total = cart.reduce((s, c) => s + Number(c.total) * (c.quantity ?? 1), 0);

  const placeOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ customer: form, items: cart }),
      });
      const data = await res.json();
      if (data.ok) {
        await fetch('/api/cart', { method: 'DELETE' });
        router.push(`/order-success/${data.orderId}?email=${data.emailStatus || 'not-configured'}`);
        router.refresh();
      } else {
        setError(data.error ?? 'Order failed. Please try again.');
        setSubmitting(false);
      }
    } catch {
      setError('Network error while placing order.');
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-[#fbf8f3] min-h-screen py-10 pb-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="mb-8">
          <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#9b6c2c]">
            Cash on Delivery
          </span>
          <h1 className="font-serif text-4xl font-bold text-[#103942] mt-1">Checkout</h1>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] items-start">
          {/* Customer Details Form */}
          <form
            onSubmit={placeOrder}
            className="rounded-3xl border border-[#e7d8c9] bg-white p-6 sm:p-8 shadow-sm space-y-4"
          >
            <h2 className="font-serif text-2xl font-bold text-[#103942]">Delivery Details</h2>
            <p className="text-sm text-[#6f575c]">
              Checking out as a guest is always available.{' '}
              <Link href="/account" className="font-bold text-[#103942] hover:underline">Sign in or create an account</Link>
              {' '}to prefill your name and email.
            </p>

            <div>
              <label className="block text-xs font-bold text-[#5c4348] mb-1.5">Full Name *</label>
              <input
                required
                placeholder="e.g. Ayesha Khan"
                value={form.name}
                onChange={e => setForm({ ...form, name: e.target.value })}
                className="w-full p-3.5 rounded-2xl border border-[#e3d3c3] bg-[#fcfaf7] text-sm focus:outline-none focus:border-[#103942]"
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-[#5c4348] mb-1.5">Email Address *</label>
                <input
                  required
                  type="email"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={e => setForm({ ...form, email: e.target.value })}
                  className="w-full p-3.5 rounded-2xl border border-[#e3d3c3] bg-[#fcfaf7] text-sm focus:outline-none focus:border-[#103942]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#5c4348] mb-1.5">Phone / WhatsApp *</label>
                <input
                  required
                  placeholder="03XX-XXXXXXX"
                  value={form.phone}
                  onChange={e => setForm({ ...form, phone: e.target.value })}
                  className="w-full p-3.5 rounded-2xl border border-[#e3d3c3] bg-[#fcfaf7] text-sm focus:outline-none focus:border-[#103942]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#5c4348] mb-1.5">
                Complete Shipping Address *
              </label>
              <textarea
                required
                placeholder="House #, Street, Sector/Block, City"
                value={form.address}
                onChange={e => setForm({ ...form, address: e.target.value })}
                className="w-full p-3.5 rounded-2xl border border-[#e3d3c3] bg-[#fcfaf7] text-sm focus:outline-none focus:border-[#103942]"
                rows={3}
              />
            </div>

            {error && (
              <p className="rounded-xl bg-red-50 border border-red-200 px-4 py-2.5 text-xs font-semibold text-red-700">
                {error}
              </p>
            )}

            <button
              disabled={submitting || loading || cart.length === 0}
              className="w-full py-4 rounded-full bg-[#103942] text-white font-bold text-sm shadow-lg hover:bg-[#0a2930] disabled:opacity-50 transition inline-flex items-center justify-center gap-2"
            >
              <Lock className="w-4 h-4 text-[#f7dca1]" />
              {submitting ? 'Placing Your Order…' : `Place Order (Cash on Delivery) · ${formatPKR(total)}`}
            </button>

            <div className="pt-2 flex flex-wrap gap-4 text-xs text-[#6f575c]">
              <span className="inline-flex items-center gap-1.5">
                <Truck className="w-4 h-4 text-[#9b6c2c]" /> 2–4 Working Days Delivery
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#9b6c2c]" /> Exact Custom Layout Guaranteed
              </span>
            </div>
          </form>

          {/* Order Items Preview */}
          <aside className="rounded-3xl border border-[#e7d8c9] bg-white p-6 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-serif text-2xl font-bold text-[#103942]">Your Pieces</h2>
              <Link href="/cart" className="text-xs font-bold text-[#103942] hover:underline">
                Edit Bag
              </Link>
            </div>

            {loading ? (
              <p className="text-xs text-[#6f575c]">Loading items…</p>
            ) : cart.length === 0 ? (
              <p className="text-xs text-[#6f575c]">Your bag is empty.</p>
            ) : (
              <div className="space-y-4">
                {cart.map(c => (
                  <div key={c.id} className="border-b border-[#f0e3d6] pb-4 last:border-0 last:pb-0">
                    {c.type.startsWith('custom_') && c.type !== 'custom_locket' && (
                      <div className="mb-3">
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
                      </div>
                    )}
                    <div className="flex justify-between items-start gap-2 text-sm">
                      <div>
                        <p className="font-bold text-[#103942]">{c.name}</p>
                        {c.type.startsWith('custom_') && c.type !== 'custom_locket' ? (
                          <p className="text-xs text-[#6f575c]">
                            {c.chainColor} · {c.sizeLabel || `Size ${c.size || 'M'}`} · {(c.placedCharms?.length ?? c.charms?.length ?? 0)} charms
                          </p>
                        ) : (
                          <p className="text-xs text-[#6f575c]">Qty: {c.quantity ?? 1}</p>
                        )}
                      </div>
                      <span className="font-bold text-[#103942] shrink-0">
                        {formatPKR(Number(c.total) * (c.quantity ?? 1))}
                      </span>
                    </div>
                  </div>
                ))}

                <div className="pt-3 border-t border-[#e5d5c5] flex justify-between items-baseline">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#6f575c]">
                    Total Payable (COD)
                  </span>
                  <span className="font-serif text-2xl font-bold text-[#103942]">
                    {formatPKR(total)}
                  </span>
                </div>
              </div>
            )}
          </aside>
        </div>
      </div>
    </div>
  );
}
