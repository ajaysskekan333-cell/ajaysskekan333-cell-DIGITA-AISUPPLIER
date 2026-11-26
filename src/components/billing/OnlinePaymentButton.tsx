'use client';
import { useState } from 'react';

declare global {
  interface Window { Razorpay?: new (options: Record<string, unknown>) => { open: () => void } }
}
type Props = { planCode: 'STARTER' | 'GROWTH' | 'BUSINESS'; onComplete?: () => void };
export default function OnlinePaymentButton({ planCode, onComplete }: Props) {
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  async function pay() {
    setBusy(true); setMessage('');
    try {
      if (!window.Razorpay) {
        await new Promise<void>((resolve, reject) => {
          const script = document.createElement('script');
          script.src = 'https://checkout.razorpay.com/v1/checkout.js';
          script.onload = () => resolve(); script.onerror = () => reject(new Error('Checkout could not load.'));
          document.body.appendChild(script);
        });
      }
      const orderResponse = await fetch('/api/billing/razorpay/order', {
        method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ planCode }),
      });
      const order = await orderResponse.json();
      if (!orderResponse.ok) throw new Error(order.error || 'Could not create payment order.');
      if (!window.Razorpay) throw new Error('Payment checkout is unavailable.');
      const checkout = new window.Razorpay({
        key: order.keyId, amount: order.amount, currency: order.currency,
        name: order.businessName, order_id: order.orderId,
        description: `DIGITAL AI SUPPLIER ${planCode} subscription`,
        handler: async (response: { razorpay_order_id: string; razorpay_payment_id: string; razorpay_signature: string }) => {
          const verify = await fetch('/api/billing/razorpay/verify', {
            method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(response),
          });
          const result = await verify.json();
          if (!verify.ok) { setMessage(result.error || 'Payment verification failed. Contact support.'); return; }
          setMessage('Payment verified. Your subscription is active.');
          onComplete?.();
        },
        modal: { ondismiss: () => setMessage('Payment window closed. No subscription change was made.') },
      });
      checkout.open();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Payment could not be started.');
    } finally { setBusy(false); }
  }
  return <div className="stack"><button type="button" disabled={busy} onClick={pay}>{busy ? 'Please wait…' : 'Pay online with UPI / Card / Net Banking'}</button>{message && <p className="message" role="status">{message}</p>}</div>;
}
