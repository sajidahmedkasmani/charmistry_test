import Link from 'next/link';
import { notFound } from 'next/navigation';
import { pool } from '@/lib/db';
import { requireAuth } from '@/lib/auth';
import { updateOrderStatus } from '../../actions';
import { formatPKR } from '@/lib/bracelet-config';
import { BraceletPreview } from '@/components/CharmBar/BraceletPreview';
import { CharmSvg } from '@/lib/charms-svg';
import type { CustomBraceletData } from '@/lib/types';
import { ArrowLeft } from 'lucide-react';
import { Chip, Glass, STATUS_TONE } from '../../ui';

export const dynamic = 'force-dynamic';

export default async function OrderDetailPage({ params }: { params: Promise<{ id: string }> }) {
  await requireAuth();
  const { id } = await params;

  const [orderRows]: any = await pool.query('SELECT * FROM orders WHERE id = ?', [id]);
  const order = orderRows?.[0];
  if (!order) notFound();

  const [itemRows]: any = await pool.query('SELECT * FROM order_items WHERE order_id = ?', [id]);
  const items = itemRows as any[];

  const spec = 'adm-soft p-3.5';
  const specLabel = 'adm-dim block text-[11px] font-bold';

  return (
    <div className="space-y-6">
      <div className="adm-in flex flex-wrap items-end justify-between gap-4">
        <div>
          <Link href="/admin/orders" className="adm-dim inline-flex items-center gap-1.5 text-sm font-semibold hover:text-white">
            <ArrowLeft className="h-4 w-4" /> All orders
          </Link>
          <div className="mt-2 flex flex-wrap items-center gap-3">
            <h1 className="font-editorial text-[clamp(2.4rem,7vw,3.6rem)] leading-none">Order #{order.id}</h1>
            <Chip tone={STATUS_TONE[order.status] ?? 'neutral'}>{order.status}</Chip>
          </div>
        </div>

        <form action={updateOrderStatus} className="adm-glass flex w-full items-center gap-2 p-2.5 sm:w-auto">
          <input type="hidden" name="id" value={order.id} />
          <label htmlFor="status" className="sr-only">Status</label>
          <select id="status" name="status" defaultValue={order.status} className="adm-input !min-h-[44px] flex-1 !rounded-full capitalize sm:w-44">
            {['pending', 'confirmed', 'crafting', 'shipped', 'delivered', 'cancelled'].map(s => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
          <button className="adm-btn adm-btn-primary adm-btn-sm">Update</button>
        </form>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Glass className="space-y-2.5 p-5 text-sm md:col-span-2 sm:p-6">
          <h2 className="font-editorial mb-3 text-3xl leading-none">Customer &amp; shipping</h2>
          <p><span className="adm-dim">Name </span><br className="sm:hidden" /><strong>{order.customer_name}</strong></p>
          <p><span className="adm-dim">Email </span><br className="sm:hidden" /><strong className="break-all">{order.customer_email}</strong></p>
          <p><span className="adm-dim">Phone </span><br className="sm:hidden" />
            {order.customer_phone ? <a href={`tel:${order.customer_phone}`} className="font-bold text-[color:var(--a-gold)]">{order.customer_phone}</a> : '—'}
          </p>
          <p><span className="adm-dim">Address </span><br className="sm:hidden" /><strong>{order.shipping_address || '—'}</strong></p>
        </Glass>

        <Glass className="flex flex-col justify-between p-5 sm:p-6" delay={0.08}>
          <div>
            <span className="adm-dim text-xs font-semibold">Order total</span>
            <p className="font-editorial mt-1 text-5xl leading-none text-[color:var(--a-gold)]">{formatPKR(order.total)}</p>
          </div>
          <p className="adm-dim mt-4 text-xs">Placed {order.created_at ? new Date(order.created_at).toLocaleString() : '—'}</p>
        </Glass>
      </div>

      <div className="space-y-4">
        <h2 className="font-editorial text-3xl leading-none">Ordered items ({items.length})</h2>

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

          const isCustomPiece = item.item_type.startsWith('custom_') && item.item_type !== 'custom_locket';
          const jewelryType = custom?.jewelryType ?? (item.item_type === 'custom_necklace' ? 'necklace' : 'bracelet');

          return (
            <Glass key={item.id} className="p-5 sm:p-6" delay={0.12}>
              <div className="flex flex-wrap items-start justify-between gap-2 border-b border-white/10 pb-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-lg font-bold">{item.name}</span>
                    {isCustomPiece && (
                      <Chip tone="gold">Custom {jewelryType.replaceAll('_', ' ')}</Chip>
                    )}
                  </div>
                  <p className="adm-dim mt-0.5 text-xs">Quantity {item.quantity ?? 1}</p>
                </div>
                <span className="text-lg font-bold text-[color:var(--a-gold)]">{formatPKR(item.price)}</span>
              </div>

              {isCustomPiece && custom && (
                <div className="mt-5 grid items-start gap-6 lg:grid-cols-[360px_1fr]">
                  <div>
                    <p className="adm-dim mb-2 text-xs font-bold">Exact layout built by the customer</p>
                    <div className="overflow-hidden rounded-2xl bg-[#fbf5ee] p-2">
                      <BraceletPreview
                        variant={jewelryType}
                        colorHex={custom.chainColorHex || '#d4af37'}
                        designStyle={custom.chainDesign || 'cable'}
                        imageUrl={custom.chainImageUrl}
                        size={custom.size || 'M'}
                        placedCharms={custom.placedCharms}
                        charmKeys={custom.charms}
                      />
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="grid gap-3 sm:grid-cols-3">
                      <div className={spec}>
                        <span className={specLabel}>Chain &amp; design</span>
                        <span className="text-sm font-bold">{custom.chainName}</span>
                        <span className="adm-dim block text-xs capitalize">{custom.chainDesign || 'cable'} links</span>
                      </div>
                      <div className={spec}>
                        <span className={specLabel}>Colour / finish</span>
                        <div className="mt-0.5 flex items-center gap-2">
                          <span className="h-3.5 w-3.5 shrink-0 rounded-full border border-white/30" style={{ backgroundColor: custom.chainColorHex || '#d4af37' }} />
                          <span className="text-sm font-bold">{custom.chainColor || 'Standard'}</span>
                        </div>
                      </div>
                      <div className={spec}>
                        <span className={specLabel}>{jewelryType === 'necklace' ? 'Necklace length' : jewelryType === 'bracelet' ? 'Wrist size' : 'Charm size'}</span>
                        <span className="text-sm font-bold">{custom.sizeLabel || custom.size || 'M'}</span>
                      </div>
                    </div>

                    <div>
                      <p className="adm-dim mb-2 text-xs font-bold">Assembly order, left to right ({placedList.length} charms)</p>
                      <ol className="grid gap-2 sm:grid-cols-2">
                        {placedList.map((ch, idx) => (
                          <li key={`${ch.svg_key}-${idx}`} className="adm-soft flex items-center justify-between gap-3 px-3 py-2.5">
                            <div className="flex min-w-0 items-center gap-3">
                              <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[color:var(--a-gold)] text-[11px] font-bold text-[color:var(--a-gold-ink)]">{idx + 1}</span>
                              <span className="text-2xl leading-none">
                                <CharmSvg id={ch.svg_key} emoji={ch.emoji} bailColor={custom.chainColorHex || '#d4af37'} />
                              </span>
                              <div className="min-w-0">
                                <div className="truncate text-sm font-bold">{ch.name}</div>
                                <div className="adm-dim text-[11px]">key: {ch.svg_key}</div>
                              </div>
                            </div>
                            {Number(ch.price) > 0 && <span className="adm-dim shrink-0 text-xs font-semibold">{formatPKR(ch.price)}</span>}
                          </li>
                        ))}
                      </ol>
                    </div>
                  </div>
                </div>
              )}
            </Glass>
          );
        })}
      </div>
    </div>
  );
}
