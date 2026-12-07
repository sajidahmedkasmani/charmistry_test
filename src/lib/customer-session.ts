import { createHash, randomBytes } from 'crypto';
import type { NextRequest, NextResponse } from 'next/server';
import { pool } from '@/lib/db';

const COOKIE_NAME = 'customer_session';
const SESSION_DAYS = 30;

export type CustomerAccount = {
  id: number;
  name: string;
  email: string;
};

function hashToken(token: string) {
  return createHash('sha256').update(token).digest('hex');
}

export async function getCustomerFromRequest(req: NextRequest): Promise<CustomerAccount | null> {
  const token = req.cookies.get(COOKIE_NAME)?.value;
  if (!token || !/^[a-f0-9]{64}$/.test(token)) return null;

  const [rows] = await pool.query(
    `SELECT a.id, a.name, a.email
     FROM customer_sessions s
     JOIN customer_accounts a ON a.id = s.customer_id
     WHERE s.token_hash = ? AND s.expires_at > NOW()
     LIMIT 1`,
    [hashToken(token)]
  );
  return (rows as CustomerAccount[])[0] ?? null;
}

export async function createCustomerSession(customerId: number, response: NextResponse) {
  const token = randomBytes(32).toString('hex');
  await pool.query('DELETE FROM customer_sessions WHERE expires_at <= NOW()');
  await pool.query(
    'INSERT INTO customer_sessions (customer_id, token_hash, expires_at) VALUES (?, ?, ?)',
    [customerId, hashToken(token), new Date(Date.now() + SESSION_DAYS * 24 * 60 * 60 * 1000)]
  );
  response.cookies.set(COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: SESSION_DAYS * 24 * 60 * 60,
  });
}

export async function clearCustomerSession(req: NextRequest, response: NextResponse) {
  const token = req.cookies.get(COOKIE_NAME)?.value;
  if (token && /^[a-f0-9]{64}$/.test(token)) {
    await pool.query('DELETE FROM customer_sessions WHERE token_hash = ?', [hashToken(token)]);
  }
  response.cookies.set(COOKIE_NAME, '', {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: 0,
  });
}
