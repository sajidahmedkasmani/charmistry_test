import { pool } from '@/lib/db';
import { requireAuth } from '@/lib/auth';
import { deleteSubscriber } from '../actions';
import ConfirmButton from '../homepage/ConfirmButton';

export const dynamic = 'force-dynamic';

export default async function SubscribersAdmin() {
  await requireAuth('staff');
  let rows: any[] = [];
  let missingTable = false;
  try {
    const [r]: any = await pool.query('SELECT id, email, created_at FROM newsletter_subscribers ORDER BY id DESC LIMIT 1000');
    rows = r;
  } catch {
    missingTable = true;
  }

  return (
    <div className="max-w-3xl space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Subscribers</h1>
          <p className="text-sm text-gray-500 mt-1">{rows.length} email{rows.length === 1 ? '' : 's'} from the homepage newsletter form.</p>
        </div>
        {rows.length > 0 && (
          <a
            href="/api/admin/subscribers"
            className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-bold text-gray-800 hover:border-[#6d172b] hover:text-[#6d172b] transition"
          >
            Download CSV
          </a>
        )}
      </div>

      {missingTable ? (
        <p className="rounded-xl bg-amber-50 border border-amber-200 px-4 py-3 text-sm text-amber-900">
          The subscribers table does not exist yet. Run <code>db/001_homepage.sql</code> on your database.
        </p>
      ) : rows.length === 0 ? (
        <p className="bg-white rounded-2xl border border-gray-200 p-6 text-sm text-gray-500">No subscribers yet.</p>
      ) : (
        <ul className="bg-white rounded-2xl border border-gray-200 shadow-sm divide-y">
          {rows.map(r => (
            <li key={r.id} className="flex items-center justify-between gap-4 px-4 py-3">
              <div className="min-w-0">
                <p className="text-sm font-semibold text-gray-900 truncate">{r.email}</p>
                <p className="text-xs text-gray-500">{new Date(r.created_at).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}</p>
              </div>
              <form>
                <input type="hidden" name="id" value={r.id} />
                <ConfirmButton
                  action={deleteSubscriber}
                  label="Remove"
                  message={`Remove ${r.email}?`}
                  className="text-xs font-bold text-red-700 hover:underline"
                />
              </form>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
