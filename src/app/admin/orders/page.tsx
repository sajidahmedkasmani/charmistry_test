import Link from 'next/link';
import { pool } from '@/lib/db';
import { requireAuth } from '@/lib/auth';
import { formatPKR } from '@/lib/bracelet-config';
import { Chip, Glass, PageHeader, Empty, STATUS_TONE } from '../ui';

export const dynamic = 'force-dynamic';

const STATUSES = ['pending', 'confirmed', 'crafting', 'shipped', 'delivered', 'cancelled'];

export default async function AdminOrdersPage({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  await requireAuth();
  const { status } = await searchParams;
  const active = status && STATUSES.includes(status) ? status : '';

  const [orders]: any = await pool.query(
    `SELECT o.*,
      COUNT(oi.id) AS item_count,
      SUM(CASE WHEN oi.item_type LIKE 'custom_%' AND oi.item_type != 'custom_locket' THEN 1 ELSE 0 END) AS custom_count
     FROM orders o
     LEFT JOIN order_items oi ON oi.order_id = o.id
     ${active ? 'WHERE o.status = ?' : ''}
     GROUP BY o.id
     ORDER BY o.id DESC`,
    active ? [active] : []
  );
  const [counts]: any = await pool.query('SELECT status, COUNT(*) AS c FROM orders GROUP BY status');
  const countOf = (s: string) => Number(counts.find((c: any) => c.status === s)?.c ?? 0);
  const total = counts.reduce((n: number, c: any) => n + Number(c.c), 0);

  return (
    <div>
      <PageHeader title="Orders" note="Tap an order to see shipping details and the exact bracelet layout to assemble." />

      <div className="adm-scroll adm-in -mx-4 mb-5 flex gap-2 overflow-x-auto px-4 pb-1 lg:mx-0 lg:px-0" style={{ ['--d' as string]: '0.05s' }}>
        <Link href="/admin/orders" className="adm-pill" aria-current={!active}>
          All <span className="opacity-70">{total}</span>
        </Link>
        {STATUSES.map(s => (
          <Link key={s} href={`/admin/orders?status=${s}`} className="adm-pill capitalize" aria-current={active === s}>
            {s} <span className="opacity-70">{countOf(s)}</span>
          </Link>
        ))}
      </div>

      <Glass className="p-3 sm:p-4" delay={0.1}>
        {orders.length === 0 ? (
          <Empty>No orders {active ? `with status "${active}"` : 'placed yet'}.</Empty>
        ) : (
          <ul className="space-y-2">
            {orders.map((o: any) => (
              <li key={o.id}>
                <Link href={`/admin/orders/${o.id}`} className="adm-soft flex flex-wrap items-center justify-between gap-x-4 gap-y-2 p-4">
                  <div className="min-w-0 space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-bold">Order #{o.id}</span>
                      <Chip tone={STATUS_TONE[o.status] ?? 'neutral'}>{o.status}</Chip>
                      {Number(o.custom_count) > 0 && (
                        <Chip tone="gold">
                          {o.custom_count} custom piece{Number(o.custom_count) > 1 ? 's' : ''}
                        </Chip>
                      )}
                    </div>
                    <p className="adm-dim truncate text-sm">
                      {o.customer_name} · {o.customer_phone || o.customer_email} · {o.item_count} item{Number(o.item_count) === 1 ? '' : 's'}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-[color:var(--a-gold)]">{formatPKR(o.total)}</p>
                    <p className="adm-dim text-xs">{o.created_at ? new Date(o.created_at).toLocaleString('en-GB', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }) : ''}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </Glass>
    </div>
  );
}
