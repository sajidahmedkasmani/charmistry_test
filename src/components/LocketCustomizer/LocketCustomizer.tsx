'use client';

import { useMemo, useState } from 'react';
import { Check, ShoppingBag, Sparkles } from 'lucide-react';
import { useRouter } from 'next/navigation';

type PendantId = 'round' | 'heart' | 'oval' | 'bar';
type FinishId = 'gold' | 'silver' | 'rose-gold';
type ChainId = 'cable' | 'rope' | 'box';
type FontId = 'serif' | 'script' | 'modern';

const PENDANTS: { id: PendantId; name: string; description: string; price: number }[] = [
  { id: 'round', name: 'Classic Round', description: 'A timeless round pendant', price: 2500 },
  { id: 'heart', name: 'Heart Pendant', description: 'A personal heart-shaped keepsake', price: 2800 },
  { id: 'oval', name: 'Oval Pendant', description: 'A refined oval silhouette', price: 2700 },
  { id: 'bar', name: 'Bar Pendant', description: 'A clean, modern profile', price: 2600 },
];

const FINISHES: { id: FinishId; name: string; hex: string; extra: number }[] = [
  { id: 'gold', name: 'Gold', hex: '#c99a3b', extra: 0 },
  { id: 'silver', name: 'Silver', hex: '#b9bec5', extra: 0 },
  { id: 'rose-gold', name: 'Rose Gold', hex: '#c98778', extra: 200 },
];

const CHAINS: { id: ChainId; name: string; extra: number }[] = [
  { id: 'cable', name: 'Cable Chain', extra: 0 },
  { id: 'rope', name: 'Rope Chain', extra: 350 },
  { id: 'box', name: 'Box Chain', extra: 250 },
];

const FONTS: { id: FontId; name: string; css: string }[] = [
  { id: 'serif', name: 'Elegant', css: 'Georgia, serif' },
  { id: 'script', name: 'Script', css: 'cursive' },
  { id: 'modern', name: 'Modern', css: 'Arial, sans-serif' },
];

const money = (value: number) => `Rs. ${value.toLocaleString('en-PK')}`;

function PendantArtwork({ pendant, finish, engraving, font }: {
  pendant: PendantId; finish: FinishId; engraving: string; font: FontId;
}) {
  const color = FINISHES.find(x => x.id === finish)?.hex ?? '#c99a3b';
  const fontFamily = FONTS.find(x => x.id === font)?.css ?? 'Georgia, serif';
  return (
    <svg viewBox="0 0 420 360" role="img" aria-label={`${pendant} personalized locket preview`} className="h-full w-full">
      <defs>
        <linearGradient id="metal" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff4c9" />
          <stop offset=".28" stopColor={color} />
          <stop offset=".58" stopColor="#fff0bd" />
          <stop offset="1" stopColor={color} />
        </linearGradient>
        <filter id="shadow"><feDropShadow dx="0" dy="7" stdDeviation="7" floodColor="#103942" floodOpacity=".22" /></filter>
      </defs>
      <path d="M210 18 C210 85 210 92 210 124" stroke={color} strokeWidth="3" fill="none" />
      <path d="M196 18 Q210 5 224 18 L210 35 Z" fill="url(#metal)" stroke={color} />
      <path d="M210 34 C170 70 150 92 132 126 C114 159 111 192 121 222" stroke={color} strokeWidth="2.4" fill="none" opacity=".85"/>
      <path d="M210 34 C250 70 270 92 288 126 C306 159 309 192 299 222" stroke={color} strokeWidth="2.4" fill="none" opacity=".85"/>
      {Array.from({ length: 9 }).map((_, i) => (
        <ellipse key={i} cx="210" cy={42 + i * 8} rx="4.5" ry="7" fill="none" stroke={color} strokeWidth="2" />
      ))}
      <g filter="url(#shadow)">
        {pendant === 'round' && <circle cx="210" cy="218" r="76" fill="url(#metal)" stroke={color} strokeWidth="3" />}
        {pendant === 'oval' && <ellipse cx="210" cy="218" rx="62" ry="83" fill="url(#metal)" stroke={color} strokeWidth="3" />}
        {pendant === 'heart' && <path d="M210 286 C194 272 130 228 130 184 C130 137 185 124 210 164 C235 124 290 137 290 184 C290 228 226 272 210 286Z" fill="url(#metal)" stroke={color} strokeWidth="3" />}
        {pendant === 'bar' && <rect x="151" y="163" width="118" height="110" rx="12" fill="url(#metal)" stroke={color} strokeWidth="3" />}
        <text x="210" y={pendant === 'bar' ? 222 : 230} textAnchor="middle" dominantBaseline="middle"
          fill="#5b3c25" fontSize={engraving.length > 8 ? 16 : 22} fontFamily={fontFamily} fontWeight="500">
          {engraving.trim() || 'Your Name'}
        </text>
      </g>
      <text x="210" y="335" textAnchor="middle" fill="#8b6a55" fontSize="10" letterSpacing="3">LIVE PREVIEW</text>
    </svg>
  );
}

