import { NextResponse } from 'next/server';
import { requireOwnerAdmin } from '@/lib/auth/owner';
import { getIntegrationStatuses } from '@/lib/integrations/registry';
export const dynamic = 'force-dynamic';
export async function GET() {
  const { user, forbidden } = await requireOwnerAdmin();
  if (forbidden || !user) return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  return NextResponse.json({ integrations: getIntegrationStatuses() }, { headers: { 'Cache-Control': 'no-store' } });
}
