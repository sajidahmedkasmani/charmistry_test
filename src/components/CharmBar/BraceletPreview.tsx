'use client';
import { CharmSvg } from '@/lib/charms-svg';
import { getSizeCatalog } from '@/lib/bracelet-config';
import { isSavedChainArtworkUrl } from '@/lib/chain-artwork';
import type { BraceletSizeCode, ChainDesignStyle, JewelryMode, PlacedCharmData } from '@/lib/types';

export const BRACELET_CX = 200;
export const BRACELET_CY = 108;
export const BRACELET_RX = 142;
export const BRACELET_RY = 94;
export const BRACELET_AMIN = 0.42;
export const BRACELET_AMAX = 2.72;

export function getChainGeometry(variant: JewelryMode = 'bracelet', sizeScale = 1) {
  if (variant === 'necklace') {
    const clamped = Math.min(1.08, Math.max(0.88, sizeScale));
    const rx = 98 * clamped;
    const ry = 112 * clamped;
    return {
      cx: 200,
      cy: 16 + ry,
      rx,
      ry,
      amin: 0.52,
      amax: 2.62,
    };
  }
  const clamped = Math.min(1.06, Math.max(0.92, sizeScale));
  return {
    cx: BRACELET_CX,
    cy: BRACELET_CY,
    rx: BRACELET_RX * clamped,
    ry: BRACELET_RY * clamped,
    amin: BRACELET_AMIN,
    amax: BRACELET_AMAX,
  };
}

