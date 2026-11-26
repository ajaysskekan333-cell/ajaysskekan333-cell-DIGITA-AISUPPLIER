import { createHmac, timingSafeEqual } from 'node:crypto';

export function razorpayConfig() {
  const keyId = process.env.RAZORPAY_KEY_ID;
  const keySecret = process.env.RAZORPAY_KEY_SECRET;
  if (!keyId || !keySecret) throw new Error('RAZORPAY_NOT_CONFIGURED');
  return { keyId, keySecret };
}
export async function createRazorpayOrder(amountPaise: number, receipt: string) {
  const { keyId, keySecret } = razorpayConfig();
  const response = await fetch('https://api.razorpay.com/v1/orders', {
    method: 'POST',
    headers: { authorization: `Basic ${Buffer.from(`${keyId}:${keySecret}`).toString('base64')}`, 'content-type': 'application/json' },
    body: JSON.stringify({ amount: amountPaise, currency: 'INR', receipt, payment_capture: 1 }),
    cache: 'no-store',
    signal: AbortSignal.timeout(15000),
  });
  if (!response.ok) throw new Error('RAZORPAY_ORDER_CREATE_FAILED');
  return await response.json() as { id: string; amount: number; currency: string; status: string };
}
export function verifyRazorpayCheckoutSignature(orderId: string, paymentId: string, signature: string) {
  const { keySecret } = razorpayConfig();
  const expected = createHmac('sha256', keySecret).update(`${orderId}|${paymentId}`).digest();
  let supplied: Buffer;
  try { supplied = Buffer.from(signature, 'hex'); } catch { return false; }
  return expected.length === supplied.length && timingSafeEqual(expected, supplied);
}
export async function getRazorpayPayment(paymentId: string) {
  const { keyId, keySecret } = razorpayConfig();
  const response = await fetch(`https://api.razorpay.com/v1/payments/${encodeURIComponent(paymentId)}`, {
    headers: { authorization: `Basic ${Buffer.from(`${keyId}:${keySecret}`).toString('base64')}` },
    cache: 'no-store',
    signal: AbortSignal.timeout(15000),
  });
  if (!response.ok) throw new Error('RAZORPAY_PAYMENT_LOOKUP_FAILED');
  return await response.json() as { id: string; order_id: string; amount: number; currency: string; status: string };
}
