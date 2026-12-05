import { Download } from 'lucide-react';
import { pool } from '@/lib/db';
import { requireAuth } from '@/lib/auth';
import { deleteSubscriber } from '../actions';
import ConfirmButton from '../homepage/ConfirmButton';
import { Empty, Glass, PageHeader } from '../ui';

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
    <div>
      <PageHeader
        title="Subscribers"
        note={`${rows.length} email${rows.length === 1 ? '' : 's'} from the homepage newsletter form.`}
        action={
          rows.length > 0 ? (
            <a href="/api/admin/subscribers" className="adm-btn adm-btn-ghost adm-btn-sm">
              <Download className="h-4 w-4" /> Download CSV
            </a>
          ) : undefined
        }
      />

      {missingTable ? (
        <p className="adm-soft px-4 py-3 text-sm">
          The subscribers table does not exist yet. Run <code className="adm-col">db/001_homepage.sql</code> on your database.
        </p>
      ) : (
        <Glass className="p-3 sm:p-4" delay={0.06}>
          {rows.length === 0 ? (
            <Empty>No subscribers yet.</Empty>
          ) : (
            <ul className="space-y-2">
              {rows.map(r => (
                <li key={r.id} className="adm-soft flex items-center justify-between gap-3 px-4 py-3">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold">{r.email}</p>
                    <p className="adm-dim text-xs">
                      {new Date(r.created_at).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}
                    </p>
                  </div>
                  <form>
                    <input type="hidden" name="id" value={r.id} />
                    <ConfirmButton action={deleteSubscriber} label="Remove" message={`Remove ${r.email}?`} className="adm-btn adm-btn-danger adm-btn-sm" />
                  </form>
                </li>
              ))}
            </ul>
          )}
        </Glass>
      )}
    </div>
  );
}
