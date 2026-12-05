import { redirect } from 'next/navigation';

export default async function CharmBarRedirectPage({
  searchParams,
}: {
  searchParams: Promise<{ chain?: string }>;
}) {
  const { chain } = await searchParams;
  redirect(chain ? `/customize/bracelet?chain=${encodeURIComponent(chain)}` : '/customize/bracelet');
}
