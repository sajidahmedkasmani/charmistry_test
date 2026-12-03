import { NextResponse } from 'next/server';
import { pool } from '@/lib/db';
import { getCurrentUser } from '@/lib/auth';

export const runtime = 'nodejs';

export async function GET() {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: 'Not allowed' }, { status: 401 });
  const [rows]: any = await pool.query('SELECT email, created_at FROM newsletter_subscribers ORDER BY id DESC');
  const csv = ['email,subscribed_at', ...rows.map((r: any) => `${r.email},${new Date(r.created_at).toISOString()}`)].join('\n');
  return new Response(csv, {
    headers: {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': 'attachment; filename="subscribers.csv"',
    },
  });
}
