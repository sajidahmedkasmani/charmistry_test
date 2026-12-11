import { NextRequest, NextResponse } from 'next/server';
import type { RowDataPacket } from 'mysql2';
import { pool } from '@/lib/db';
import { getCustomerFromRequest } from '@/lib/customer-session';

export const runtime = 'nodejs';

let wishlistTableReady: Promise<void> | null = null;
function ensureWishlistTable() {
  if (!wishlistTableReady) {
    wishlistTableReady = pool.query('CREATE TABLE IF NOT EXISTS customer_wishlist_items (customer_id BIGINT UNSIGNED NOT NULL, product_id BIGINT UNSIGNED NOT NULL, created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP, PRIMARY KEY (customer_id, product_id), KEY customer_wishlist_product_idx (product_id)) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4')
      .then(() => undefined)
      .catch(error => { wishlistTableReady = null; throw error; });
  }
  return wishlistTableReady;
}

export async function GET(req: NextRequest) {
  const customer = await getCustomerFromRequest(req);
  if (!customer) return NextResponse.json({ error: 'Sign in to view your wishlist.' }, { status: 401 });
  await ensureWishlistTable();
  const [rows] = await pool.query<RowDataPacket[]>(
    `SELECT p.id, p.category_id, p.name, p.slug, p.description, p.price, p.compare_price,
            p.stock, p.image_url, p.material, p.plating, p.is_featured, p.is_active
     FROM customer_wishlist_items w JOIN products p ON p.id = w.product_id
     WHERE w.customer_id = ? AND p.is_active = 1 ORDER BY w.created_at DESC`,
    [customer.id]
  );
  return NextResponse.json({ items: rows });
}

export async function POST(req: NextRequest) {
  const customer = await getCustomerFromRequest(req);
  if (!customer) return NextResponse.json({ error: 'Sign in to save wishlist items.' }, { status: 401 });
  const body = await req.json().catch(() => null) as { productId?: unknown } | null;
  const productId = Number(body?.productId);
  if (!Number.isSafeInteger(productId) || productId < 1) return NextResponse.json({ error: 'Choose a valid product.' }, { status: 400 });
  await ensureWishlistTable();
  const [products] = await pool.query<RowDataPacket[]>('SELECT id FROM products WHERE id = ? AND is_active = 1 LIMIT 1', [productId]);
  if (!products.length) return NextResponse.json({ error: 'This product is unavailable.' }, { status: 404 });
  await pool.query('INSERT IGNORE INTO customer_wishlist_items (customer_id, product_id) VALUES (?, ?)', [customer.id, productId]);
  return NextResponse.json({ ok: true });
}

export async function DELETE(req: NextRequest) {
  const customer = await getCustomerFromRequest(req);
  if (!customer) return NextResponse.json({ error: 'Sign in to edit your wishlist.' }, { status: 401 });
  const body = await req.json().catch(() => null) as { productId?: unknown } | null;
  const productId = Number(body?.productId);
  if (!Number.isSafeInteger(productId) || productId < 1) return NextResponse.json({ error: 'Choose a valid product.' }, { status: 400 });
  await ensureWishlistTable();
  await pool.query('DELETE FROM customer_wishlist_items WHERE customer_id = ? AND product_id = ?', [customer.id, productId]);
  return NextResponse.json({ ok: true });
}
