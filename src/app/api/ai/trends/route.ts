import { NextResponse } from 'next/server';
import { requirePaidTenantUser } from '@/lib/billing/subscription';
import { prisma } from '@/lib/db/prisma';
import { askOpenAI } from '@/lib/integrations/openai';

export const dynamic = 'force-dynamic';
const clean = (v: unknown, max = 500) => typeof v === 'string' ? v.trim().slice(0, max) : '';

export async function GET() {
  try {
    const { tenantId } = await requirePaidTenantUser();
    const products = await prisma.trendProduct.findMany({ where: { tenantId }, orderBy: { researchDate: 'desc' }, take: 100 });
    return NextResponse.json({ products, dailyTarget: 50 });
  } catch { return NextResponse.json({ error: 'Please log in or check subscription.' }, { status: 401 }); }
}

export async function POST() {
  try {
    const { tenantId } = await requirePaidTenantUser();
    const prompt = `You are a cautious India ecommerce product research assistant. Return ONLY valid JSON array of exactly 50 objects with keys: title, category, demand, trend, supplier, sourceUrl, costPrice, sellPrice, competition, sellingPlan, evidence. Research idea suggestions only; do not fabricate verified sales, current trends, supplier stock, contact details or source URLs. Use null for unknown prices/sourceUrl/supplier. Mark demand/trend as "Needs live verification" unless backed by specific verifiable source evidence. Prefer low-risk, non-regulated general merchandise suitable for Indian dropshipping. Do not suggest counterfeit, restricted, unsafe or branded-copy goods. Include practical verification steps in evidence. Each price may be number or null.`;
    const raw = await askOpenAI(prompt);
    const jsonText = raw.replace(/^```(?:json)?\s*/i, '').replace(/```\s*$/, '').trim();
    const parsed = JSON.parse(jsonText);
    if (!Array.isArray(parsed) || parsed.length !== 50) throw new Error('AI_RESPONSE_NOT_50_ITEMS');
    const rows = parsed.map((x: Record<string, unknown>) => ({
      tenantId, title: clean(x.title, 180) || 'Untitled product idea', category: clean(x.category, 80) || 'General',
      demand: clean(x.demand, 100) || 'Needs live verification', trend: clean(x.trend, 100) || 'Unverified',
      supplier: clean(x.supplier, 180) || null, sourceUrl: clean(x.sourceUrl, 1000) || null,
      costPrice: typeof x.costPrice === 'number' && x.costPrice >= 0 ? x.costPrice : null,
      sellPrice: typeof x.sellPrice === 'number' && x.sellPrice >= 0 ? x.sellPrice : null,
      competition: clean(x.competition, 180) || null, sellingPlan: clean(x.sellingPlan, 1000) || null,
      evidence: clean(x.evidence, 1500) || 'Supplier, demand, price and policy checks required before listing.',
      status: 'PENDING_REVIEW', researchDate: new Date(),
    }));
    await prisma.trendProduct.createMany({ data: rows });
    return NextResponse.json({ created: rows.length, note: 'AI suggestions generated. Demand, suppliers and prices are unverified until checked against live, permitted sources.' });
  } catch (e) {
    const message = e instanceof Error ? e.message : 'Research failed';
    const status = message === 'AI_PROVIDER_NOT_CONFIGURED' ? 503 : 400;
    return NextResponse.json({ error: message === 'AI_PROVIDER_NOT_CONFIGURED' ? 'OPENAI_API_KEY is not configured.' : 'Could not generate product ideas. Check AI response and try again.' }, { status });
  }
}
