import { pool } from '@/lib/db';
import { requireAuth } from '@/lib/auth';
import UsersClient from './UsersClient';

export default async function UsersAdmin() {
  await requireAuth('admin');
  // const [cats]: any = await pool.query('SELECT * FROM categories ORDER BY name');
  const [users]: any = await pool.query(
    'SELECT * FROM users'
  );

  return <UsersClient users={users} />;
}