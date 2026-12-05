import { requireAuth } from '@/lib/auth';
import { getHeaderData } from '@/lib/header-data';
import HeaderSettingsClient from './HeaderSettingsClient';

export const dynamic = 'force-dynamic';

export default async function AdminSettingsPage() {
  await requireAuth('admin');
  const config = await getHeaderData();

  return <HeaderSettingsClient initialConfig={config} />;
}