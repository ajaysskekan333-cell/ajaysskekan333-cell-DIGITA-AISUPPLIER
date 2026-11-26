import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { getCurrentUser } from '@/lib/auth/session';
import { prisma } from '@/lib/db/prisma';
import { getRazorpayPayment, verifyRazorpayCheckoutSignature } from '@/lib/billing/razorpay';

export const dynamic = 'force-dynamic';
const schema = z.object({
  razorpay_order_id: z.string().min(8).max(100),
  razorpay_payment_id: z.string().min(8).max(100),
  razorpay_signature: z.string().regex(/^[a-f0-9]{64}$/i),
});
export async function POST(request: NextRequest) {
  const user = await getCurrentUser();
  if (!user?.isActive || !user.tenantId) return NextResponse.json({ error: 'UNAUTHORIZED' }, { status: 401 });
  const parsed = schema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: 'INVALID_PAYMENT_RESPONSE' }, { status: 400 });
  const input = parsed.data;
  const localOrder = await prisma.paymentTransaction.findUnique({ where: { providerOrderId: input.razorpay_order_id } });
  if (!localOrder || localOrder.tenantId !== user.tenantId) return NextResponse.json({ error: 'ORDER_NOT_FOUND' }, { status: 404 });
  if (localOrder.status === 'PAID') return NextResponse.json({ success: true, alreadyProcessed: true });
  if (!verifyRazorpayCheckoutSignature(input.razorpay_order_id, input.razorpay_payment_id, input.razorpay_signature)) {
    await prisma.paymentTransaction.update({ where: { id: localOrder.id }, data: { status: 'SIGNATURE_FAILED' } });
    return NextResponse.json({ error: 'PAYMENT_SIGNATURE_INVALID' }, { status: 400 });
  }
  try {
    const payment = await getRazorpayPayment(input.razorpay_payment_id);
    if (payment.order_id !== localOrder.providerOrderId || payment.amount !== Math.round(Number(localOrder.amount) * 100) || payment.currency !== 'INR' || payment.status !== 'captured') {
      return NextResponse.json({ error: 'PAYMENT_NOT_CAPTURED_OR_DETAILS_MISMATCH' }, { status: 409 });
    }
    const plan = await prisma.subscriptionPlan.findUnique({ where: { code: localOrder.planCode } });
    if (!plan?.active) return NextResponse.json({ error: 'PLAN_NO_LONGER_ACTIVE' }, { status: 409 });
    const now = new Date();
    const current = await prisma.subscription.findUnique({ where: { tenantId: user.tenantId } });
    const start = current?.currentPeriodEnd && current.currentPeriodEnd > now && ['ACTIVE','GRACE_PERIOD'].includes(current.status) ? current.currentPeriodEnd : now;
    const end = new Date(start); end.setMonth(end.getMonth() + 1);
    await prisma.$transaction(async tx => {
      const changed = await tx.paymentTransaction.updateMany({
        where: { id: localOrder.id, status: { in: ['CREATED', 'SIGNATURE_FAILED'] }, providerPaymentId: null },
        data: { providerPaymentId: payment.id, status: 'PAID' },
      });
      if (changed.count !== 1) throw new Error('PAYMENT_ALREADY_PROCESSED');
      const subscription = await tx.subscription.upsert({
        where: { tenantId: user.tenantId! },
        create: { tenantId: user.tenantId!, planCode: localOrder.planCode, status: 'ACTIVE', priceAtPurchase: localOrder.amount, currentPeriodEnd: end, gracePeriodEndsAt: null, paymentReference: payment.id },
        update: { planCode: localOrder.planCode, status: 'ACTIVE', priceAtPurchase: localOrder.amount, currentPeriodEnd: end, gracePeriodEndsAt: null, paymentReference: payment.id },
      });
      await tx.auditLog.create({ data: { userId: user.id, action: 'SUBSCRIPTION_ACTIVATED_AFTER_RAZORPAY_CAPTURE', entityType: 'Subscription', entityId: subscription.id } });
    });
    return NextResponse.json({ success: true, subscriptionEndsAt: end.toISOString() });
  } catch (error) {
    console.error('Razorpay verification processing failed', error);
    return NextResponse.json({ error: 'PAYMENT_PROCESSING_FAILED' }, { status: 503 });
  }
}
