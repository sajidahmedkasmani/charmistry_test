'use client';

import { usePathname } from 'next/navigation';
import StoreHeader from './StoreHeader';

// The footer is a server component (it reads categories from the DB), so layout.tsx passes it in as a prop.
export default function StorefrontShell({ children, footer }: { children: React.ReactNode; footer: React.ReactNode }) {
  const pathname = usePathname();
  if (pathname?.startsWith('/admin')) return <>{children}</>;

  return (
    <div className="flex min-h-screen flex-col">
      <StoreHeader />
      <main className="flex-1">{children}</main>
      {footer}
    </div>
  );
}
