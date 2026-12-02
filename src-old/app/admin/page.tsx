import { pool } from '@/lib/db';
import { requireAuth } from '@/lib/auth';
import { formatPKR } from '@/lib/bracelet-config';
import Link from 'next/link';

export const dynamic = 'force-dynamic';

export default async function AdminDashboard() {
  await requireAuth();
  const [[p]]: any = await pool.query('SELECT COUNT(*) as c FROM products');
  const [[ch]]: any = await pool.query('SELECT COUNT(*) as c FROM charms');
  const [[cn]]: any = await pool.query('SELECT COUNT(*) as c FROM chains');
  const [[o]]: any = await pool.query('SELECT COUNT(*) as c FROM orders');
  const [recent]: any = await pool.query(`
    SELECT o.*,
      SUM(CASE WHEN oi.item_type = 'custom_bracelet' THEN 1 ELSE 0 END) AS custom_count
    FROM orders o
    LEFT JOIN order_items oi ON oi.order_id = o.id
    GROUP BY o.id
    ORDER BY o.id DESC LIMIT 8
  `);

  const cards = [
    { label: 'Orders', count: o.c, href: '/admin/orders' },
    { label: 'Chains', count: cn.c, href: '/admin/chains' },
    { label: 'Charms', count: ch.c, href: '/admin/charms' },
    { label: 'Products', count: p.c, href: '/admin/products' },
  ];

  return (
    <div className="max-w-5xl space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-sm text-gray-500 mt-1">Manage chains, charms, products, and inspect custom bracelet orders.</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {cards.map(c => (
          <Link
            key={c.label}
            href={c.href}
            className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm hover:shadow-md hover:border-[#6d172b]/40 transition"
          >
            <p className="text-xs font-bold uppercase tracking-wider text-gray-400">{c.label}</p>
            <p className="text-3xl font-black text-gray-900 mt-1">{c.count}</p>
          </Link>
        ))}
      </div>

      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-xl font-bold text-gray-900">Recent Orders</h2>
          <Link href="/admin/orders" className="text-xs font-bold text-[#6d172b] hover:underline">
            View All Orders →
          </Link>
        </div>
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm divide-y">
          {recent.map((r: any) => (
            <Link
              key={r.id}
              href={`/admin/orders/${r.id}`}
              className="flex justify-between items-center p-4 hover:bg-gray-50 transition"
            >
              <div className="flex items-center gap-2.5">
                <span className="font-semibold text-gray-900">
                  #{r.id} — {r.customer_name}
                </span>
                <span className="px-2 py-0.5 rounded-full bg-gray-100 text-gray-700 text-[10px] font-bold uppercase">
                  {r.status}
                </span>
                {Number(r.custom_count) > 0 && (
                  <span className="px-2 py-0.5 rounded-full bg-[#6d172b]/10 text-[#6d172b] text-[10px] font-bold">
                    ✦ Custom Bracelet
                  </span>
                )}
              </div>
              <span className="font-bold text-sm text-[#6d172b]">{formatPKR(r.total)}</span>
            </Link>
          ))}
          {recent.length === 0 && <p className="p-6 text-sm text-gray-500">No orders yet.</p>}
        </div>
      </div>
    </div>
  );
}
