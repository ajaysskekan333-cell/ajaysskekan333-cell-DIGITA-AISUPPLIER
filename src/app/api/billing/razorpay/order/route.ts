import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { getCurrentUser } from '@/lib/auth/session';
import { prisma } from '@/lib/db/prisma';
import { createRazorpayOrder } from '@/lib/billing/razorpay';

export const dynamic = 'force-dynamic';
const schema = z.object({ planCode: z.enum(['STARTER', 'GROWTH', 'BUSINESS']) });
export async function POST(request: NextRequest) {
  const user = await getCurrentUser();
  if (!user?.isActive || !user.tenantId) return NextResponse.json({ error: 'UNAUTHORIZED' }, { status: 401 });
  const parsed = schema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: 'INVALID_PLAN' }, { status: 400 });
  try {
    const plan = await prisma.subscriptionPlan.findUnique({ where: { code: parsed.data.planCode } });
    if (!plan?.active || Number(plan.monthlyPrice) <= 0) return NextResponse.json({ error: 'PLAN_UNAVAILABLE' }, { status: 400 });
    const amountPaise = Math.round(Number(plan.monthlyPrice) * 100);
    if (!Number.isSafeInteger(amountPaise) || amountPaise < 100) return NextResponse.json({ error: 'INVALID_PLAN_AMOUNT' }, { status: 400 });
    const localId = `das_${user.tenantId}_${Date.now()}`.slice(0, 40);
    const order = await createRazorpayOrder(amountPaise, localId);
    await prisma.paymentTransaction.create({ data: {
      tenantId: user.tenantId, providerOrderId: order.id, planCode: plan.code,
      amount: plan.monthlyPrice, currency: 'INR', status: 'CREATED',
    } });
    return NextResponse.json({ keyId: process.env.RAZORPAY_KEY_ID, orderId: order.id, amount: order.amount, currency: order.currency, businessName: 'DIGITAL AI SUPPLIER' });
  } catch (error) {
    console.error('Razorpay order creation failed', error);
    return NextResponse.json({ error: 'ONLINE_PAYMENT_NOT_CONFIGURED_OR_UNAVAILABLE' }, { status: 503 });
  }
}
