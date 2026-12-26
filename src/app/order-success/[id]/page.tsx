import Link from 'next/link';
import { CheckCircle2, Sparkles, ArrowRight } from 'lucide-react';
import { pool } from '@/lib/db';
import { formatPKR } from '@/lib/bracelet-config';
import { BraceletPreview } from '@/components/CharmBar/BraceletPreview';
import type { CustomBraceletData } from '@/lib/types';
import type { RowDataPacket } from 'mysql2';

export const dynamic = 'force-dynamic';

type OrderRow = RowDataPacket & {
  id: number;
  customer_name: string;
  total: number;
};

type OrderItemRow = RowDataPacket & {
  id: number;
  name: string;
  price: number;
  quantity: number;
  item_type: string;
  custom_data: string | CustomBraceletData | null;
};

export default async function OrderSuccess({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ email?: string }>;
}) {
  const [{ id }, { email }] = await Promise.all([params, searchParams]);
  const [orderRows] = await pool.query<OrderRow[]>('SELECT * FROM orders WHERE id = ?', [id]);
  const [itemRows] = await pool.query<OrderItemRow[]>('SELECT * FROM order_items WHERE order_id = ?', [id]);

  const order = orderRows?.[0];
  const items = itemRows ?? [];

  return (
    <div className="bg-[#fbf8f3] min-h-screen py-14 px-4 sm:px-6">
      <div className="max-w-3xl mx-auto rounded-[32px] border border-[#e7d8c9] bg-white p-6 sm:p-10 shadow-sm">
        <div className="text-center border-b border-[#f0e3d6] pb-6">
          <div className="w-14 h-14 mx-auto rounded-full bg-emerald-50 text-emerald-700 grid place-items-center mb-3">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#9b6c2c]">
            Order Confirmed
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#103942] mt-1">
            Thank You{order ? `, ${order.customer_name}` : ''}!
          </h1>
          <p className="mt-2 text-sm text-[#664e53]">
            Your order number is <strong className="text-[#103942]">#{id}</strong>. Our studio has received your design and will confirm via phone shortly.
          </p>
          {email === 'sent' ? (
            <p className="mt-2 text-sm text-emerald-700">Order confirmation email sent.</p>
          ) : email === 'not-configured' ? (
            <p className="mt-2 text-sm text-[#6f575c]">Your order is confirmed. Email confirmations will be available once email delivery is configured.</p>
          ) : email === 'failed' ? (
            <p className="mt-2 text-sm text-amber-700">Your order is confirmed, but we could not send the email. Please contact support if needed.</p>
          ) : null}
        </div>

        {items.length > 0 && (
          <div className="mt-6 space-y-4">
            <h2 className="font-serif text-xl font-bold text-[#103942]">Your Ordered Pieces</h2>
            {items.map(item => {
              const custom: CustomBraceletData | null = item.custom_data
                ? typeof item.custom_data === 'string'
                  ? JSON.parse(item.custom_data)
                  : item.custom_data
                : null;

              return (
                <div key={item.id} className="rounded-2xl border border-[#efe2d5] bg-[#fcf9f5] p-4">
                  <div className="flex justify-between items-start gap-3">
                    <div>
                      <p className="font-bold text-sm text-[#103942]">{item.name}</p>
                      {custom && (
                        <p className="text-xs text-[#6f575c] mt-0.5">
                          Chain: {custom.chainName} ({custom.chainColor || 'Standard'}) · Size: {custom.sizeLabel || custom.size || 'M'}
                        </p>
                      )}
                    </div>
                    <span className="font-bold text-sm text-[#103942]">{formatPKR(item.price)}</span>
                  </div>

                  {item.item_type.startsWith('custom_') && item.item_type !== 'custom_locket' && custom && (
                    <div className="mt-3 max-w-sm">
                      <BraceletPreview
                        variant={custom.jewelryType || (item.item_type === 'custom_necklace' ? 'necklace' : 'bracelet')}
                        colorHex={custom.chainColorHex || '#d4af37'}
                        designStyle={custom.chainDesign || 'cable'}
                        imageUrl={custom.chainImageUrl}
                        size={custom.size || 'M'}
                        placedCharms={custom.placedCharms}
                        charmKeys={custom.charms}
                        compact
                      />
                    </div>
                  )}
                </div>
              );
            })}

            {order && (
              <div className="flex justify-between items-center pt-3 border-t border-[#e5d5c5] font-bold">
                <span className="text-xs uppercase tracking-wider text-[#6f575c]">Total (Cash on Delivery)</span>
                <span className="font-serif text-2xl text-[#103942]">{formatPKR(order.total)}</span>
              </div>
            )}
          </div>
        )}

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/charm-bar"
            className="inline-flex items-center gap-2 rounded-full bg-[#103942] px-6 py-3 text-xs font-bold text-white hover:bg-[#0a2930] transition"
          >
            <Sparkles className="w-4 h-4 text-[#f7dca1]" /> Design Another Bracelet
          </Link>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 rounded-full border border-[#d6c2ae] bg-white px-6 py-3 text-xs font-bold text-[#103942] hover:border-[#103942] transition"
          >
            Continue Shopping <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
