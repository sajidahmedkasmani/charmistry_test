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
      className="btn-gold rounded-full bg-[#efd0a1] px-7 py-4 text-sm font-semibold text-[#103942] transition-colors hover:bg-[#faf6f0] disabled:opacity-60"
    >
      {pending ? 'Subscribing…' : 'Subscribe'}
    </button>
  );
}

// Styled for the deep green newsletter band.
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
          className="min-w-0 flex-1 rounded-full border border-[#efd0a1]/25 bg-[#faf6f0] px-6 py-4 text-sm text-[#103942] placeholder:text-[#103942]/45"
        />
        {/* honeypot: hidden from people, filled by bots */}
        <input name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
        <Submit />
      </div>
      <p
        role="status"
        className={`mt-3 min-h-5 text-sm ${
          state
            ? state.ok
              ? 'font-semibold text-[#efd0a1]'
              : 'font-semibold text-[#ffb4a8]'
            : 'text-[#faf6f0]/60'
        }`}
      >
        {state ? state.message : 'One email when new pieces arrive. Unsubscribe any time.'}
      </p>
    </form>
  );
}
