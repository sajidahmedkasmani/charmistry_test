'use client';

import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { subscribeAction, type NewsletterState } from '@/app/newsletter-actions';

function Submit() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="rounded-full bg-ink px-7 py-4 text-sm font-bold text-white transition hover:bg-wine disabled:opacity-60"
    >
      {pending ? 'Subscribing…' : 'Subscribe'}
    </button>
  );
}

export default function NewsletterForm() {
  const [state, action] = useActionState<NewsletterState, FormData>(subscribeAction, null);

  return (
    <form action={action} className="w-full max-w-lg" noValidate>
      <div className="flex flex-col gap-3 sm:flex-row">
        <label htmlFor="newsletter-email" className="sr-only">
          Email address
        </label>
        <input
          id="newsletter-email"
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="Your email address"
          className="min-w-0 flex-1 rounded-full bg-white px-6 py-4 text-sm text-ink placeholder:text-ink/45"
        />
        {/* honeypot: hidden from people, filled by bots */}
        <input name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
        <Submit />
      </div>
      <p
        role="status"
        className={`mt-3 min-h-5 text-sm ${state ? (state.ok ? 'font-semibold text-ink' : 'font-semibold text-wine-deep') : 'text-ink/65'}`}
      >
        {state ? state.message : 'One email when new pieces arrive. Unsubscribe any time.'}
      </p>
    </form>
  );
}
