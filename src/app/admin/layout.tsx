import './admin.css';
import { getCurrentUser } from '@/lib/auth';
import { pool } from '@/lib/db';
import { logoutAction } from './actions';
import AdminShell from './AdminShell';

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const user = await getCurrentUser();

  if (!user) return <div className="adm">{children}</div>;

  let pending = 0;
  try {
    const [[r]]: any = await pool.query("SELECT COUNT(*) AS c FROM orders WHERE status = 'pending'");
    pending = Number(r.c) || 0;
  } catch {
    /* orders table missing: just no badge */
  }

  return (
    <div className="adm">
      <AdminShell user={{ name: user.name, role: user.role }} pending={pending} logout={logoutAction}>
        {children}
      </AdminShell>
    </div>
  );
}
