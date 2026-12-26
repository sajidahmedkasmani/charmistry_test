import { NextRequest, NextResponse } from 'next/server';
import type { BraceletSizeCode, JewelryMode, PlacedCharmData } from '@/lib/types';

export type CartItem = {
  id: string;
  type: 'product' | 'custom_bracelet' | 'custom_necklace' | 'custom_bag_charm' | 'custom_heart_phone_charm' | 'custom_safety_pin_charm' | 'custom_locket';
  jewelryType?: JewelryMode;
  name: string;
  total: number;
  productId?: number | null;
  imageUrl?: string | null;
  material?: string | null;
  plating?: string | null;
  chainId?: number;
  chainName?: string;
  chainColor?: string;
  chainColorHex?: string;
  chainDesign?: string;
  chainImageUrl?: string | null;
  size?: BraceletSizeCode;
  sizeLabel?: string;
  sizeExtra?: number;
  placedCharms?: PlacedCharmData[];
  charms?: string[];
  pendantType?: string;
  finish?: string;
  finishHex?: string;
  engraving?: string;
  engravingFont?: string;
  chainStyle?: string;
  quantity?: number;
};

const COOKIE = 'cart';

function readCart(req: NextRequest): CartItem[] {
  const raw = req.cookies.get(COOKIE)?.value;
  if (!raw) return [];
  try {
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

function writeCart(res: NextResponse, cart: CartItem[]) {
  res.cookies.set(COOKIE, JSON.stringify(cart), {
    httpOnly: true,
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60 * 24 * 7,
  });
  return res;
}

export async function GET(req: NextRequest) {
  return NextResponse.json(readCart(req));
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const cart = readCart(req);
  const incoming = body.item as Omit<CartItem, 'id'>;

  if (incoming.type === 'product' && incoming.productId) {
    const existing = cart.find(c => c.type === 'product' && c.productId === incoming.productId);
    if (existing) {
      existing.quantity = (existing.quantity ?? 1) + (incoming.quantity ?? 1);
      return writeCart(NextResponse.json({ ok: true, cart }), cart);
    }
  }

  const item: CartItem = { id: crypto.randomUUID(), quantity: 1, ...incoming };
  cart.push(item);
  return writeCart(NextResponse.json({ ok: true, cart }), cart);
}

export async function PATCH(req: NextRequest) {
  const body = await req.json();
  const { id, quantity } = body as { id: string; quantity: number };
  let cart = readCart(req);
  if (quantity <= 0) {
    cart = cart.filter(c => c.id !== id);
  } else {
    cart = cart.map(c => (c.id === id ? { ...c, quantity } : c));
  }
  return writeCart(NextResponse.json({ ok: true, cart }), cart);
}

export async function DELETE(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const id = searchParams.get('id');
  let cart = readCart(req);
  cart = id ? cart.filter(c => c.id !== id) : [];
  return writeCart(NextResponse.json({ ok: true, cart }), cart);
}
