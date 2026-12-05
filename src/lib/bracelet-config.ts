import type { BraceletSizeCode, ChainDesignStyle, JewelryMode } from './types';

export type SizeOption = {
  code: BraceletSizeCode;
  label: string;
  wrist: string;
  cm: string;
  extraPrice: number;
  scale: number;
};

export const BRACELET_SIZES: Record<BraceletSizeCode, SizeOption> = {
  S: {
    code: 'S',
    label: 'Small',
    wrist: 'Petite wrist',
    cm: '15–16 cm',
    extraPrice: 0,
    scale: 0.92,
  },
  M: {
    code: 'M',
    label: 'Medium',
    wrist: 'Standard fit',
    cm: '17–18 cm',
    extraPrice: 0,
    scale: 1,
  },
  L: {
    code: 'L',
    label: 'Large',
    wrist: 'Relaxed fit',
    cm: '19–20 cm',
    extraPrice: 100,
    scale: 1.08,
  },
};

export const NECKLACE_SIZES: Record<BraceletSizeCode, SizeOption> = {
  S: {
    code: 'S',
    label: 'Choker',
    wrist: 'Collarbone fit',
    cm: '16" (40 cm)',
    extraPrice: 0,
    scale: 0.88,
  },
  M: {
    code: 'M',
    label: 'Princess',
    wrist: 'Standard drop',
    cm: '18" (45 cm)',
    extraPrice: 0,
    scale: 1,
  },
  L: {
    code: 'L',
    label: 'Matinee',
    wrist: 'Longer drape',
    cm: '20" (50 cm)',
    extraPrice: 100,
    scale: 1.08,
  },
};

export function getSizeCatalog(mode: JewelryMode = 'bracelet'): Record<BraceletSizeCode, SizeOption> {
  return mode === 'necklace' ? NECKLACE_SIZES : BRACELET_SIZES;
}

export const CHAIN_DESIGNS: { value: ChainDesignStyle; label: string; desc: string }[] = [
  { value: 'cable', label: 'Classic Cable', desc: 'Delicate interlocking oval links' },
  { value: 'paperclip', label: 'Paperclip', desc: 'Sleek elongated modern links' },
  { value: 'curb', label: 'Diamond Curb', desc: 'Bold flat twisted statement links' },
  { value: 'beaded', label: 'Pearl & Bead', desc: 'Lustrous pearls with metallic spacers' },
  { value: 'herringbone', label: 'Herringbone', desc: 'Fluid liquid-metal snake weave' },
  { value: 'rope', label: 'Twisted Rope', desc: 'Braided sparkle spiral texture' },
];

export const CHAIN_COLORS: { name: string; hex: string }[] = [
  { name: '18K Gold Plated', hex: '#d4af37' },
  { name: 'Sterling Silver', hex: '#cfd6e0' },
  { name: 'Rose Gold', hex: '#dfa195' },
  { name: 'Pearl & Gold', hex: '#f4ebd9' },
  { name: 'Black Rhodium', hex: '#3c414e' },
  { name: 'Champagne Gold', hex: '#e5cb90' },
];

export function parseChainSizes(sizesStr?: string | null): BraceletSizeCode[] {
  if (!sizesStr) return ['S', 'M', 'L'];
  const parsed = sizesStr
    .split(',')
    .map(s => s.trim().toUpperCase())
    .filter((s): s is BraceletSizeCode => s === 'S' || s === 'M' || s === 'L');
  return parsed.length > 0 ? parsed : ['S', 'M', 'L'];
}

export function formatPKR(amount: number | string | null | undefined): string {
  const n = Number(amount ?? 0);
  return `PKR ${n.toLocaleString('en-PK', { maximumFractionDigits: 0 })}`;
}
