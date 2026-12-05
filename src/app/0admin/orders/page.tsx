import Link from 'next/link';
import { pool } from '@/lib/db';
import { requireAuth } from '@/lib/auth';
import { formatPKR } from '@/lib/bracelet-config';

export const dynamic = 'force-dynamic';

const STATUS_BADGE: Record<string, string> = {
  pending: 'bg-amber-100 text-amber-800',
  confirmed: 'bg-blue-100 text-blue-800',
  crafting: 'bg-purple-100 text-purple-800',
  shipped: 'bg-indigo-100 text-indigo-800',
  delivered: 'bg-emerald-100 text-emerald-800',
  cancelled: 'bg-red-100 text-red-800',
};

export default async function AdminOrdersPage() {
  await requireAuth();

  const [orders]: any = await pool.query(`
    SELECT o.*,
      COUNT(oi.id) AS item_count,
      SUM(CASE WHEN oi.item_type = 'custom_bracelet' THEN 1 ELSE 0 END) AS custom_count
    FROM orders o
    LEFT JOIN order_items oi ON oi.order_id = o.id
    GROUP BY o.id
    ORDER BY o.id DESC
  `);

  return (
    <div className="max-w-5xl space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Orders</h1>
        <p className="text-sm text-gray-500 mt-1">
          Click any order to view shipping info and inspect custom bracelet assembly diagrams.
        </p>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
        {orders.length === 0 ? (
          <p className="p-8 text-center text-sm text-gray-500">No orders placed yet.</p>
        ) : (
          <div className="divide-y divide-gray-100">
            {orders.map((o: any) => (
              <Link
                key={o.id}
                href={`/admin/orders/${o.id}`}
                className="flex flex-wrap items-center justify-between gap-4 p-4 hover:bg-gray-50 transition"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2.5">
                    <span className="font-bold text-gray-900">Order #{o.id}</span>
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold capitalize ${
                        STATUS_BADGE[o.status] ?? 'bg-gray-100 text-gray-700'
                      }`}
                    >
                      {o.status}
                    </span>
                    {Number(o.custom_count) > 0 && (
                      <span className="px-2.5 py-0.5 rounded-full bg-[#6d172b]/10 text-[#6d172b] text-[11px] font-bold">
                        ✦ {o.custom_count} Custom Bracelet{Number(o.custom_count) > 1 ? 's' : ''}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-gray-600">
                    {o.customer_name} · {o.customer_phone || o.customer_email} · {o.item_count} item(s)
                  </p>
                </div>

                <div className="text-right">
                  <p className="font-bold text-sm text-gray-900">{formatPKR(o.total)}</p>
                  <p className="text-[11px] text-gray-400">
                    {o.created_at ? new Date(o.created_at).toLocaleString() : ''}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