export default function LocketCustomizer() {
  const router = useRouter();
  const [pendant, setPendant] = useState<PendantId>('round');
  const [finish, setFinish] = useState<FinishId>('gold');
  const [engraving, setEngraving] = useState('');
  const [font, setFont] = useState<FontId>('serif');
  const [chain, setChain] = useState<ChainId>('cable');
  const [adding, setAdding] = useState(false);
  const [notice, setNotice] = useState('');
  const [added, setAdded] = useState(false);

  const selectedPendant = PENDANTS.find(x => x.id === pendant)!;
  const selectedFinish = FINISHES.find(x => x.id === finish)!;
  const selectedChain = CHAINS.find(x => x.id === chain)!;
  const total = useMemo(() => selectedPendant.price + selectedFinish.extra + selectedChain.extra, [selectedPendant, selectedFinish, selectedChain]);

  const addToCart = async () => {
    if (!engraving.trim()) {
      setNotice('Please enter the engraving text first.');
      return;
    }
    setAdding(true);
    setNotice('');
    try {
      const res = await fetch('/api/cart', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          item: {
            type: 'custom_locket',
            name: `Custom ${selectedPendant.name} Locket`,
            total,
            pendantType: selectedPendant.name,
            finish: selectedFinish.name,
            finishHex: selectedFinish.hex,
            engraving: engraving.trim(),
            engravingFont: FONTS.find(x => x.id === font)?.name,
            chainStyle: selectedChain.name,
          },
        }),
      });
      if (!res.ok) throw new Error('Cart request failed');
      setAdded(true);
      setNotice('Your custom locket has been added to the bag.');
      router.refresh();
    } catch {
      setNotice('Could not add the locket. Please try again.');
    } finally {
      setAdding(false);
    }
  };

  return (
    <div className="space-y-6 pb-10">
      <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(360px,1.1fr)_320px]">
        <section className="order-1 space-y-4 rounded-3xl border border-[#ead9cb] bg-white p-4 shadow-sm sm:p-5">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[.2em] text-[#9b6c2c]">Step 01 · Choose</p>
            <h2 className="mt-1 font-serif text-2xl font-semibold text-[#103942]">Choose Your Locket</h2>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {PENDANTS.map(item => (
              <button key={item.id} type="button" onClick={() => setPendant(item.id)}
                className={`rounded-2xl border p-3 text-left transition ${pendant === item.id ? 'border-[#103942] bg-[#fdf5f5] ring-2 ring-[#103942]/10' : 'border-[#eee1d4] hover:border-[#c9a36c]'}`}>
                <span className="mb-2 flex h-20 items-center justify-center rounded-xl bg-[#f8f0e7]">
                  <span className="text-4xl" style={{ color: selectedFinish.hex }}>
                    {item.id === 'heart' ? '♡' : item.id === 'bar' ? '▰' : item.id === 'oval' ? '◉' : '●'}
                  </span>
                </span>
                <span className="block text-sm font-semibold text-[#103942]">{item.name}</span>
                <span className="mt-1 block text-xs text-[#806b65]">{money(item.price)}</span>
                {pendant === item.id && <span className="mt-2 inline-flex items-center gap-1 text-[11px] font-bold text-[#103942]"><Check className="h-3 w-3" /> Selected</span>}
              </button>
            ))}
          </div>

          <div className="border-t border-[#f0e5dc] pt-4">
            <p className="text-[11px] font-bold uppercase tracking-[.2em] text-[#9b6c2c]">Step 02 · Finish</p>
            <h3 className="mt-1 font-serif text-xl font-semibold text-[#103942]">Choose Your Finish</h3>
            <div className="mt-3 grid grid-cols-3 gap-2">
              {FINISHES.map(item => (
                <button key={item.id} type="button" onClick={() => setFinish(item.id)}
                  className={`rounded-xl border p-2 text-center ${finish === item.id ? 'border-[#103942] bg-[#fdf5f5]' : 'border-[#eee1d4]'}`}>
                  <span className="mx-auto mb-2 block h-7 w-7 rounded-full border border-black/10 shadow-inner" style={{ background: `linear-gradient(135deg,#fff,${item.hex},#fff)` }} />
                  <span className="block text-xs font-semibold text-[#38252a]">{item.name}</span>
                  {item.extra > 0 && <span className="block text-[10px] text-[#8b6a55]">+{money(item.extra)}</span>}
                </button>
              ))}
            </div>
          </div>

          <div className="border-t border-[#f0e5dc] pt-4">
            <p className="text-[11px] font-bold uppercase tracking-[.2em] text-[#9b6c2c]">Step 03 · Personalize</p>
            <h3 className="mt-1 font-serif text-xl font-semibold text-[#103942]">Add Your Engraving</h3>
            <label htmlFor="locket-engraving" className="mt-3 block text-xs font-semibold text-[#6f575c]">Name, initials or short message (max 12 characters)</label>
            <input id="locket-engraving" value={engraving} maxLength={12} onChange={e => setEngraving(e.target.value)}
              placeholder="e.g. Sajid" className="mt-2 w-full rounded-xl border border-[#e6d6c6] bg-[#fffcf9] px-3 py-3 text-sm text-[#103942] outline-none focus:border-[#8a233b]" />
            <div className="mt-3 grid grid-cols-3 gap-2">
              {FONTS.map(item => (
                <button key={item.id} type="button" onClick={() => setFont(item.id)}
                  className={`rounded-xl border px-2 py-2 text-xs ${font === item.id ? 'border-[#103942] bg-[#fdf5f5] font-bold text-[#103942]' : 'border-[#eee1d4] text-[#604c4f]'}`}>
                  {item.name}
                </button>
              ))}
            </div>
          </div>

          <div className="border-t border-[#f0e5dc] pt-4">
            <p className="text-[11px] font-bold uppercase tracking-[.2em] text-[#9b6c2c]">Step 04 · Complete</p>
            <h3 className="mt-1 font-serif text-xl font-semibold text-[#103942]">Choose Your Chain</h3>
            <div className="mt-3 space-y-2">
              {CHAINS.map(item => (
                <button key={item.id} type="button" onClick={() => setChain(item.id)}
                  className={`flex w-full items-center justify-between rounded-xl border p-3 text-left ${chain === item.id ? 'border-[#103942] bg-[#fdf5f5]' : 'border-[#eee1d4]'}`}>
                  <span><span className="block text-sm font-semibold text-[#103942]">{item.name}</span><span className="text-[11px] text-[#806b65]">{item.extra ? `+${money(item.extra)}` : 'Included'}</span></span>
                  {chain === item.id && <Check className="h-4 w-4 text-[#103942]" />}
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="order-2 rounded-3xl border border-[#ead9cb] bg-white p-4 shadow-sm sm:p-5 lg:sticky lg:top-6">
          <div className="flex items-center justify-between border-b border-[#f0e5dc] pb-4">
            <div><p className="text-[11px] font-bold uppercase tracking-[.2em] text-[#9b6c2c]">Your design</p><h2 className="mt-1 font-serif text-2xl font-semibold text-[#103942]">Locket Studio</h2></div>
            <Sparkles className="h-5 w-5 text-[#b58b4c]" />
          </div>
          <div className="mt-4 aspect-[1/1] overflow-hidden rounded-2xl border border-[#ead9cb] bg-[radial-gradient(ellipse_at_50%_30%,#fffdf9,#f2e4d6)] p-2">
            <PendantArtwork pendant={pendant} finish={finish} engraving={engraving} font={font} />
          </div>
          <p className="mt-3 text-center text-xs text-[#806b65]">Your preview updates as you customize.</p>
        </section>

        <aside className="order-3 rounded-3xl bg-[#103942] p-5 text-white shadow-lg lg:sticky lg:top-6">
          <p className="text-[11px] font-bold uppercase tracking-[.2em] text-[#ffd4a4]">Order summary</p>
          <h2 className="mt-1 font-serif text-2xl font-semibold">Your Locket</h2>
          <div className="mt-5 space-y-3 border-b border-white/15 pb-4 text-sm">
            <div className="flex justify-between gap-3"><span className="text-white/70">{selectedPendant.name}</span><span>{money(selectedPendant.price)}</span></div>
            <div className="flex justify-between gap-3"><span className="text-white/70">{selectedFinish.name} finish</span><span>{selectedFinish.extra ? money(selectedFinish.extra) : 'Included'}</span></div>
            <div className="flex justify-between gap-3"><span className="text-white/70">{selectedChain.name}</span><span>{selectedChain.extra ? money(selectedChain.extra) : 'Included'}</span></div>
            <div className="flex justify-between gap-3"><span className="text-white/70">Engraving</span><span>{engraving.trim() ? 'Personalized' : 'Not added'}</span></div>
          </div>
          <div className="mt-4 flex items-end justify-between"><span className="text-xs font-bold uppercase tracking-wider text-[#ffd4a4]">Estimated total</span><strong className="font-serif text-2xl text-[#f7dca1]">{money(total)}</strong></div>
          <button type="button" onClick={addToCart} disabled={adding}
            className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#e5c27b] via-[#f2d699] to-[#d4af37] px-4 py-3.5 text-sm font-bold text-[#103942] transition hover:brightness-105 disabled:opacity-60">
            <ShoppingBag className="h-4 w-4" /> {adding ? 'Adding...' : 'Add to Bag'}
          </button>
          {added && <a href="/cart" className="mt-3 block text-center text-xs font-semibold text-[#f7dca1] underline">View bag and checkout</a>}
          {notice && <p role="status" className="mt-3 rounded-xl bg-white/10 p-3 text-xs text-white">{notice}</p>}
          <p className="mt-4 text-[10px] leading-relaxed text-white/50">Illustrative first-draft catalog and sample prices. Confirm actual products and prices before launch.</p>
        </aside>
      </div>
      <div className="rounded-2xl border border-[#ead9cb] bg-[#fffaf4] p-4 text-xs leading-relaxed text-[#765d57]">
        <strong className="text-[#103942]">Preview note:</strong> The pendant artwork is an editable illustrative preview, not a photograph or exact manufacturing mockup.
      </div>
    </div>
  );
}
