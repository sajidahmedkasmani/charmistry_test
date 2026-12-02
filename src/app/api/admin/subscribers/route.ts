import { NextResponse } from 'next/server';
import { pool } from '@/lib/db';
import { requireAuth } from '@/lib/auth';

export const runtime = 'nodejs';

export async function GET() {
  try {
    await requireAuth('admin');
    const [rows] = await pool.query('SELECT email, created_at FROM newsletter_subscribers ORDER BY id DESC');
    const escape = (value: unknown) => `"${String(value ?? '').replace(/"/g, '""')}"`;
    const csv = ['Email,Subscribed At', ...(rows as { email: string; created_at: Date }[]).map(r =>
      `${escape(r.email)},${escape(new Date(r.created_at).toISOString())}`
    )].join('\r\n');
    return new NextResponse(csv, {
      headers: {
        'Content-Type': 'text/csv; charset=utf-8',
        'Content-Disposition': 'attachment; filename="charm-chain-subscribers.csv"',
        'Cache-Control': 'no-store',
      },
    });
  } catch {
    return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 });
  }
}
