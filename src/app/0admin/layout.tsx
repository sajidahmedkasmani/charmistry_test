import Link from 'next/link';
import { getCurrentUser } from '@/lib/auth';
import { logoutAction } from './actions';

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const user = await getCurrentUser();

  if (!user) {
    return <div className="min-h-screen bg-gray-100">{children}</div>;
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <aside className="fixed inset-y-0 left-0 w-60 bg-[#1a0e11] text-white p-4 overflow-y-auto border-r border-white/10">
        <h2 className="text-xl font-bold font-serif text-[#f7dca1] mb-0.5">Charm &amp; Chain</h2>
        <p className="text-xs text-white/50 mb-6">Atelier Admin Panel</p>

        <div className="mb-6 pb-4 border-b border-white/10">
          <p className="font-semibold text-sm">{user.name}</p>
          <p className="text-xs text-white/50 capitalize">{user.role.replace('_', ' ')}</p>
        </div>

        <nav className="space-y-1 text-sm">
          <Link href="/admin" className="block px-3 py-2 rounded-lg hover:bg-white/10">Dashboard</Link>
          <Link href="/admin/orders" className="block px-3 py-2 rounded-lg hover:bg-white/10">Orders</Link>
          <Link href="/admin/chains" className="block px-3 py-2 rounded-lg hover:bg-white/10">Chains</Link>
          <Link href="/admin/charms" className="block px-3 py-2 rounded-lg hover:bg-white/10">Charms</Link>
          <Link href="/admin/products" className="block px-3 py-2 rounded-lg hover:bg-white/10">Products</Link>
          <Link href="/admin/homepage" className="block px-3 py-2 rounded-lg hover:bg-white/10">Homepage</Link>
          <Link href="/admin/subscribers" className="block px-3 py-2 rounded-lg hover:bg-white/10">Subscribers</Link>
          {user.role === 'super_admin' && (
            <Link href="/admin/users" className="block px-3 py-2 rounded-lg hover:bg-white/10">Users</Link>
          )}
          <Link href="/" className="block px-3 py-2 rounded-lg text-[#f7dca1] hover:bg-white/10 mt-4">
            ↗ View Storefront
          </Link>
        </nav>

        <form action={logoutAction} className="mt-6">
          <button className="w-full text-left px-3 py-2 rounded-lg bg-red-800/80 hover:bg-red-700 text-sm font-semibold">
            Logout
          </button>
        </form>
      </aside>
      <main className="ml-60 p-6 lg:p-8">{children}</main>
    </div>
  );
}
