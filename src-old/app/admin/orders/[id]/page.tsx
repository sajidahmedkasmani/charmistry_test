import Link from 'next/link';
import { notFound } from 'next/navigation';
import { pool } from '@/lib/db';
import { requireAuth } from '@/lib/auth';
import { updateOrderStatus } from '../../actions';
import { formatPKR } from '@/lib/bracelet-config';
import { BraceletPreview } from '@/components/CharmBar/BraceletPreview';
import { CharmSvg } from '@/lib/charms-svg';
import type { CustomBraceletData } from '@/lib/types';

export const dynamic = 'force-dynamic';

export default async function OrderDetailPage({ params }: { params: Promise<{ id: string }> }) {
  await requireAuth();
  const { id } = await params;

  const [orderRows]: any = await pool.query('SELECT * FROM orders WHERE id = ?', [id]);
  const order = orderRows?.[0];
  if (!order) notFound();

  const [itemRows]: any = await pool.query('SELECT * FROM order_items WHERE order_id = ?', [id]);
  const items = itemRows as any[];

  return (
    <div className="max-w-5xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <Link href="/admin/orders" className="text-xs font-semibold text-gray-500 hover:text-gray-900">
            ← Back to All Orders
          </Link>
          <h1 className="text-3xl font-bold text-gray-900 mt-1">Order #{order.id}</h1>
        </div>

        {/* Status Updater */}
        <form action={updateOrderStatus} className="flex items-center gap-2 bg-white px-4 py-2.5 rounded-xl border border-gray-200 shadow-sm">
          <input type="hidden" name="id" value={order.id} />
          <label className="text-xs font-bold text-gray-500">Status:</label>
          <select
            name="status"
            defaultValue={order.status}
            className="p-1.5 border rounded-lg text-sm font-semibold bg-white"
          >
            {['pending', 'confirmed', 'crafting', 'shipped', 'delivered', 'cancelled'].map(s => (
              <option key={s} value={s}>
                {s.toUpperCase()}
              </option>
            ))}
          </select>
          <button className="px-3.5 py-1.5 rounded-lg bg-[#6d172b] text-white text-xs font-bold hover:bg-[#521020]">
            Update
          </button>
        </form>
      </div>

      {/* Customer & Order Summary */}
      <div className="grid md:grid-cols-3 gap-4">
        <div className="md:col-span-2 bg-white rounded-2xl border border-gray-200 p-5 shadow-sm space-y-1.5 text-sm">
          <h2 className="font-bold text-gray-900 text-base mb-2">Customer &amp; Shipping</h2>
          <p><strong className="text-gray-600">Name:</strong> {order.customer_name}</p>
          <p><strong className="text-gray-600">Email:</strong> {order.customer_email}</p>
          <p><strong className="text-gray-600">Phone:</strong> {order.customer_phone || '—'}</p>
          <p><strong className="text-gray-600">Address:</strong> {order.shipping_address || '—'}</p>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm flex flex-col justify-between">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-gray-400">Order Total</span>
            <p className="text-3xl font-black text-[#6d172b] mt-1">{formatPKR(order.total)}</p>
          </div>
          <p className="text-xs text-gray-500 mt-3">
            Placed: {order.created_at ? new Date(order.created_at).toLocaleString() : '—'}
          </p>
        </div>
      </div>

      {/* Items & Visual Custom Bracelet Assembly View */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-gray-900">Ordered Items ({items.length})</h2>

        {items.map(item => {
          const custom: CustomBraceletData | null = item.custom_data
            ? typeof item.custom_data === 'string'
              ? JSON.parse(item.custom_data)
              : item.custom_data
            : null;

          const placedList =
            custom?.placedCharms && custom.placedCharms.length > 0
              ? custom.placedCharms
              : (custom?.charms ?? []).map(k => ({ svg_key: k, name: k, emoji: null, price: 0, a: 1.57 }));

          return (
            <div key={item.id} className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
              <div className="flex flex-wrap justify-between items-start gap-2 pb-4 border-b border-gray-100">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-lg text-gray-900">{item.name}</span>
                    {item.item_type === 'custom_bracelet' && (
                      <span className="px-2.5 py-0.5 rounded-full bg-[#6d172b] text-white text-[10px] font-bold uppercase tracking-wider">
                        Custom Bracelet
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-gray-500 mt-0.5">Quantity: {item.quantity ?? 1}</p>
                </div>
                <span className="font-bold text-lg text-[#6d172b]">{formatPKR(item.price)}</span>
              </div>

              {item.item_type === 'custom_bracelet' && custom && (
                <div className="mt-5 grid lg:grid-cols-[360px_1fr] gap-6 items-start">
                  {/* EXACT VISUAL BRACELET AS BUILT BY CUSTOMER */}
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-2">
                      Visual Bracelet Preview (Exact Layout)
                    </p>
                    <BraceletPreview
                      colorHex={custom.chainColorHex || '#d4af37'}
                      designStyle={custom.chainDesign || 'cable'}
                      size={custom.size || 'M'}
                      placedCharms={custom.placedCharms}
                      charmKeys={custom.charms}
                    />
                  </div>

                  {/* JEWELER ASSEMBLY SPEC SHEET */}
                  <div className="space-y-4">
                    <div className="grid sm:grid-cols-3 gap-3">
                      <div className="rounded-xl bg-[#fcf8f3] border border-[#ebd9c8] p-3">
                        <span className="block text-[10px] font-bold uppercase tracking-wider text-[#9b6c2c]">
                          Chain &amp; Design
                        </span>
                        <span className="font-bold text-sm text-gray-900">{custom.chainName}</span>
                        <span className="block text-xs text-gray-500 capitalize">
                          {custom.chainDesign || 'cable'} links
                        </span>
                      </div>
                      <div className="rounded-xl bg-[#fcf8f3] border border-[#ebd9c8] p-3">
                        <span className="block text-[10px] font-bold uppercase tracking-wider text-[#9b6c2c]">
                          Color / Finish
                        </span>
                        <div className="flex items-center gap-2 mt-0.5">
                          <span
                            className="w-3.5 h-3.5 rounded-full border border-black/20 shrink-0"
                            style={{ backgroundColor: custom.chainColorHex || '#d4af37' }}
                          />
                          <span className="font-bold text-sm text-gray-900">
                            {custom.chainColor || 'Standard'}
                          </span>
                        </div>
                      </div>
                      <div className="rounded-xl bg-[#fcf8f3] border border-[#ebd9c8] p-3">
                        <span className="block text-[10px] font-bold uppercase tracking-wider text-[#9b6c2c]">
                          Wrist Size
                        </span>
                        <span className="font-bold text-sm text-gray-900">
                          {custom.sizeLabel || custom.size || 'M'}
                        </span>
                      </div>
                    </div>

                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-2">
                        Assembly Order (Left → Right, {placedList.length} Charms)
                      </p>
                      <div className="grid sm:grid-cols-2 gap-2">
                        {placedList.map((ch, idx) => (
                          <div
                            key={`${ch.svg_key}-${idx}`}
                            className="flex items-center justify-between rounded-xl border border-gray-200 bg-gray-50 px-3 py-2"
                          >
                            <div className="flex items-center gap-2.5">
                              <span className="w-5 h-5 rounded-full bg-[#6d172b] text-white text-[10px] font-bold grid place-items-center">
                                {idx + 1}
                              </span>
                              <span className="text-2xl leading-none">
                                <CharmSvg
                                  id={ch.svg_key}
                                  emoji={ch.emoji}
                                  bailColor={custom.chainColorHex || '#d4af37'}
                                />
                              </span>
                              <div>
                                <div className="text-xs font-bold text-gray-900">{ch.name}</div>
                                <div className="text-[10px] text-gray-500">key: {ch.svg_key}</div>
                              </div>
                            </div>
                            {Number(ch.price) > 0 && (
                              <span className="text-xs font-semibold text-gray-600">
                                {formatPKR(ch.price)}
                              </span>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
