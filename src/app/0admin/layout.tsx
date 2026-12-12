import Link from 'next/link';
import { getCurrentUser } from '@/lib/auth';
import { logoutAction } from './actions';

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const user = await getCurrentUser();

  if (!user) {
    return <div className="min-h-screen bg-gray-100">{children}</div>;
  }

  return (
    <div className="min-h-screen bg-[#f6f7f5] text-[#243b37]">
      <aside className="fixed inset-y-0 left-0 w-60 overflow-y-auto border-r border-[#e1e7e3] bg-white p-4 shadow-sm">
        <h2 className="mb-0.5 font-serif text-xl font-bold text-[#2f6c5c]">Charmistry</h2>
        <p className="mb-6 text-xs text-gray-500">Atelier Admin Panel</p>

        <div className="mb-6 border-b border-[#e1e7e3] pb-4">
          <p className="font-semibold text-sm">{user.name}</p>
          <p className="text-xs text-gray-500 capitalize">{user.role.replace('_', ' ')}</p>
        </div>

        <nav className="space-y-1 text-sm">
          <Link href="/admin" className="block rounded-lg px-3 py-2 hover:bg-[#edf5f1] hover:text-[#245c4d]">Dashboard</Link>
          <Link href="/admin/orders" className="block rounded-lg px-3 py-2 hover:bg-[#edf5f1] hover:text-[#245c4d]">Orders</Link>
          <Link href="/admin/chains" className="block rounded-lg px-3 py-2 hover:bg-[#edf5f1] hover:text-[#245c4d]">Chains</Link>
          <Link href="/admin/charms" className="block rounded-lg px-3 py-2 hover:bg-[#edf5f1] hover:text-[#245c4d]">Charms</Link>
          <Link href="/admin/products" className="block rounded-lg px-3 py-2 hover:bg-[#edf5f1] hover:text-[#245c4d]">Products</Link>
          <Link href="/admin/homepage" className="block rounded-lg px-3 py-2 hover:bg-[#edf5f1] hover:text-[#245c4d]">Homepage</Link>
          <Link href="/admin/subscribers" className="block rounded-lg px-3 py-2 hover:bg-[#edf5f1] hover:text-[#245c4d]">Subscribers</Link>
          {user.role === 'super_admin' && (
            <Link href="/admin/users" className="block rounded-lg px-3 py-2 hover:bg-[#edf5f1] hover:text-[#245c4d]">Users</Link>
          )}
          <Link href="/" className="mt-4 block rounded-lg px-3 py-2 text-[#2f6c5c] hover:bg-[#edf5f1]">
            ↗ View Storefront
          </Link>
        </nav>

        <form action={logoutAction} className="mt-6">
          <button className="w-full rounded-lg bg-[#a64a4a] px-3 py-2 text-left text-sm font-semibold text-white hover:bg-[#903c3c]">
            Logout
          </button>
        </form>
      </aside>
      <main className="ml-60 p-6 lg:p-8">{children}</main>
    </div>
  );
}
