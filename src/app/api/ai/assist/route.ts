import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { requireTenantUser } from '@/lib/auth/session';
import { askOpenAI } from '@/lib/integrations/openai';
export const dynamic = 'force-dynamic';
const schema = z.object({ prompt: z.string().trim().min(3).max(6000) });
export async function POST(request: NextRequest) {
  try {
    await requireTenantUser();
    const parsed = schema.safeParse(await request.json());
    if (!parsed.success) return NextResponse.json({ error: 'Invalid prompt (3–6000 characters).' }, { status: 400 });
    const answer = await askOpenAI(parsed.data.prompt);
    return NextResponse.json({ answer }, { headers: { 'Cache-Control': 'no-store' } });
  } catch (error) {
    const message = error instanceof Error ? error.message : '';
    if (message === 'UNAUTHORIZED') return NextResponse.json({ error: 'Authentication required.' }, { status: 401 });
    if (message === 'AI_PROVIDER_NOT_CONFIGURED') return NextResponse.json({ error: 'AI API key is not configured.' }, { status: 503 });
    return NextResponse.json({ error: 'AI request failed. Check provider configuration and try again.' }, { status: 502 });
  }
}
