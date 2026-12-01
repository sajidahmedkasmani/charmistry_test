import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { pool } from './db';
import type { RowDataPacket } from 'mysql2';

export type Role = 'super_admin' | 'admin' | 'staff';
export type User = {
  id: number;
  name: string;
  email: string;
  role: Role;
  is_active: number;
};

const COOKIE = 'session';

// Simple session: cookie mein user id store karte hain (production mein JWT/signed cookie better)
export async function setSession(userId: number) {
  (await cookies()).set(COOKIE, String(userId), {
    httpOnly: true,
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60 * 24 * 7,
  });
}

export async function clearSession() {
  (await cookies()).delete(COOKIE);
}

export async function getCurrentUser(): Promise<User | null> {
  const id = (await cookies()).get(COOKIE)?.value;
  if (!id) return null;
  const [rows] = await pool.query<RowDataPacket[]>(
    'SELECT id, name, email, role, is_active FROM users WHERE id = ? AND is_active = 1',
    [id]
  );
  return (rows[0] as User) ?? null;
}

export async function requireAuth(minRole: Role = 'staff'): Promise<User> {
  const user = await getCurrentUser();
  if (!user) redirect('/admin/login');
  const rank: Record<Role, number> = { staff: 1, admin: 2, super_admin: 3 };
  if (rank[user.role] < rank[minRole]) redirect('/admin?denied=1');
  return user;
}

export function can(user: User, action: 'manage_users' | 'delete' | 'edit' | 'view'): boolean {
  if (user.role === 'super_admin') return true;
  if (user.role === 'admin') return action !== 'manage_users';
  if (user.role === 'staff') return action === 'view' || action === 'edit';
  return false;
}