const hmac = `import { createHmac, timingSafeEqual } from "node:crypto";

function signatureMatches(
  payload: string | Buffer,
  signature: string | null,
  secret: string,
) {
  if (!secret || !signature || !/^[a-f0-9]{64}$/i.test(signature)) {
    return false;
  }

  const expected = createHmac("sha256", secret).update(payload).digest();
  return timingSafeEqual(expected, Buffer.from(signature, "hex"));
}
`;

export const checkoutExample = hmac + `
type CheckoutResult = {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
};

function verifyCheckout(
  storedOrderId: string,
  result: CheckoutResult,
  apiSecret: string,
) {
  if (result.razorpay_order_id !== storedOrderId) return false;
  if (!result.razorpay_payment_id) return false;

  const payload = storedOrderId + "|" + result.razorpay_payment_id;
  return signatureMatches(payload, result.razorpay_signature, apiSecret);
}
`;

export const webhookExample = hmac + `
async function readVerifiedWebhook(request: Request, webhookSecret: string) {
  const rawBody = Buffer.from(await request.arrayBuffer());
  const signature = request.headers.get("x-razorpay-signature");

  if (!signatureMatches(rawBody, signature, webhookSecret)) {
    return null;
  }

  const eventId = request.headers.get("x-razorpay-event-id");
  if (!eventId) return null;

  try {
    const event: unknown = JSON.parse(rawBody.toString("utf8"));
    return { eventId, event };
  } catch {
    return null;
  }
}
`;

export const paymentDocs = {
  checkout: "https://razorpay.com/docs/payments/payment-gateway/web-integration/standard/integration-steps/",
  webhook: "https://razorpay.com/docs/webhooks/validate-test/",
  split: "https://razorpay.com/docs/payments/route/",
  capture: "https://razorpay.com/docs/payments/payments/capture-settings/",
  refunds: "https://www.cashfree.com/docs/api-reference/payments/latest/refunds/create-refund",
  settlements: "https://razorpay.com/docs/payments/settlements/",
  cashfreeCheckout: "https://www.cashfree.com/docs/payments/online/web/redirect",
  cashfreeWebhook: "https://www.cashfree.com/docs/payments/online/webhooks/signature-verification",
  cashfreeSplit: "https://www.cashfree.com/docs/payments/split/overview",
};

const cashfreeOrderExample = `type StoredOrder = {
  providerOrderId: string;
  amountPaise: number;
};

type CashfreeOrder = {
  order_id: string;
  order_status: string;
  order_amount: number;
  order_currency: string;
};

// Use the validated Get Order response from a server-to-server request.
function isPaidInrOrder(order: StoredOrder, result: CashfreeOrder) {
  return result.order_id === order.providerOrderId
    && result.order_currency === "INR"
    && Math.round(result.order_amount * 100) === order.amountPaise
    && result.order_status === "PAID";
}
`;

const cashfreeWebhookExample = `import { createHmac, timingSafeEqual } from "node:crypto";

async function verifyCashfreeWebhook(request: Request, clientSecret: string) {
  const timestamp = request.headers.get("x-webhook-timestamp");
  const signature = request.headers.get("x-webhook-signature");
  if (!clientSecret || !timestamp || !signature) return null;

  const rawBody = Buffer.from(await request.arrayBuffer());
  const expected = createHmac("sha256", clientSecret)
    .update(timestamp, "utf8")
    .update(rawBody)
    .digest("base64");

  const supplied = Buffer.from(signature, "utf8");
  const computed = Buffer.from(expected, "utf8");
  if (supplied.length !== computed.length) return null;
  if (!timingSafeEqual(supplied, computed)) return null;

  try {
    const event: unknown = JSON.parse(rawBody.toString("utf8"));
    return event;
  } catch {
    return null;
  }
}
`;

export const verificationExamples = {
  callback: {
    Razorpay: {
      explanation: "Razorpay Checkout can return the order ID, payment ID and signature to the browser. The backend verifies the signature using the provider order ID from its own stored order and the API key secret.",
      next: "For a verified result, check the provider’s payment status and match the order, amount and currency before fulfilling a captured payment.",
      code: checkoutExample,
      source: paymentDocs.checkout,
      sourceLabel: "Razorpay checkout verification docs",
    },
    Cashfree: {
      explanation: "Cashfree Hosted Checkout can return the customer to a URL. Treat that redirect as a signal to check status. Look up the customer’s order in your database and call Cashfree’s Get Order API from your backend using the stored reference.",
      next: "For this INR example, validate the API response and confirm the stored order ID, amount and currency before accepting a PAID status.",
      code: cashfreeOrderExample,
      source: paymentDocs.cashfreeCheckout,
      sourceLabel: "Cashfree hosted checkout docs",
    },
  },
  webhook: {
    Razorpay: {
      explanation: "Use the configured webhook secret to verify the hex HMAC of the original request body against the x-razorpay-signature header. This secret is separate from the checkout API key secret.",
      next: "Use the event ID for deduplication within the gateway account and environment. Prevent older notifications from reversing a confirmed state.",
      code: webhookExample,
      source: paymentDocs.webhook,
      sourceLabel: "Razorpay webhook verification docs",
    },
    Cashfree: {
      explanation: "Cashfree signs the timestamp followed by the original request body with the client secret. The adapter compares the resulting Base64 signature with the x-webhook-signature header.",
      next: "Validate the event schema and match the provider order and payment attempt. Deduplicate delivery and use a business-level guard so repeated success events cannot fulfil the order twice.",
      code: cashfreeWebhookExample,
      source: paymentDocs.cashfreeWebhook,
      sourceLabel: "Cashfree webhook verification docs",
    },
  },
};
