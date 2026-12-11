'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Heart } from 'lucide-react';

let wishlistIdsRequest: Promise<Set<number> | 'signed-out' | null> | null = null;
let wishlistIdsPathname = '';

export default function WishlistButton({ productId, compact = false }: { productId: number; compact?: boolean }) {
  const pathname = usePathname();
  const [saved, setSaved] = useState(false);
  const [busy, setBusy] = useState(false);
  const [signedOut, setSignedOut] = useState(false);

  useEffect(() => {
    let active = true;
    setSaved(false);
    setSignedOut(false);
    if (wishlistIdsPathname !== pathname) {
      wishlistIdsPathname = pathname;
      wishlistIdsRequest = null;
    }
    wishlistIdsRequest ??= fetch('/api/customer/wishlist', { cache: 'no-store' })
      .then(async response => response.status === 401 ? 'signed-out' as const : response.ok ? (await response.json() as { items?: { id: number }[] }).items?.map(item => item.id) ?? [] : null)
      .then(ids => ids === 'signed-out' || ids === null ? ids : new Set(ids))
      .catch(() => null);
    wishlistIdsRequest
      .then(ids => { if (active) { if (ids === 'signed-out') setSignedOut(true); else if (ids) setSaved(ids.has(productId)); } })
      .catch(() => {});
    return () => { active = false; };
  }, [pathname, productId]);

  async function toggle() {
    if (busy) return;
    setBusy(true);
    try {
      const response = await fetch('/api/customer/wishlist', { method: saved ? 'DELETE' : 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ productId }) });
      if (response.status === 401) setSignedOut(true);
      else if (response.ok) {
        const nextSaved = !saved;
        setSaved(nextSaved);
        const currentIds = await wishlistIdsRequest;
        const nextIds = currentIds instanceof Set ? new Set(currentIds) : new Set<number>();
        if (nextSaved) nextIds.add(productId); else nextIds.delete(productId);
        wishlistIdsRequest = Promise.resolve(nextIds);
      }
    } catch { /* Keep the current state if the request cannot reach the server. */ }
    finally { setBusy(false); }
  }

  if (signedOut) return <Link href="/account" aria-label="Sign in to save this item" title="Sign in to save this item" className={compact ? 'grid h-10 w-10 place-items-center rounded-full bg-pearl text-wine shadow-sm' : 'inline-flex items-center gap-2 rounded-full border border-wine/25 px-4 py-2 text-sm font-semibold text-wine hover:bg-wine/5'}><Heart className="h-4 w-4" />{!compact && 'Sign in to save'}</Link>;
  return <button type="button" onClick={toggle} disabled={busy} aria-pressed={saved} aria-label={saved ? 'Remove from wishlist' : 'Add to wishlist'} title={saved ? 'Remove from wishlist' : 'Add to wishlist'} className={compact ? 'grid h-10 w-10 place-items-center rounded-full bg-pearl text-wine shadow-sm transition hover:scale-105 disabled:opacity-50' : 'inline-flex items-center gap-2 rounded-full border border-wine/25 px-4 py-2 text-sm font-semibold text-wine transition hover:bg-wine/5 disabled:opacity-50'}><Heart className={`h-4 w-4 ${saved ? 'fill-current' : ''}`} />{!compact && (saved ? 'Saved to wishlist' : 'Save to wishlist')}</button>;
}
