import { pool } from '@/lib/db';
import { requireAuth } from '@/lib/auth';
import { deleteSubscriber } from '../actions';
import ConfirmButton from '../homepage/ConfirmButton';

export const dynamic = 'force-dynamic';

type Subscriber = { id: number; email: string; created_at: Date };

export default async function SubscribersAdminPage() {
  await requireAuth('admin');
  const [result]: any = await pool.query(
    'SELECT id, email, created_at FROM newsletter_subscribers ORDER BY id DESC LIMIT 1000'
  );
  const subscribers = result as Subscriber[];

  return <div className="mx-auto max-w-4xl space-y-6">
    <header className="flex flex-wrap items-end justify-between gap-4">
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#9b6c2c]">Customer community</p>
        <h1 className="mt-1 text-3xl font-bold text-gray-900">Newsletter subscribers</h1>
        <p className="mt-2 text-sm text-gray-500">{subscribers.length} latest email sign-ups.</p>
      </div>
      {subscribers.length > 0 && <a href="/api/admin/subscribers" className="rounded-full border border-gray-300 bg-white px-5 py-2.5 text-sm font-semibold text-gray-800 hover:border-[#6d172b] hover:text-[#6d172b]">Download CSV</a>}
    </header>
    {subscribers.length === 0 ? <div className="rounded-2xl border border-dashed border-gray-300 bg-white p-10 text-center text-sm text-gray-500">No one has subscribed yet.</div> : <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
      <div className="grid grid-cols-[1fr_140px_90px] gap-3 border-b border-gray-100 bg-[#faf7f2] px-5 py-3 text-[11px] font-bold uppercase tracking-wider text-gray-500"><span>Email</span><span>Date joined</span><span className="text-right">Action</span></div>
      {subscribers.map(row => <div key={row.id} className="grid grid-cols-[1fr_140px_90px] items-center gap-3 border-b border-gray-100 px-5 py-4 last:border-0">
        <span className="truncate text-sm font-medium text-gray-900">{row.email}</span>
        <span className="text-xs text-gray-500">{new Date(row.created_at).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
        <form className="text-right"><input type="hidden" name="id" value={row.id} /><ConfirmButton action={deleteSubscriber} label="Remove" message={`Remove ${row.email} from the subscriber list?`} className="text-xs font-semibold text-red-700 hover:underline" /></form>
      </div>)}
    </div>}
  </div>;
}