function shadeHex(hex: string, percent: number): string {
  const clean = hex.replace('#', '');
  if (clean.length !== 6) return hex;
  const num = parseInt(clean, 16);
  const r = Math.min(255, Math.max(0, ((num >> 16) & 0xff) + Math.round(2.55 * percent)));
  const g = Math.min(255, Math.max(0, ((num >> 8) & 0xff) + Math.round(2.55 * percent)));
  const b = Math.min(255, Math.max(0, (num & 0xff) + Math.round(2.55 * percent)));
  return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`;
}

export function ChainLinksSvg({
  imageUrl,
  colorHex = '#d4af37',
  designStyle = 'cable',
  sizeScale = 1,
  variant = 'bracelet',
}: {
  imageUrl?: string | null;
  colorHex?: string;
  designStyle?: ChainDesignStyle | string;
  sizeScale?: number;
  variant?: JewelryMode;
}) {
  const { cx, cy, rx, ry } = getChainGeometry(variant, sizeScale);

  const dark = shadeHex(colorHex, -28);
  const mid = colorHex;
  const light = shadeHex(colorHex, 28);

  const safeImageUrl = isSavedChainArtworkUrl(imageUrl) ? imageUrl : null;
  if (safeImageUrl) {
    return (
      <image
        href={safeImageUrl}
        x={cx - rx}
        y={cy - ry}
        width={rx * 2}
        height={ry * 2}
        preserveAspectRatio="xMidYMid meet"
      />
    );
  }

  if (designStyle === 'herringbone') {
    return (
      <g>
        <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="none" stroke={dark} strokeWidth="11" />
        <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="none" stroke={mid} strokeWidth="8.5" />
        <ellipse cx={cx} cy={cy - 0.8} rx={rx} ry={ry} fill="none" stroke={light} strokeWidth="3.2" opacity="0.85" />
        <ellipse
          cx={cx}
          cy={cy}
          rx={rx}
          ry={ry}
          fill="none"
          stroke={dark}
          strokeWidth="6"
          strokeDasharray="2 5"
          opacity="0.22"
        />
        <circle cx={cx} cy={cy - ry} r="7.5" fill={light} stroke={dark} strokeWidth="2.2" />
      </g>
    );
  }

  if (designStyle === 'beaded') {
    const N = 34;
    return (
      <g>
        <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="none" stroke="#c9a54d" strokeWidth="2.2" />
        {Array.from({ length: N }).map((_, i) => {
          const t = (i / N) * Math.PI * 2;
          const x = cx + rx * Math.cos(t);
          const y = cy + ry * Math.sin(t);
          const isSpacer = i % 3 === 0;
          return isSpacer ? (
            <circle key={i} cx={x} cy={y} r={3.6} fill="#d4af37" stroke="#8f6c17" strokeWidth="1" />
          ) : (
            <g key={i}>
              <circle cx={x} cy={y} r={6.2} fill={mid} stroke="#cabca4" strokeWidth="1.2" />
              <circle cx={x - 1.8} cy={y - 1.8} r={2} fill="#ffffff" opacity="0.9" />
            </g>
          );
        })}
        <circle cx={cx} cy={cy - ry} r="7" fill="#f0d57a" stroke="#9e7417" strokeWidth="2" />
      </g>
    );
  }

  if (designStyle === 'paperclip') {
    const N = 22;
    return (
      <g>
        {Array.from({ length: N }).map((_, i) => {
          const t = (i / N) * Math.PI * 2;
          const x = cx + rx * Math.cos(t);
          const y = cy + ry * Math.sin(t);
          const ang = (Math.atan2(ry * Math.cos(t), -rx * Math.sin(t)) * 180) / Math.PI;
          const even = i % 2 === 0;
          return (
            <g key={i} transform={`translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${ang.toFixed(2)})`} fill="none">
              <rect
                x={even ? -12 : -10}
                y={even ? -4.5 : -2.8}
                width={even ? 24 : 20}
                height={even ? 9 : 5.6}
                rx={4.5}
                stroke={dark}
                strokeWidth="4.2"
              />
              <rect
                x={even ? -12 : -10}
                y={even ? -4.5 : -2.8}
                width={even ? 24 : 20}
                height={even ? 9 : 5.6}
                rx={4.5}
                stroke={mid}
                strokeWidth="2.6"
              />
              <rect
                x={even ? -11.5 : -9.5}
                y={even ? -4.8 : -3}
                width={even ? 23 : 19}
                height={even ? 8.2 : 5}
                rx={4}
                stroke={light}
                strokeWidth="0.9"
                opacity="0.85"
              />
            </g>
          );
        })}
        <circle cx={cx} cy={cy - ry} r="7.2" fill={light} stroke={dark} strokeWidth="2" />
      </g>
    );
  }

  if (designStyle === 'curb') {
    const N = 32;
    return (
      <g>
        {Array.from({ length: N }).map((_, i) => {
          const t = (i / N) * Math.PI * 2;
          const x = cx + rx * Math.cos(t);
          const y = cy + ry * Math.sin(t);
          const ang = (Math.atan2(ry * Math.cos(t), -rx * Math.sin(t)) * 180) / Math.PI + (i % 2 ? 18 : -18);
          return (
            <g key={i} transform={`translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${ang.toFixed(2)})`} fill="none">
              <ellipse rx="10" ry="6.2" stroke={dark} strokeWidth="6" />
              <ellipse rx="10" ry="6.2" stroke={mid} strokeWidth="4" />
              <ellipse rx="9.5" ry="5.5" stroke={light} strokeWidth="1.2" opacity="0.85" transform="translate(0 -0.8)" />
            </g>
          );
        })}
        <circle cx={cx} cy={cy - ry} r="7.5" fill={light} stroke={dark} strokeWidth="2.2" />
      </g>
    );
  }

  if (designStyle === 'rope') {
    const N = 44;
    return (
      <g>
        <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="none" stroke={dark} strokeWidth="8.5" />
        {Array.from({ length: N }).map((_, i) => {
          const t = (i / N) * Math.PI * 2;
          const x = cx + rx * Math.cos(t);
          const y = cy + ry * Math.sin(t);
          const ang = (Math.atan2(ry * Math.cos(t), -rx * Math.sin(t)) * 180) / Math.PI + 38;
          return (
            <g key={i} transform={`translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${ang.toFixed(2)})`}>
              <ellipse rx="5.5" ry="2.8" fill={mid} stroke={dark} strokeWidth="1.1" />
              <ellipse rx="4.2" ry="1.4" fill={light} opacity="0.75" transform="translate(0 -0.6)" />
            </g>
          );
        })}
        <circle cx={cx} cy={cy - ry} r="7" fill={light} stroke={dark} strokeWidth="2" />
      </g>
    );
  }

  // Default: Classic Cable
  const N = 36;
  return (
    <g>
      {Array.from({ length: N }).map((_, i) => {
        const t = (i / N) * Math.PI * 2;
        const x = cx + rx * Math.cos(t);
        const y = cy + ry * Math.sin(t);
        const ang = (Math.atan2(ry * Math.cos(t), -rx * Math.sin(t)) * 180) / Math.PI;
        const odd = i % 2 === 1;
        return (
          <g key={i} transform={`translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${ang.toFixed(2)})`} fill="none">
            <ellipse rx={odd ? 7 : 10} ry={odd ? 3.4 : 6.4} stroke={dark} strokeWidth="4.8" />
            <ellipse rx={odd ? 7 : 10} ry={odd ? 3.4 : 6.4} stroke={mid} strokeWidth="3.1" />
            <ellipse
              rx={odd ? 6.5 : 9.5}
              ry={odd ? 2.8 : 5.6}
              stroke={light}
              strokeWidth="1"
              opacity="0.88"
              transform="translate(0 -0.7)"
            />
          </g>
        );
      })}
      <circle cx={cx} cy={cy - ry} r="7" fill={light} stroke={dark} strokeWidth="2" />
    </g>
  );
}

/**
 * Shared visual preview of a customized bracelet — used in Cart, Checkout,
 * Order Success, Homepage showcase, and Admin Order Detail!
 */
export function BraceletPreview({
  colorHex = '#d4af37',
  designStyle = 'cable',
  imageUrl,
  size = 'M',
  placedCharms = [],
  charmKeys = [],
  compact = false,
  variant = 'bracelet',
}: {
  colorHex?: string;
  designStyle?: string;
  imageUrl?: string | null;
  size?: BraceletSizeCode | string;
  placedCharms?: PlacedCharmData[];
  charmKeys?: string[];
  compact?: boolean;
  variant?: JewelryMode;
}) {
  const catalog = getSizeCatalog(variant);
  const sizeObj = catalog[(size as BraceletSizeCode) || 'M'] ?? catalog.M;
  const { cx, cy, rx, ry, amin, amax } = getChainGeometry(variant, sizeObj.scale);

  // Normalize charms into placed angles if only svg_keys were passed
  const normalized: { svg_key: string; emoji?: string | null; a: number; name?: string }[] =
    placedCharms && placedCharms.length > 0
      ? placedCharms
      : charmKeys.map((k, idx) => {
          const n = Math.max(1, charmKeys.length);
          const span = amax - amin;
          const a = n === 1 ? Math.PI / 2 : amin + 0.15 + (idx / (n - 1)) * (span - 0.3);
          return { svg_key: k, a };
        });

  return (
    <div
      className={`relative w-full overflow-hidden rounded-2xl border border-[#e6d8ca] bg-[radial-gradient(ellipse_at_50%_28%,#fff9f3,#f1e1d4)] ${
        compact ? 'aspect-[400/290]' : 'aspect-[400/310]'
      }`}
    >
      <svg viewBox="0 0 400 310" className="w-full h-full drop-shadow-sm">
        <ChainLinksSvg imageUrl={imageUrl} colorHex={colorHex} designStyle={designStyle} sizeScale={sizeObj.scale} variant={variant} />
      </svg>

      {normalized.map((c, idx) => {
        const left = ((cx + rx * Math.cos(c.a)) / 4).toFixed(2);
        const top = ((cy + ry * Math.sin(c.a) - 3) / 3.1).toFixed(2);
        return (
          <div
            key={`${c.svg_key}-${idx}`}
            title={c.name || c.svg_key}
            style={{ left: `${left}%`, top: `${top}%` }}
            className={`absolute -translate-x-1/2 drop-shadow-md ${
              compact ? 'text-[22px] sm:text-[26px]' : 'text-[28px] sm:text-[32px]'
            }`}
          >
            <CharmSvg id={c.svg_key} emoji={c.emoji} bailColor={colorHex} />
          </div>
        );
      })}

      {/* Engraved Size Tag */}
      <div className="absolute top-2.5 right-2.5 px-2.5 py-1 rounded-full bg-white/85 backdrop-blur-sm border border-[#e2d2c0] text-[10px] font-bold tracking-wider text-[#4d1e29] shadow-sm">
        SIZE {sizeObj.code} · {sizeObj.cm}
      </div>
    </div>
  );
}
