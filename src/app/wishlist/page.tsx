'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Heart, ShoppingBag, Trash2 } from 'lucide-react';
import type { Product } from '@/lib/types';
import { formatPKR } from '@/lib/bracelet-config';
import AddToCartButton from '@/components/AddToCartButton';

export default function WishlistPage() {
  const [items, setItems] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [signedOut, setSignedOut] = useState(false);
  useEffect(() => {
    fetch('/api/customer/wishlist', { cache: 'no-store' })
      .then(async response => {
        if (response.status === 401) { setSignedOut(true); return; }
        if (!response.ok) throw new Error('Could not load wishlist.');
        const data = await response.json() as { items?: Product[] };
        setItems(data.items ?? []);
      }).catch(() => {}).finally(() => setLoading(false));
  }, []);
  async function remove(productId: number) {
    const response = await fetch('/api/customer/wishlist', {
      method: 'DELETE', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ productId }),
    });
    if (response.ok) setItems(current => current.filter(item => item.id !== productId));
  }
  return <main className="min-h-[65vh] bg-pearl px-4 py-14 sm:px-6 sm:py-20"><div className="mx-auto max-w-7xl">
    <p className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.3em] text-wine"><span className="h-px w-8 bg-wine" />Your saved pieces</p>
    <h1 className="mt-4 font-serif text-4xl font-medium text-ink sm:text-5xl">My wishlist</h1>
    <p className="mt-3 text-sm text-ink/60">Keep the pieces you love close until you are ready.</p>
    {loading ? <p className="py-16 text-sm text-ink/55">Loading your wishlist...</p> : signedOut ? <div className="mt-10 rounded-3xl border border-sand bg-white p-8 text-center sm:p-12"><Heart className="mx-auto h-8 w-8 text-wine" /><h2 className="mt-4 font-serif text-2xl text-ink">Sign in to see your saved pieces</h2><Link href="/account" className="mt-6 inline-flex rounded-full bg-wine px-6 py-3 text-sm font-bold text-white">Sign in or create an account</Link></div> : items.length === 0 ? <div className="mt-10 rounded-3xl border border-sand bg-white p-8 text-center sm:p-12"><Heart className="mx-auto h-8 w-8 text-wine" /><h2 className="mt-4 font-serif text-2xl text-ink">Your wishlist is waiting</h2><p className="mt-2 text-sm text-ink/60">Tap the heart on any piece you would like to save.</p><Link href="/shop" className="mt-6 inline-flex items-center gap-2 rounded-full bg-wine px-6 py-3 text-sm font-bold text-white"><ShoppingBag className="h-4 w-4" />Explore the collection</Link></div> : <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{items.map(item => <li key={item.id} className="overflow-hidden rounded-3xl border border-sand bg-white"><Link href={'/shop/' + item.slug} className="block aspect-[4/3] bg-cream">{item.image_url && <img src={item.image_url} alt={item.name} className="h-full w-full object-cover" />}</Link><div className="space-y-4 p-5"><div className="flex items-center justify-between gap-4"><div><Link href={'/shop/' + item.slug} className="font-serif text-xl font-semibold text-ink hover:text-wine">{item.name}</Link><p className="mt-1 text-sm font-semibold text-wine">{formatPKR(Number(item.price))}</p></div><button type="button" onClick={() => remove(item.id)} aria-label={'Remove ' + item.name + ' from wishlist'} className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-sand text-wine hover:bg-blush"><Trash2 className="h-4 w-4" /></button></div><AddToCartButton product={item} variant="full" /></div></li>)}</ul>}
  </div></main>;
}
