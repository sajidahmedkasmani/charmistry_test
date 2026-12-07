import { NextRequest, NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import type { RowDataPacket } from 'mysql2';
import { pool } from '@/lib/db';
import { clearCustomerSession, createCustomerSession, getCustomerFromRequest } from '@/lib/customer-session';

export const runtime = 'nodejs';

type AccountRow = RowDataPacket & {
  id: number;
  name: string;
  email: string;
  password_hash: string;
};

export async function GET(req: NextRequest) {
  return NextResponse.json({ customer: await getCustomerFromRequest(req) });
}

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null) as {
    mode?: string;
    name?: string;
    email?: string;
    password?: string;
  } | null;
  const mode = body?.mode;
  const email = String(body?.email ?? '').trim().toLowerCase();
  const password = String(body?.password ?? '');

  if (mode !== 'login' && mode !== 'register') {
    return NextResponse.json({ error: 'Choose login or create account.' }, { status: 400 });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || password.length < 8 || password.length > 128) {
    return NextResponse.json({ error: 'Enter a valid email and a password of at least 8 characters.' }, { status: 400 });
  }

  let customer: Pick<AccountRow, 'id' | 'name' | 'email'>;
  if (mode === 'register') {
    const name = String(body?.name ?? '').trim();
    if (name.length < 2 || name.length > 120) {
      return NextResponse.json({ error: 'Name must be between 2 and 120 characters.' }, { status: 400 });
    }

    try {
      const passwordHash = await bcrypt.hash(password, 12);
      const [result] = await pool.query(
        'INSERT INTO customer_accounts (name, email, password_hash) VALUES (?, ?, ?)',
        [name, email, passwordHash]
      );
      customer = { id: Number((result as { insertId: number }).insertId), name, email };
    } catch (error) {
      if ((error as { code?: string })?.code === 'ER_DUP_ENTRY') {
        return NextResponse.json({ error: 'An account with this email already exists. Please sign in.' }, { status: 409 });
      }
      throw error;
    }
  } else {
    const [rows] = await pool.query<AccountRow[]>(
      'SELECT id, name, email, password_hash FROM customer_accounts WHERE email = ? LIMIT 1',
      [email]
    );
    const account = rows[0];
    if (!account || !(await bcrypt.compare(password, account.password_hash))) {
      return NextResponse.json({ error: 'Email or password is incorrect.' }, { status: 401 });
    }
    customer = { id: account.id, name: account.name, email: account.email };
  }

  const response = NextResponse.json({ customer });
  await createCustomerSession(customer.id, response);
  return response;
}

export async function DELETE(req: NextRequest) {
  const response = NextResponse.json({ ok: true });
  await clearCustomerSession(req, response);
  return response;
}
