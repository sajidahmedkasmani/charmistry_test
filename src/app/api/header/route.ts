import { NextResponse } from 'next/server';
import { getHeaderData } from '@/lib/header-data';

export const dynamic = 'force-dynamic';

export async function GET() {
  const data = await getHeaderData();
  return NextResponse.json(data);
}