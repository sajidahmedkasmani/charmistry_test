import { NextRequest, NextResponse } from 'next/server';
import { pool } from '@/lib/db';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const email = String(body?.email ?? '').trim().toLowerCase();
    if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: 'Please enter a valid email address.' }, { status: 400 });
    }
    await pool.query('INSERT IGNORE INTO newsletter_subscribers (email) VALUES (?)', [email]);
    return NextResponse.json({ ok: true, message: 'You are on the list. Thank you!' });
  } catch (error) {
    console.error('Newsletter signup failed:', error);
    return NextResponse.json({ error: 'We could not save your email right now. Please try again.' }, { status: 500 });
  }
}
