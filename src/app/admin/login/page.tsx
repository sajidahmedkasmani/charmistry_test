'use client';

import { useState } from 'react';
import Image from 'next/image';
import { loginAction } from '../actions';
import PasswordField from '../PasswordField';
import { GoldDefs, GoldRing, Pearl, GoldHeart } from '@/components/home/Decor';

export default function LoginPage() {
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    const fd = new FormData(e.currentTarget);
    const res = await loginAction(fd);
    if (res?.error) {
      setError(res.error);
      setLoading(false);
    }
  };

  return (
    <div className="bg-[#103942] relative grid min-h-svh place-items-center overflow-hidden px-4 py-10">
      <GoldDefs />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="floaty absolute left-[6%] top-[10%] w-24 sm:w-40" style={{ ['--t' as string]: '9s', ['--r' as string]: '-10deg' }}><GoldRing /></div>
        <div className="floaty absolute bottom-[12%] right-[8%] w-16 sm:w-28" style={{ ['--t' as string]: '7s', ['--dl' as string]: '-2s' }}><Pearl /></div>
        <div className="floaty absolute right-[14%] top-[14%] w-14 sm:w-20" style={{ ['--t' as string]: '10s', ['--r' as string]: '12deg', ['--dl' as string]: '-4s' }}><GoldHeart /></div>
      </div>

      <form onSubmit={submit} className="adm-glass adm-in relative w-full max-w-md p-7 sm:p-10">
        <Image src="/charmistry-logo.png" alt="Charmistry" width={750} height={750} className="mx-auto h-16 w-40 rounded-sm object-cover object-[center_35%]" priority />
        <h1 className="font-editorial mt-5 text-center text-5xl leading-none">Welcome back</h1>
        <p className="adm-dim mt-3 text-center text-sm">Sign in to manage your atelier.</p>

        <label className="mt-8 block">
          <span className="adm-label">Email</span>
          <input name="email" type="email" required autoComplete="email" inputMode="email" placeholder="you@example.com" className="adm-input" />
        </label>
        <div className="mt-4">
          <span className="adm-label">Password</span>
          <PasswordField />
        </div>

        {error && (
          <p role="alert" className="mt-4 rounded-2xl border border-[color:var(--a-rose)]/30 bg-[color:var(--a-rose)]/10 px-4 py-3 text-sm text-[color:var(--a-rose)]">
            {error}
          </p>
        )}

        <button disabled={loading} className="bg-[#103942] adm-btn adm-btn-primary mt-7 w-full !min-h-[52px] text-base">
          {loading ? 'Signing in…' : 'Sign in'}
        </button>
      </form>
    </div>
  );
}
