'use client';
import { useState } from 'react';
import { loginAction } from '../actions';

export default function LoginPage() {
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    const fd = new FormData(e.currentTarget);
    const res = await loginAction(fd);
    if (res?.error) { setError(res.error); setLoading(false); }
  };

  return (
    <div className="min-h-screen grid place-items-center bg-gray-100">
      <form onSubmit={submit} className="bg-white p-8 rounded-xl shadow w-full max-w-sm">
        <h1 className="text-2xl font-bold mb-6 text-center">Admin Login</h1>
        <input name="email" type="email" required placeholder="Email"
          className="w-full p-3 border rounded mb-3" />
        <input name="password" type="password" required placeholder="Password"
          className="w-full p-3 border rounded mb-3" />
        {error && <p className="text-red-600 text-sm mb-3">{error}</p>}
        <button disabled={loading}
          className="w-full bg-gray-900 text-white py-3 rounded font-bold disabled:opacity-50">
          {loading ? 'Logging in…' : 'Login'}
        </button>
      </form>
    </div>
  );
}