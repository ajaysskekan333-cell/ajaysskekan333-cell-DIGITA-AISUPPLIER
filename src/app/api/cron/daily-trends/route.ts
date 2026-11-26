import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db/prisma';
import { askOpenAI } from '@/lib/integrations/openai';
export const maxDuration = 60;
export async function GET(req: Request) {
  const secret = process.env.DAILY_TRENDS_CRON_SECRET || process.env.CRON_SECRET;
  if (!secret || req.headers.get('authorization') !== `Bearer ${secret}`) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  if (!process.env.OPENAI_API_KEY) return NextResponse.json({ error: 'AI provider is not configured' }, { status: 503 });
  try {
    const tenants = await prisma.tenant.findMany({ select: { id: true } });
    if (!tenants.length) return NextResponse.json({ tenants: 0, created: 0 });
    const raw = await askOpenAI('Return ONLY a JSON array of exactly 50 India ecommerce product ideas. Each object keys: title, category, demand, trend, supplier, sourceUrl, costPrice, sellPrice, competition, sellingPlan, evidence. Never invent live sales or verified supplier data; unknown values null; label demand/trend as Needs live verification; include verification steps. Avoid regulated, unsafe, counterfeit goods.');
    const parsed = JSON.parse(raw.replace(/^```(?:json)?\s*/i, '').replace(/```\s*$/, '').trim());
    if (!Array.isArray(parsed) || parsed.length !== 50) throw new Error('AI response did not contain 50 items');
    let created = 0;
    for (const tenant of tenants) {
      const data = parsed.map((x: Record<string, unknown>) => ({ tenantId: tenant.id, title: String(x.title || 'Product idea').slice(0, 180), category: String(x.category || 'General').slice(0, 80), demand: 'Needs live verification', trend: 'AI suggestion - unverified', supplier: typeof x.supplier === 'string' ? x.supplier.slice(0, 180) : null, sourceUrl: null, costPrice: null, sellPrice: null, competition: typeof x.competition === 'string' ? x.competition.slice(0, 180) : null, sellingPlan: typeof x.sellingPlan === 'string' ? x.sellingPlan.slice(0, 1000) : null, evidence: 'AI-generated research lead. Verify demand, supplier, prices and source independently.', status: 'PENDING_REVIEW', researchDate: new Date() }));
      await prisma.trendProduct.createMany({ data }); created += data.length;
    }
    return NextResponse.json({ tenants: tenants.length, created, warning: 'AI-generated leads only; live market and supplier verification is required.' });
  } catch {
    return NextResponse.json({ error: 'Daily trend generation failed. Check AI configuration and logs.' }, { status: 502 });
  }
}
