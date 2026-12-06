import { requireAuth } from '@/lib/auth';
import { getHeaderData } from '@/lib/header-data';
import { getFooterData } from '@/lib/footer-data';
import HeaderSettingsClient from './HeaderSettingsClient';

export const dynamic = 'force-dynamic';

export default async function AdminSettingsPage() {
  await requireAuth('admin');
  const [headerConfig, footerConfig] = await Promise.all([
    getHeaderData(),
    getFooterData(),
  ]);

  return (
    <HeaderSettingsClient
      initialConfig={headerConfig}
      initialFooter={footerConfig}
    />
  );
}