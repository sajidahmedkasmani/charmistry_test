import Link from 'next/link';
import { ShoppingBag, Clock, Banknote, Gem, Link2, Sparkles, LayoutTemplate, ChevronRight } from 'lucide-react';
import { pool } from '@/lib/db';
import { requireAuth } from '@/lib/auth';
import { formatPKR } from '@/lib/bracelet-config';
import { Chip, Glass, PageHeader, Empty, STATUS_TONE } from './ui';

export const dynamic = 'force-dynamic';

export default async function AdminDashboard() {
  const me = await requireAuth();
  const [[p]]: any = await pool.query('SELECT COUNT(*) as c FROM products');
  const [[ch]]: any = await pool.query('SELECT COUNT(*) as c FROM charms');
  const [[cn]]: any = await pool.query('SELECT COUNT(*) as c FROM chains');
  const [[o]]: any = await pool.query('SELECT COUNT(*) as c FROM orders');
  const [[pend]]: any = await pool.query("SELECT COUNT(*) as c FROM orders WHERE status = 'pending'");
  const [[rev]]: any = await pool.query("SELECT COALESCE(SUM(total), 0) as s FROM orders WHERE status <> 'cancelled'");
  const [recent]: any = await pool.query(`
    SELECT o.*,
      SUM(CASE WHEN oi.item_type LIKE 'custom_%' AND oi.item_type != 'custom_locket' THEN 1 ELSE 0 END) AS custom_count
    FROM orders o
    LEFT JOIN order_items oi ON oi.order_id = o.id
    GROUP BY o.id
    ORDER BY o.id DESC LIMIT 8
  `);

  const stats = [
    { label: 'Revenue', value: formatPKR(rev.s), icon: Banknote, href: '/admin/orders', accent: true },
    { label: 'Orders', value: o.c, icon: ShoppingBag, href: '/admin/orders' },
    { label: 'Pending', value: pend.c, icon: Clock, href: '/admin/orders?status=pending' },
    { label: 'Products', value: p.c, icon: Gem, href: '/admin/products' },
  ];
  const quick = [
    { label: 'Chains', note: `${cn.c} styles`, icon: Link2, href: '/admin/chains' },
    { label: 'Charms', note: `${ch.c} in tray`, icon: Sparkles, href: '/admin/charms' },
    { label: 'Homepage', note: 'Hero videos', icon: LayoutTemplate, href: '/admin/homepage' },
  ];

  return (
    <div className="space-y-6">
      <PageHeader title={`Hello, ${me.name.split(' ')[0]}`} note="Here is how the atelier is doing today." />

      <div className="grid grid-cols-3 gap-3 sm:gap-4 lg:grid-cols-4">
        {stats.map((s, i) => (
          <Link
            key={s.label}
            href={s.href}
            style={{ ['--d' as string]: `${i * 0.06}s` }}
            className={`adm-glass adm-in group block p-3.5 transition hover:-translate-y-0.5 sm:p-6 ${s.accent ? 'col-span-3 lg:col-span-1' : ''}`}
          >
            <span className="grid h-10 w-10 place-items-center rounded-2xl bg-white/10 text-[color:var(--a-gold)] transition group-hover:bg-[color:var(--a-gold)] group-hover:text-[color:var(--a-gold-ink)]">
              <s.icon className="h-5 w-5" strokeWidth={1.8} />
            </span>
            <p className="adm-dim mt-4 text-xs font-semibold">{s.label}</p>
            <p className="font-editorial mt-0.5 whitespace-nowrap text-[clamp(1.9rem,3vw,2.8rem)] leading-none">{s.value}</p>
          </Link>
        ))}
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        {quick.map(q => (
          <Link key={q.label} href={q.href} className="adm-soft flex items-center gap-3.5 p-4">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-white/10 text-[color:var(--a-gold)]">
              <q.icon className="h-5 w-5" strokeWidth={1.8} />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block font-semibold">{q.label}</span>
              <span className="adm-dim text-xs">{q.note}</span>
            </span>
            <ChevronRight className="adm-dim h-4 w-4" />
          </Link>
        ))}
      </div>

      <Glass className="p-4 sm:p-6" delay={0.2}>
        <div className="mb-3 flex items-center justify-between gap-3">
          <h2 className="font-editorial text-3xl leading-none">Recent orders</h2>
          <Link href="/admin/orders" className="text-sm font-semibold text-[color:var(--a-gold)] hover:underline">
            View all
          </Link>
        </div>
        {recent.length === 0 ? (
          <Empty>No orders yet.</Empty>
        ) : (
          <ul className="space-y-2">
            {recent.map((r: any) => (
              <li key={r.id}>
                <Link href={`/admin/orders/${r.id}`} className="adm-soft flex items-center justify-between gap-3 p-3.5">
                  <div className="min-w-0">
                    <p className="truncate font-semibold">
                      #{r.id} · {r.customer_name}
                    </p>
                    <div className="mt-1.5 flex flex-wrap gap-1.5">
                      <Chip tone={STATUS_TONE[r.status] ?? 'neutral'}>{r.status}</Chip>
                      {Number(r.custom_count) > 0 && <Chip tone="gold">Custom piece</Chip>}
                    </div>
                  </div>
                  <span className="shrink-0 font-bold text-[color:var(--a-gold)]">{formatPKR(r.total)}</span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </Glass>
    </div>
  );
}
