'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

type Customer = { id: number; name: string; email: string };

export default function AccountPage() {
  const [customer, setCustomer] = useState<Customer | null>(null);
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    fetch('/api/customer/auth', { cache: 'no-store' })
      .then(async response => {
        if (!response.ok) throw new Error('Could not load your account.');
        const data = await response.json() as { customer: Customer | null };
        setCustomer(data.customer);
      })
      .catch(() => setError('Could not load your account. Please refresh and try again.'))
      .finally(() => setLoading(false));
  }, []);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    setBusy(true);
    try {
      const response = await fetch('/api/customer/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mode, name, email, password }),
      });
      const data = await response.json() as { customer?: Customer; error?: string };
      if (!response.ok || !data.customer) throw new Error(data.error || 'Could not sign in.');
      setCustomer(data.customer);
      setPassword('');
      router.refresh();
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : 'Something went wrong. Please try again.');
    } finally {
      setBusy(false);
    }
  }

  async function logout() {
    setBusy(true);
    setError('');
    try {
      const response = await fetch('/api/customer/auth', { method: 'DELETE' });
      if (!response.ok) throw new Error('Could not sign out. Please try again.');
      setCustomer(null);
      router.refresh();
    } catch (logoutError) {
      setError(logoutError instanceof Error ? logoutError.message : 'Could not sign out.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="min-h-[65vh] bg-[#fbf8f3] px-4 py-12 sm:px-6">
      <section className="mx-auto max-w-lg rounded-3xl border border-[#e7d8c9] bg-white p-6 shadow-sm sm:p-9">
        <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#9b6c2c]">Your Charmistry account</p>
        {loading ? (
          <p className="mt-5 text-sm text-[#6f575c]">Loading account…</p>
        ) : customer ? (
          <>
            <h1 className="mt-2 font-serif text-3xl font-bold">Welcome, {customer.name}</h1>
            <p className="mt-2 text-sm text-[#6f575c]">{customer.email}</p>
            <p className="mt-5 text-sm text-[#6f575c]">You can also place orders as a guest at checkout.</p>
            {error && <p role="alert" className="mt-4 text-sm text-red-700">{error}</p>}
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/products" className="rounded-full bg-[#103942] px-5 py-3 text-sm font-bold text-white">Continue shopping</Link>
              <button type="button" disabled={busy} onClick={logout} className="rounded-full border border-[#d6c2ae] px-5 py-3 text-sm font-bold disabled:opacity-50">
                {busy ? 'Signing out…' : 'Sign out'}
              </button>
            </div>
          </>
        ) : (
          <>
            <h1 className="mt-2 font-serif text-3xl font-bold">{mode === 'login' ? 'Welcome back' : 'Create your account'}</h1>
            <p className="mt-2 text-sm text-[#6f575c]">Sign in for a quicker checkout, or continue as a guest anytime.</p>
            <div className="mt-6 flex rounded-full bg-[#f7f0e9] p-1">
              <button type="button" onClick={() => { setMode('login'); setError(''); }} className={`flex-1 rounded-full px-4 py-2.5 text-sm font-semibold ${mode === 'login' ? 'bg-white shadow-sm' : ''}`}>Sign in</button>
              <button type="button" onClick={() => { setMode('register'); setError(''); }} className={`flex-1 rounded-full px-4 py-2.5 text-sm font-semibold ${mode === 'register' ? 'bg-white shadow-sm' : ''}`}>Create account</button>
            </div>
            <form onSubmit={submit} className="mt-5 space-y-4">
              {mode === 'register' && (
                <label className="block text-xs font-bold text-[#5c4348]">
                  Full name
                  <input required minLength={2} maxLength={120} autoComplete="name" value={name} onChange={event => setName(event.target.value)} className="mt-1.5 w-full rounded-2xl border border-[#e3d3c3] bg-[#fcfaf7] p-3.5 text-sm" />
                </label>
              )}
              <label className="block text-xs font-bold text-[#5c4348]">
                Email address
                <input required type="email" autoComplete="email" value={email} onChange={event => setEmail(event.target.value)} className="mt-1.5 w-full rounded-2xl border border-[#e3d3c3] bg-[#fcfaf7] p-3.5 text-sm" />
              </label>
              <label className="block text-xs font-bold text-[#5c4348]">
                Password
                <input required type="password" minLength={8} maxLength={128} autoComplete={mode === 'login' ? 'current-password' : 'new-password'} value={password} onChange={event => setPassword(event.target.value)} className="mt-1.5 w-full rounded-2xl border border-[#e3d3c3] bg-[#fcfaf7] p-3.5 text-sm" />
                {mode === 'register' && <span className="mt-1 block font-normal text-[#6f575c]">At least 8 characters.</span>}
              </label>
              {error && <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}
              <button disabled={busy} className="w-full rounded-full bg-[#103942] py-4 text-sm font-bold text-white disabled:opacity-50">
                {busy ? 'Please wait…' : mode === 'login' ? 'Sign in' : 'Create account'}
              </button>
            </form>
            <p className="mt-5 text-center text-sm text-[#6f575c]">
              Prefer guest checkout? <Link href="/checkout" className="font-bold text-[#103942] hover:underline">Continue as guest</Link>
            </p>
          </>
        )}
      </section>
    </main>
  );
}
