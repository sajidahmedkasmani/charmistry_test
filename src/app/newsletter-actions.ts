'use server';

import { pool } from '@/lib/db';

export type NewsletterState = { ok: boolean; message: string } | null;

export async function subscribeAction(_prev: NewsletterState, formData: FormData): Promise<NewsletterState> {
  // hidden field only bots fill in
  if (String(formData.get('company') ?? '')) return { ok: true, message: 'Thank you for subscribing.' };

  const email = String(formData.get('email') ?? '').trim().toLowerCase();
  if (email.length > 190 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    return { ok: false, message: 'Enter a valid email address.' };
  }

  try {
    await pool.query(
      'INSERT INTO newsletter_subscribers (email) VALUES (?) ON DUPLICATE KEY UPDATE email = email',
      [email]
    );
    return { ok: true, message: 'You are on the list. We will email you when new pieces arrive.' };
  } catch {
    return { ok: false, message: 'Could not subscribe right now. Please try again in a moment.' };
  }
}
