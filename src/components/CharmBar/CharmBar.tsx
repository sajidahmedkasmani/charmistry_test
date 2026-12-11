'use client';

import { useEffect, useRef, useState, useCallback, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Sparkles, RotateCcw, Trash2, Check, ShoppingBag, Ruler, Wand2, AlignCenterHorizontal } from 'lucide-react';
import { CharmSvg } from '@/lib/charms-svg';
import {
  ChainLinksSvg,
  getChainGeometry,
} from './BraceletPreview';
import { formatPKR, getSizeCatalog, parseChainSizes } from '@/lib/bracelet-config';
import type { BraceletSizeCode, Charm, Chain, JewelryMode, PlacedCharmData } from '@/lib/types';

type Placed = { uid: number; id: string; a: number; fresh?: boolean };

const MAX_CHARMS = 9;

export default function CharmBar({
  charms,
  chains,
  initialChainId,
  mode = 'bracelet',
}: {
  charms: Charm[];
  chains: Chain[];
  initialChainId?: number;
  mode?: JewelryMode;
}) {
  const router = useRouter();
  const isNecklace = mode === 'necklace';
  const pieceLabel = isNecklace ? 'necklace' : 'bracelet';
  const sizeCatalog = useMemo(() => getSizeCatalog(mode), [mode]);

  const [chainId, setChainId] = useState<number | undefined>(() => {
    if (initialChainId && chains.some(c => c.id === initialChainId)) return initialChainId;
    return chains[0]?.id;
  });
  const [colorFilter, setColorFilter] = useState<string>('ALL');
  const [size, setSize] = useState<BraceletSizeCode>('M');
  const [placed, setPlaced] = useState<Placed[]>([]);
  const [total, setTotal] = useState(0);
  const [drag, setDrag] = useState<{ id: string; moved: boolean } | null>(null);
  const [ghost, setGhost] = useState<{ x: number; y: number; id: string } | null>(null);
  const [hot, setHot] = useState(false);
  const [closed, setClosed] = useState(false);
  const [toast, setToast] = useState('');
  const [adding, setAdding] = useState(false);
  const [addedSuccess, setAddedSuccess] = useState(false);

  const stageRef = useRef<HTMLDivElement>(null);
  const uidRef = useRef(0);
  const pointerStartRef = useRef<{ x: number; y: number } | null>(null);

  const selectedChain = useMemo(
    () => chains.find(c => c.id === chainId) ?? chains[0],
    [chains, chainId]
  );

  // Unique dynamic colors from DB chains
  const availableColors = useMemo(() => {
    const map = new Map<string, string>();
    for (const c of chains) {
      if (c.color_name && !map.has(c.color_name)) {
        map.set(c.color_name, c.color_hex || '#d4af37');
      }
    }
    return Array.from(map.entries()).map(([name, hex]) => ({ name, hex }));
  }, [chains]);

  const filteredChains = useMemo(() => {
    if (colorFilter === 'ALL') return chains;
    return chains.filter(c => c.color_name === colorFilter);
  }, [chains, colorFilter]);

  const availableSizes = useMemo(
    () => parseChainSizes(selectedChain?.sizes),
    [selectedChain]
  );

  // Ensure selected size stays valid when switching chains
  useEffect(() => {
    if (!availableSizes.includes(size)) {
      setSize(availableSizes[0] ?? 'M');
    }
  }, [availableSizes, size]);

  const sizeInfo = sizeCatalog[size] ?? sizeCatalog.M;
  const geom = useMemo(() => getChainGeometry(mode, sizeInfo.scale), [mode, sizeInfo.scale]);

  const chainTotal = useMemo(() => {
    if (!selectedChain) return 0;
    return Number(selectedChain.base_price ?? 0) + Number(selectedChain.extra_price ?? 0) + sizeInfo.extraPrice;
  }, [selectedChain, sizeInfo]);

  const price = useCallback(() => {
    return placed.reduce(
      (s, c) => s + Number(charms.find(x => x.svg_key === c.id)?.price ?? 0),
      chainTotal
    );
  }, [placed, charms, chainTotal]);

  useEffect(() => {
    const to = price();
    const from = total;
    const t0 = performance.now();
    let raf = 0;
    const step = (t: number) => {
      const k = Math.min(1, (t - t0) / 300);
      setTotal(Math.round(from + (to - from) * k));
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [price]);

  const showToast = useCallback((m: string) => {
    setToast(m);
    setTimeout(() => setToast(prev => (prev === m ? '' : prev)), 2200);
  }, []);

  // Helper to find next free angle around the center of the arc
  const findOpenAngle = useCallback((existing: Placed[], preferred?: number): number => {
    const { amin, amax } = geom;
    if (preferred !== undefined) {
      const offsets = [0, 0.2, -0.2, 0.4, -0.4, 0.6, -0.6, 0.85, -0.85, 1.1, -1.1];
      for (const o of offsets) {
        const t = preferred + o;
        if (t >= amin && t <= amax && existing.every(p => Math.abs(p.a - t) > 0.19)) {
          return t;
        }
      }
      return preferred;
    }
    const center = (amin + amax) / 2;
    const candidates = [center, center - 0.24, center + 0.24, center - 0.48, center + 0.48, center - 0.72, center + 0.72, center - 0.96, center + 0.96];
    for (const t of candidates) {
      if (t >= amin && t <= amax && existing.every(p => Math.abs(p.a - t) > 0.19)) {
        return t;
      }
    }
    // Fallback linear scan
    for (let t = amin; t <= amax; t += 0.12) {
      if (existing.every(p => Math.abs(p.a - t) > 0.16)) return t;
    }
    return center;
  }, [geom]);

  const addCharmByClick = useCallback(
    (svgKey: string) => {
      if (placed.length >= MAX_CHARMS) {
        showToast(`${isNecklace ? 'Necklace' : 'Bracelet'} is full — max 9 charms`);
        return;
      }
      setPlaced(prev => {
        if (prev.length >= MAX_CHARMS) return prev;
        const a = findOpenAngle(prev);
        return [...prev, { uid: ++uidRef.current, id: svgKey, a, fresh: true }];
      });
    },
    [placed.length, findOpenAngle, showToast, isNecklace]
  );

  const inStage = (clientX: number, clientY: number) => {
    const r = stageRef.current?.getBoundingClientRect();
    if (!r) return false;
    return (
      clientX >= r.left - 12 &&
      clientX <= r.right + 12 &&
      clientY >= r.top - 30 &&
      clientY <= r.bottom + 12
    );
  };

  const startDrag = (e: React.PointerEvent, id: string, moved: boolean) => {
    e.preventDefault();
    pointerStartRef.current = { x: e.clientX, y: e.clientY };
    setDrag({ id, moved });
    setGhost({ x: e.clientX, y: e.clientY, id });
  };

  useEffect(() => {
    if (!drag) return;

    const mv = (e: PointerEvent) => {
      setGhost(g => (g ? { ...g, x: e.clientX, y: e.clientY } : g));
      setHot(inStage(e.clientX, e.clientY));
    };

    const up = (e: PointerEvent) => {
      const start = pointerStartRef.current;
      const movedDist = start ? Math.hypot(e.clientX - start.x, e.clientY - start.y) : 99;
      const isIn = inStage(e.clientX, e.clientY);
      setGhost(null);
      setHot(false);

      // Click-to-add when user taps a tray charm without dragging far
      if (!drag.moved && movedDist < 8) {
        addCharmByClick(drag.id);
        setDrag(null);
        return;
      }

      if (isIn && stageRef.current) {
        if (!drag.moved && placed.length >= MAX_CHARMS) {
          showToast(`${isNecklace ? 'Necklace' : 'Bracelet'} is full — max 9 charms`);
          setDrag(null);
          return;
        }
        const r = stageRef.current.getBoundingClientRect();
        const x = ((e.clientX - r.left) / r.width) * 400;
        const y = ((e.clientY - r.top) / r.height) * 310;

        const { cx, cy, rx, ry, amin, amax } = geom;

        let a = Math.atan2((y - cy) / ry, (x - cx) / rx);
        if (a < 0) a = x < cx ? amax : amin;
        a = Math.min(amax, Math.max(amin, a));

        const finalA = findOpenAngle(placed, a);
        setPlaced(p => [...p, { uid: ++uidRef.current, id: drag.id, a: finalA, fresh: true }]);
      } else if (drag.moved) {
        showToast('Charm removed');
      }
      setDrag(null);
    };

    window.addEventListener('pointermove', mv);
    window.addEventListener('pointerup', up, { once: true });
    return () => {
      window.removeEventListener('pointermove', mv);
      window.removeEventListener('pointerup', up);
    };
  }, [drag, placed, geom, isNecklace, addCharmByClick, findOpenAngle, showToast]);

  const evenlySpace = () => {
    if (placed.length === 0) return;
    const sorted = [...placed].sort((a, b) => b.a - a.a);
    const n = sorted.length;
    const { amin, amax } = geom;
    const span = amax - amin - 0.3;
    setPlaced(
      sorted.map((item, idx) => ({
        ...item,
        a: n === 1 ? Math.PI / 2 : amax - 0.15 - (idx / (n - 1)) * span,
      }))
    );
    showToast('Charms centered & balanced ✨');
  };

  const applyPreset = (keys: string[], label: string) => {
    const validKeys = keys.filter(k => charms.some(c => c.svg_key === k));
    const chosen = validKeys.length > 0 ? validKeys : charms.slice(0, 5).map(c => c.svg_key);
    const n = chosen.length;
    const { amin, amax } = geom;
    const span = amax - amin - 0.45;
    setPlaced(
      chosen.map((k, idx) => ({
        uid: ++uidRef.current,
        id: k,
        a: n === 1 ? Math.PI / 2 : amax - 0.22 - (idx / Math.max(1, n - 1)) * span,
        fresh: true,
      }))
    );
    showToast(`Applied "${label}" preset`);
  };

  // Sort placed charms Left -> Right on the chain arc (amax -> amin)
  const sortedPlaced = useMemo(
    () => [...placed].sort((a, b) => b.a - a.a),
    [placed]
  );

  const addToCart = async () => {
    if (!selectedChain) return showToast('Please select a chain');
    if (placed.length === 0) return showToast('Add at least one charm');

    setAdding(true);
    try {
      const placedData: PlacedCharmData[] = sortedPlaced.map(c => {
        const ch = charms.find(x => x.svg_key === c.id);
        return {
          svg_key: c.id,
          name: ch?.name ?? c.id,
          emoji: ch?.emoji ?? null,
          price: Number(ch?.price ?? 0),
          a: Number(c.a.toFixed(3)),
        };
      });

      const res = await fetch('/api/cart', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          item: {
            type: isNecklace ? 'custom_necklace' : 'custom_bracelet',
            jewelryType: mode,
            name: isNecklace
              ? `Custom ${selectedChain.name} Necklace (${selectedChain.color_name} · ${sizeInfo.cm})`
              : `Custom ${selectedChain.name} (${selectedChain.color_name} · Size ${size})`,
            total: price(),
            chainId: selectedChain.id,
            chainName: selectedChain.name,
            chainColor: selectedChain.color_name,
            chainColorHex: selectedChain.color_hex,
            chainDesign: selectedChain.design_style,
            chainImageUrl: selectedChain.image_url,
            size,
            sizeLabel: `${size} (${sizeInfo.cm})`,
            sizeExtra: sizeInfo.extraPrice,
            placedCharms: placedData,
            charms: placedData.map(c => c.svg_key),
          },
        }),
      });
      if (!res.ok) throw new Error('Failed');
      setClosed(false);
      setAddedSuccess(true);
      showToast(`Added custom ${pieceLabel} to bag ✓`);
      router.refresh();
    } catch {
      showToast('Could not add to cart');
    } finally {
      setAdding(false);
    }
  };

  if (chains.length === 0) {
    return (
      <div className="rounded-3xl border border-[#e6d8ca] bg-white p-12 text-center">
        <p className="font-serif text-2xl text-[#2a1519]">No chains are active yet.</p>
        <p className="mt-2 text-sm text-[#6b5257]">Add chains from the Admin Panel to start customizing {pieceLabel}s.</p>
      </div>
    );
  }

  const { cx, cy, rx, ry } = geom;
  const bailColor = selectedChain?.color_hex || '#d4af37';

  return (
    <div className="space-y-6 sm:space-y-8 pb-4">
      {/* Mobile flow: Chain → Live Preview → Charms → Order Summary. Desktop keeps the atelier columns. */}
      <div className="grid grid-cols-1 gap-4 sm:gap-6 lg:grid-cols-[320px_minmax(0,1fr)_340px] items-start">
        {/* ================= LEFT: CHARM TRAY ================= */}
        <section className="order-3 lg:order-3 lg:col-start-3 lg:row-start-1 rounded-3xl border border-[#e8d9cb] bg-white p-4 sm:p-5 shadow-[0_18px_50px_-24px_rgba(45,15,24,0.18)]">
          <div className="flex items-center justify-between mb-3">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#9b6c2c]">
                Step 03 · Curate
              </span>
              <h2 className="font-serif text-2xl font-semibold text-[#103942]">Pick Your Charms</h2>
            </div>
            <span className="rounded-full bg-[#faf3eb] px-3 py-1 text-xs font-bold text-[#6d2134] border border-[#ebd8c5]">
              {placed.length}/{MAX_CHARMS}
            </span>
          </div>
          <p className="text-xs text-[#6f575c] mb-4">
            Tap a charm to add it on mobile, or drag &amp; drop on desktop to place it exactly where you want.
          </p>

          <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-3 gap-2 sm:gap-2.5">
            {charms.map(c => {
              const count = placed.filter(p => p.id === c.svg_key).length;
              return (
                <button
                  type="button"
                  key={c.id}
                  onPointerDown={e => {
                    // Touch users scroll the tray normally and add charms with a tap.
                    // Mouse users retain the desktop drag-and-drop interaction.
                    if (e.pointerType !== 'touch') startDrag(e, c.svg_key, false);
                  }}
                  onClick={() => {
                    if (window.matchMedia('(max-width: 1023px)').matches) addCharmByClick(c.svg_key);
                  }}
                  title={`${c.name} — ${formatPKR(c.price)}`}
                  className="group relative flex min-h-[108px] flex-col items-center justify-between rounded-2xl border border-[#efe3d6] bg-[radial-gradient(circle_at_50%_30%,#fffdf9,#f7ede2)] p-2 pt-3 pb-2 sm:p-2.5 sm:pt-3 cursor-pointer sm:cursor-grab sm:active:cursor-grabbing select-none hover:-translate-y-0.5 hover:border-[#d4af37] hover:shadow-md transition-all touch-pan-y"
                >
                  <div className="text-[32px] leading-none transition-transform group-hover:scale-110">
                    <CharmSvg id={c.svg_key} emoji={c.emoji} bailColor={bailColor} />
                  </div>
                  <span className="mt-1.5 text-[11px] font-semibold text-[#2b151a] line-clamp-1">
                    {c.name}
                  </span>
                  <span className="text-[10px] font-bold text-[#8a233b]">
                    {formatPKR(c.price)}
                  </span>
                  {count > 0 && (
                    <span className="absolute -top-1.5 -right-1.5 min-w-5 h-5 px-1 rounded-full bg-[#103942] text-white text-[10px] font-bold leading-5 text-center shadow">
                      {count}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </section>

        {/* ================= CENTER: LIVE STUDIO STAGE ================= */}
        <section className="order-2 lg:order-2 lg:col-start-2 lg:row-start-1 rounded-3xl border border-[#e6d5c5] bg-white p-4 sm:p-5 lg:p-6 shadow-[0_24px_60px_-24px_rgba(45,15,24,0.2)]">
          {/* Studio Top Header */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#f0e4d8]">
            <div>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-[#9b6c2c]">
                <Sparkles className="w-3.5 h-3.5" /> Interactive Charm Studio
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#103942]">
                {selectedChain?.name}
              </h2>
              <p className="text-xs text-[#6f575c]">
                Finish: <strong className="text-[#103942]">{selectedChain?.color_name}</strong> · Design:{' '}
                <strong className="text-[#103942] capitalize">{selectedChain?.design_style}</strong> · Size:{' '}
                <strong className="text-[#103942]">{size} ({sizeInfo.cm})</strong>
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => applyPreset(['cherry', 'bow', 'pearl', 'heart'], 'Coquette')}
                className="inline-flex items-center gap-1 rounded-full border border-[#ead9c8] bg-[#fdf8f2] px-3 py-1.5 text-[11px] font-semibold text-[#103942] hover:bg-[#f6e8db] transition"
              >
                <Wand2 className="w-3 h-3" /> Coquette
              </button>
              <button
                type="button"
                onClick={() => applyPreset(['moon', 'star', 'fly', 'pearl', 'lock'], 'Celestial')}
                className="inline-flex items-center gap-1 rounded-full border border-[#ead9c8] bg-[#fdf8f2] px-3 py-1.5 text-[11px] font-semibold text-[#103942] hover:bg-[#f6e8db] transition"
              >
                <Wand2 className="w-3 h-3" /> Celestial
              </button>
            </div>
          </div>

          {/* Interactive Bracelet Canvas */}
          <div
            ref={stageRef}
            className={`relative mt-4 aspect-[400/310] w-full rounded-2xl overflow-hidden transition-all border ${
              hot
                ? 'border-[#8a233b] ring-4 ring-[#8a233b]/20 shadow-inner'
                : 'border-[#ead9c9] shadow-[inset_0_10px_28px_rgba(92,22,38,0.08)]'
            }`}
            style={{
              background: 'radial-gradient(ellipse at 50% 25%, #fffcf8 0%, #f7ebdf 58%, #ebd5c5 100%)',
            }}
          >
            {/* Subtle velvet cushion grid lines */}
            <div
              aria-hidden="true"
              className="absolute inset-0 opacity-30 pointer-events-none"
              style={{
                backgroundImage: 'radial-gradient(#c8a98a 0.75px, transparent 0.75px)',
                backgroundSize: '18px 18px',
              }}
            />

            <svg viewBox="0 0 400 310" className="absolute inset-0 w-full h-full pointer-events-none drop-shadow-md">
              <ChainLinksSvg
                imageUrl={selectedChain?.image_url}
                colorHex={selectedChain?.color_hex || '#d4af37'}
                designStyle={selectedChain?.design_style || 'cable'}
                sizeScale={sizeInfo.scale}
                variant={mode}
              />
            </svg>

            {placed.map(c => {
              const charm = charms.find(x => x.svg_key === c.id);
              if (!charm) return null;
              const left = ((cx + rx * Math.cos(c.a)) / 4).toFixed(2);
              const top = ((cy + ry * Math.sin(c.a) - 3) / 3.1).toFixed(2);
              return (
                <div
                  key={c.uid}
                  onPointerDown={e => {
                    if (e.pointerType === 'touch') return;
                    setPlaced(p => p.filter(x => x.uid !== c.uid));
                    startDrag(e, c.id, true);
                  }}
                  onClick={() => {
                    if (window.matchMedia('(max-width: 1023px)').matches) {
                      setPlaced(p => p.filter(x => x.uid !== c.uid));
                    }
                  }}
                  onDoubleClick={() => setPlaced(p => p.filter(x => x.uid !== c.uid))}
                  title={`${charm.name} — Drag to move or double-click to remove`}
                  style={{ left: `${left}%`, top: `${top}%` }}
                  className={`absolute -translate-x-1/2 text-[clamp(28px,4.5vw,38px)] cursor-grab active:cursor-grabbing touch-none drop-shadow-lg hover:scale-110 transition-transform ${
                    c.fresh ? 'animate-[pop_.38s_cubic-bezier(.3,1.8,.5,1)]' : ''
                  }`}
                >
                  <CharmSvg id={charm.svg_key} emoji={charm.emoji} bailColor={bailColor} />
                </div>
              );
            })}

            {placed.length === 0 && (
              <div className="absolute inset-x-0 top-[44%] flex flex-col items-center justify-center pointer-events-none px-4 text-center">
                <span className="rounded-full bg-white/85 backdrop-blur-sm border border-[#e4d3c2] px-4 py-2 text-xs font-semibold text-[#5c2c37] shadow-sm">
                  Choose charms below to build your {pieceLabel}
                </span>
              </div>
            )}

            {/* Live Size & Finish Badges */}
            <div className="absolute top-3 left-3 flex items-center gap-2 pointer-events-none">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 backdrop-blur-sm border border-[#e3d2c0] px-3 py-1 text-[11px] font-bold text-[#2b151a] shadow-sm">
                <span
                  className="w-2.5 h-2.5 rounded-full border border-black/15"
                  style={{ backgroundColor: selectedChain?.color_hex || '#d4af37' }}
                />
                {selectedChain?.color_name}
              </span>
            </div>
            <div className="absolute top-3 right-3 pointer-events-none">
              <span className="inline-flex items-center gap-1 rounded-full bg-[#103942]/90 text-white px-3 py-1 text-[11px] font-bold tracking-wider shadow-sm">
                SIZE {size} · {sizeInfo.cm}
              </span>
            </div>
          </div>

          {/* Stage Controls */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={evenlySpace}
                disabled={placed.length === 0}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#e5d5c5] bg-[#faf5ef] px-3.5 py-2 text-xs font-semibold text-[#3a1d24] hover:bg-[#f2e7da] disabled:opacity-40 transition"
              >
                <AlignCenterHorizontal className="w-3.5 h-3.5" /> Center &amp; Space
              </button>
              <button
                type="button"
                onClick={() => setPlaced(p => p.slice(0, -1))}
                disabled={placed.length === 0}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#e5d5c5] bg-[#faf5ef] px-3.5 py-2 text-xs font-semibold text-[#3a1d24] hover:bg-[#f2e7da] disabled:opacity-40 transition"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Undo
              </button>
            </div>
            <button
              type="button"
              onClick={() => setPlaced([])}
              disabled={placed.length === 0}
              className="inline-flex items-center gap-1.5 rounded-full border border-red-200 bg-red-50 px-3.5 py-2 text-xs font-semibold text-red-800 hover:bg-red-100 disabled:opacity-40 transition"
            >
              <Trash2 className="w-3.5 h-3.5" /> Clear All
            </button>
          </div>
        </section>

        {/* ================= RIGHT: CHAIN, COLOR, SIZE & ORDER SUMMARY ================= */}
        <section className="contents lg:order-1 lg:col-start-1 lg:row-start-1 lg:block">
          {/* Step 1: Chain Finish / Color & Design */}
          <div className="order-1 rounded-3xl border border-[#e8d9cb] bg-white p-4 sm:p-5 shadow-[0_18px_50px_-24px_rgba(45,15,24,0.18)] space-y-4">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#9b6c2c]">
                Step 01 · Base Chain
              </span>
              <h3 className="font-serif text-xl font-semibold text-[#103942]">Chain Color &amp; Design</h3>
            </div>

            {/* Dynamic Color / Finish Filter Pills */}
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-[#74595f] mb-2">
                Filter by Finish / Color
              </label>
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => setColorFilter('ALL')}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition ${
                    colorFilter === 'ALL'
                      ? 'bg-[#103942] text-white border-[#103942]'
                      : 'bg-[#faf6f1] text-[#3d2329] border-[#e6d6c6] hover:border-[#b58b4c]'
                  }`}
                >
                  All ({chains.length})
                </button>
                {availableColors.map(col => (
                  <button
                    type="button"
                    key={col.name}
                    onClick={() => {
                      setColorFilter(col.name);
                      const firstMatch = chains.find(c => c.color_name === col.name);
                      if (firstMatch) setChainId(firstMatch.id);
                    }}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition ${
                      colorFilter === col.name
                        ? 'bg-[#103942] text-white border-[#103942]'
                        : 'bg-[#faf6f1] text-[#3d2329] border-[#e6d6c6] hover:border-[#b58b4c]'
                    }`}
                  >
                    <span
                      className="w-3 h-3 rounded-full border border-black/20 shrink-0"
                      style={{ backgroundColor: col.hex }}
                    />
                    {col.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Dynamic Chain Design List */}
            <div className="space-y-2 max-h-[220px] sm:max-h-[260px] overflow-y-auto overscroll-contain pr-1">
              {filteredChains.map(c => {
                const active = selectedChain?.id === c.id;
                const cPrice = Number(c.base_price) + Number(c.extra_price);
                return (
                  <button
                    type="button"
                    key={c.id}
                    onClick={() => setChainId(c.id)}
                    className={`w-full flex items-center gap-3 rounded-2xl border p-2.5 text-left transition ${
                      active
                        ? 'border-[#103942] bg-[#fdf6f7] ring-2 ring-[#103942]/15'
                        : 'border-[#eee1d4] bg-[#fffcf9] hover:border-[#caa36a]'
                    }`}
                  >
                    <div className="w-12 h-10 rounded-xl bg-[#f7ece0] border border-[#e6d4c3] shrink-0 overflow-hidden flex items-center justify-center">
                      <svg viewBox="40 5 320 210" className="w-11 h-9">
                        <ChainLinksSvg imageUrl={c.image_url} colorHex={c.color_hex} designStyle={c.design_style} sizeScale={0.95} />
                      </svg>
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-1">
                        <span className="font-semibold text-xs text-[#103942] truncate">{c.name}</span>
                        {active && <Check className="w-3.5 h-3.5 text-[#103942] shrink-0" />}
                      </div>
                      <div className="flex items-center gap-1.5 mt-0.5">
                        <span
                          className="w-2.5 h-2.5 rounded-full border border-black/20 shrink-0"
                          style={{ backgroundColor: c.color_hex }}
                        />
                        <span className="text-[11px] text-[#6f575c] truncate">
                          {c.color_name} · <span className="capitalize">{c.design_style}</span>
                        </span>
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="text-xs font-bold text-[#103942]">{formatPKR(cPrice)}</span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Step 2: Chain Size (S, M, L) */}
            <div className="pt-2 border-t border-[#f0e4d8]">
              <div className="flex items-center justify-between mb-2">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#9b6c2c]">
                    Step 02 · Fit
                  </span>
                  <h4 className="font-serif text-lg font-semibold text-[#103942]">
                    {isNecklace ? 'Select Chain Length' : 'Select Wrist Size'}
                  </h4>
                </div>
                <span className="inline-flex items-center gap-1 text-[11px] text-[#6f575c]">
                  <Ruler className="w-3.5 h-3.5" /> {isNecklace ? '+5cm extender' : '+2cm extender'}
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2">
                {(['S', 'M', 'L'] as BraceletSizeCode[]).map(code => {
                  const enabled = availableSizes.includes(code);
                  const info = sizeCatalog[code];
                  const active = size === code;
                  return (
                    <button
                      type="button"
                      key={code}
                      disabled={!enabled}
                      onClick={() => setSize(code)}
                      className={`rounded-2xl border py-2.5 px-2 text-center transition ${
                        !enabled
                          ? 'opacity-35 cursor-not-allowed border-gray-200 bg-gray-50'
                          : active
                          ? 'border-[#103942] bg-[#103942] text-white shadow-md'
                          : 'border-[#e7d8c9] bg-[#faf6f1] text-[#103942] hover:border-[#b58b4c]'
                      }`}
                    >
                      <div className="text-sm font-black">{code}</div>
                      <div className={`text-[10px] ${active ? 'text-white/85' : 'text-[#6f575c]'}`}>
                        {info.cm}
                      </div>
                      {info.extraPrice > 0 && (
                        <div className={`text-[9px] font-bold mt-0.5 ${active ? 'text-[#ffd89a]' : 'text-[#9b6c2c]'}`}>
                          +{formatPKR(info.extraPrice)}
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Step 3: Live Order Register & CTA */}
          <div className="order-4 rounded-3xl bg-[#103942] text-white p-4 sm:p-5 shadow-[0_20px_50px_-20px_rgba(35,17,21,0.5)]">
            <div className="flex items-baseline justify-between">
              <span className="text-[11px] uppercase tracking-[0.2em] text-[#ffd4a4] font-bold">
                Estimated Total
              </span>
              <output className="font-serif text-3xl font-bold text-[#f7dca1]">
                {formatPKR(total)}
              </output>
            </div>
            <p className="text-[11px] text-white/65 mt-1">
              Includes velvet gift box · {placed.length} charm{placed.length === 1 ? '' : 's'} selected
            </p>

            <button
              type="button"
              onClick={() => {
                if (placed.length === 0) return showToast('Add at least one charm first');
                setClosed(true);
              }}
              className="w-full mt-4 py-3.5 rounded-full bg-gradient-to-r from-[#e5c27b] via-[#f2d699] to-[#d4af37] text-[#103942] font-bold text-sm tracking-wide shadow-lg hover:brightness-105 active:scale-[0.99] transition"
            >
              Review &amp; Box It Up
            </button>

            {addedSuccess && (
              <Link
                href="/cart"
                className="mt-2.5 w-full py-2.5 rounded-full border border-white/25 text-white text-xs font-semibold flex items-center justify-center gap-2 hover:bg-white/10 transition"
              >
                <ShoppingBag className="w-3.5 h-3.5" /> View Bag &amp; Checkout →
              </Link>
            )}
          </div>
        </section>
      </div>

      {/* ================= DRAG GHOST ================= */}
      {ghost && (
        <div
          className="fixed z-50 text-[44px] pointer-events-none -translate-x-1/2 -translate-y-1/2 rotate-6 drop-shadow-xl"
          style={{ left: ghost.x, top: ghost.y }}
        >
          <CharmSvg id={ghost.id} bailColor={bailColor} />
        </div>
      )}

      {/* ================= TOAST ================= */}
      {toast && (
        <div className="fixed left-1/2 bottom-6 -translate-x-1/2 bg-[#103942] text-[#f7dca1] border border-[#d4af37]/40 px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold z-[70] shadow-xl">
          {toast}
        </div>
      )}

      {/* ================= BOX IT UP REVIEW MODAL ================= */}
      {closed && selectedChain && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm grid place-items-center z-50 p-4">
          <div className="bg-[#fffdf9] text-[#103942] rounded-3xl border border-[#e7d7c7] p-5 sm:p-6 w-full max-w-md max-h-[90dvh] overflow-y-auto shadow-2xl">
            <div className="text-center border-b border-dashed border-[#dac7b5] pb-4">
              <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#9b6c2c]">
                Charmistry Atelier Slip
              </span>
              <h3 className="font-serif text-2xl font-bold mt-1">
                {isNecklace ? 'Your Custom Necklace' : 'Your Custom Bracelet'}
              </h3>
              <p className="text-xs text-[#6f575c] mt-0.5">
                {selectedChain.name} · {selectedChain.color_name} · Size {size} ({sizeInfo.cm})
              </p>
            </div>

            <div className="mt-4 space-y-2 max-h-56 overflow-y-auto pr-1 text-sm">
              <div className="flex justify-between items-center py-1">
                <span className="text-[#4a3237]">
                  Chain ({selectedChain.color_name}, {selectedChain.design_style}, Size {size})
                </span>
                <span className="font-semibold">{formatPKR(chainTotal)}</span>
              </div>
              {sortedPlaced.map((c, i) => {
                const charm = charms.find(x => x.svg_key === c.id);
                if (!charm) return null;
                return (
                  <div key={c.uid} className="flex justify-between items-center py-1 border-t border-[#f3e8dc]">
                    <span className="flex items-center gap-2">
                      <span className="text-[10px] font-bold text-[#9b6c2c] w-4">#{i + 1}</span>
                      <span className="text-xl leading-none">
                        <CharmSvg id={charm.svg_key} emoji={charm.emoji} bailColor={bailColor} />
                      </span>
                      <span>{charm.name}</span>
                    </span>
                    <span className="font-semibold">{formatPKR(charm.price)}</span>
                  </div>
                );
              })}
            </div>

            <div className="flex justify-between items-center border-t-2 border-dashed border-[#103942] mt-4 pt-3 font-bold text-base">
              <span>TOTAL</span>
              <span className="text-[#103942] font-serif text-xl">{formatPKR(price())}</span>
            </div>

            <div className="flex gap-3 mt-5">
              <button
                type="button"
                onClick={() => setClosed(false)}
                className="flex-1 py-3 rounded-full border border-[#d9c6b4] bg-[#faf5ef] text-[#3a1d24] text-sm font-bold hover:bg-[#f1e5d8] transition"
              >
                Keep Editing
              </button>
              <button
                type="button"
                onClick={addToCart}
                disabled={adding}
                className="flex-1 py-3 rounded-full bg-[#103942] text-white text-sm font-bold hover:bg-[#0a2930] disabled:opacity-60 transition"
              >
                {adding ? 'Adding…' : 'Add to Bag'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
