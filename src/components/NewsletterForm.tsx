'use client';

import { useState } from 'react';
import type { FormEvent } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

export default function NewsletterForm() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setMessage('');
    setError('');
    try {
      const response = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'Please try again.');
      setMessage(result.message || 'Thank you for subscribing.');
      setEmail('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="w-full max-w-md">
      <form onSubmit={submit} className="flex flex-col sm:flex-row gap-2">
        <label className="sr-only" htmlFor="newsletter-email">Email address</label>
        <input
          id="newsletter-email"
          type="email"
          required
          maxLength={254}
          value={email}
          onChange={event => setEmail(event.target.value)}
          placeholder="Your email address"
          className="min-w-0 flex-1 rounded-full border border-[#d9c7b7] bg-white px-5 py-3 text-sm text-[#231115] outline-none placeholder:text-[#9b8580] focus:border-[#6d172b]"
        />
        <button disabled={busy} className="inline-flex items-center justify-center gap-2 rounded-full bg-[#6d172b] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#521020] disabled:opacity-60">
          {busy ? 'Joining…' : 'Join the list'} <ArrowRight className="h-4 w-4" />
        </button>
      </form>
      {message && <p role="status" className="mt-3 flex items-center gap-2 text-xs text-green-800"><CheckCircle2 className="h-4 w-4" />{message}</p>}
      {error && <p role="alert" className="mt-3 text-xs text-red-700">{error}</p>}
    </div>
  );
}
