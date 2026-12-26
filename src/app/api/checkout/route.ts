import { NextRequest, NextResponse } from 'next/server';
import type { ResultSetHeader } from 'mysql2';
import { pool } from '@/lib/db';
import type { BraceletSizeCode, JewelryMode, PlacedCharmData } from '@/lib/types';
import { sendOrderConfirmationEmail } from '@/lib/order-email';
import { isSavedChainArtworkUrl } from '@/lib/chain-artwork';

type IncomingItem = {
  productId?: number | null;
  type?: 'product' | 'custom_bracelet' | 'custom_necklace' | 'custom_bag_charm' | 'custom_heart_phone_charm' | 'custom_safety_pin_charm' | 'custom_locket';
  jewelryType?: JewelryMode;
  name: string;
  total: number;
  quantity?: number;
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
};

export async function POST(req: NextRequest) {
  const conn = await pool.getConnection();
  try {
    const body = await req.json();
    const { customer, items } = body as {
      customer: { name: string; email: string; phone?: string; address?: string };
      items: IncomingItem[];
    };
    const customerName = String(customer?.name ?? '').trim();
    const customerEmail = String(customer?.email ?? '').trim();

    if (
      !customerName ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customerEmail)
    ) {
      return NextResponse.json({ ok: false, error: 'Name and email required' }, { status: 400 });
    }
    if (!Array.isArray(items) || items.length === 0) {
      return NextResponse.json({ ok: false, error: 'Cart is empty' }, { status: 400 });
    }

    const total = items.reduce((s, i) => s + Number(i.total) * (i.quantity ?? 1), 0);

    await conn.beginTransaction();

    const [orderResult] = await conn.query<ResultSetHeader>(
      `INSERT INTO orders (customer_name, customer_email, customer_phone, shipping_address, total, status)
       VALUES (?,?,?,?,?, 'pending')`,
      [customerName, customerEmail, customer.phone ?? null, customer.address ?? null, total]
    );
    const orderId = orderResult.insertId;

    for (const it of items) {
      const customTypes: Record<string, JewelryMode> = {
        custom_bracelet: 'bracelet', custom_necklace: 'necklace', custom_bag_charm: 'bag_charm',
        custom_heart_phone_charm: 'heart_phone_charm', custom_safety_pin_charm: 'safety_pin_charm',
      };
      const jewelryType = customTypes[it.type ?? ''] ?? 'bracelet';
      const isCustomPiece = typeof it.type === 'string' && it.type in customTypes;
      const customData = isCustomPiece
        ? JSON.stringify({
            jewelryType,
            chainId: it.chainId ?? null,
            chainName: it.chainName ?? null,
            chainColor: it.chainColor ?? null,
            chainColorHex: it.chainColorHex ?? '#d4af37',
            chainDesign: it.chainDesign ?? 'cable',
            chainImageUrl: isSavedChainArtworkUrl(it.chainImageUrl) ? it.chainImageUrl : null,
            size: it.size ?? 'M',
            sizeLabel: it.sizeLabel ?? (jewelryType === 'necklace' ? 'M (18" (45 cm))' : 'M (17–18 cm)'),
            sizeExtra: it.sizeExtra ?? 0,
            placedCharms: it.placedCharms ?? [],
            charms: it.charms ?? [],
          })
        : null;

      await conn.query(
        `INSERT INTO order_items (order_id, product_id, item_type, name, price, quantity, custom_data)
         VALUES (?,?,?,?,?,?,?)`,
        [
          orderId,
          it.productId ?? null,
          it.type ?? 'product',
          it.name,
          Number(it.total),
          it.quantity ?? 1,
          customData,
        ]
      );
    }

    await conn.commit();
    const emailStatus = await sendOrderConfirmationEmail({
      orderId: Number(orderId),
      name: customerName,
      email: customerEmail,
      total,
      items,
    });
    const res = NextResponse.json({ ok: true, orderId, emailStatus });
    res.cookies.set('cart', '[]', { httpOnly: true, sameSite: 'lax', path: '/', maxAge: 0 });
    return res;
  } catch (err) {
    await conn.rollback();
    console.error('Checkout error:', err);
    return NextResponse.json({ ok: false, error: 'Checkout failed' }, { status: 500 });
  } finally {
    conn.release();
  }
}
