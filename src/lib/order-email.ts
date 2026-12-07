type OrderEmailItem = {
  name: string;
  total: number;
  quantity?: number;
};

type OrderEmailInput = {
  orderId: number;
  name: string;
  email: string;
  total: number;
  items: OrderEmailItem[];
};

export type OrderEmailStatus = 'sent' | 'not-configured' | 'failed';

export async function sendOrderConfirmationEmail(order: OrderEmailInput): Promise<OrderEmailStatus> {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;
  if (!apiKey || !from) return 'not-configured';

  const itemLines = order.items.map(item =>
    `${item.name} × ${item.quantity ?? 1} — PKR ${(Number(item.total) * (item.quantity ?? 1)).toLocaleString('en-PK')}`
  );
  const text = [
    `Hi ${order.name},`,
    '',
    `Thank you for your order #${order.orderId} from ${process.env.NEXT_PUBLIC_SITE_NAME || 'Charmistry'}.`,
    'Payment method: Cash on Delivery',
    '',
    'Your items:',
    ...itemLines,
    '',
    `Total: PKR ${Number(order.total).toLocaleString('en-PK')}`,
    '',
    'We will contact you to confirm your delivery.',
  ].join('\n');

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from,
        to: [order.email],
        subject: `Order confirmation #${order.orderId}`,
        text,
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) {
      console.error(`Order confirmation email failed with status ${response.status}.`);
      return 'failed';
    }
    return 'sent';
  } catch (error) {
    console.error('Order confirmation email request failed:', error);
    return 'failed';
  }
}
