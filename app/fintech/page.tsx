import type { Metadata } from "next";
import { pageMetadata } from "@/app/seo";
import DetailMotion from "@/Components/DetailMotion";
import { GlassLink } from "@/Components/GlassTransition";
import { ArrowDown, Check, CreditCard, GitBranch, Landmark, RotateCcw } from "lucide-react";
import GatewayRoutingFlow from "@/Components/GatewayRoutingFlow";
import PaymentFlow from "@/Components/PaymentFlow";
import { Tags } from "@/Components/PortfolioVisuals";
import { paymentDocs } from "@/Components/payment-flow-content";

export const metadata: Metadata = pageMetadata({
  title: "Fintech / Payment Gateways",
  description: "How Raj Barmaiya integrated 5+ payment gateways, standardized their APIs, and routed payments without creating duplicate attempts.",
  path: "/fintech",
});

const paymentExample = {
  orderId: "order_1042",
  attemptId: "attempt_01",
  gateway: "cashfree",
  amountMinor: 12000,
  currency: "INR",
  status: "pending",
};

const responseExamples = [
  {
    title: "JSON returned to the client",
    example: {
      ...paymentExample,
      checkout: { type: "payment_session", sessionId: "session_example" },
    },
  },
  {
    title: "Payment attempt stored in the database",
    example: {
      ...paymentExample,
      merchantAccountId: "merchant_edu",
      providerOrderId: "cf_order_1042",
      providerPaymentId: null,
      providerStatus: "ACTIVE",
    },
  },
];

const scalingChecks = [
  {
    title: "Double-clicks across servers",
    description: "Atomically reserve one active attempt per order in the database before the provider call. Concurrent requests can read the reservation and return the pending attempt while the first request finishes.",
  },
  {
    title: "Cache misses and expired sessions",
    description: "Write the gateway mapping to the database before caching it. Cache expiry must fall back to that mapping. If checkout expires, check the original provider’s status before renewing the session or starting a new attempt.",
  },
  {
    title: "Gateway timeouts and rate limits",
    description: "Reuse the same attempt reference and the provider’s idempotency key where supported. Look up uncertain attempts before retrying. Apply rate limits and backoff per provider so an outage does not overload healthy integrations.",
  },
  {
    title: "Webhook spikes and recovery",
    description: "Verify events and persist them before acknowledging. Process them through a queue with idempotent updates, monitor event lag and stuck attempts, and reconcile any remaining mismatches against provider records.",
  },
];

const concepts = [
  {
    title: "Capture at will",
    icon: CreditCard,
    description: "Authorise the payment first, then capture it when the order is approved. I built this for college canteens so staff can accept the order before the student is charged.",
    example: "For a ₹120 order, authorise ₹120 at checkout and capture it after approval. If the order is rejected, release or let the authorisation expire according to the gateway’s rules.",
    source: paymentDocs.capture,
    sourceLabel: "Capture settings",
  },
  {
    title: "Partial refunds",
    icon: RotateCcw,
    description: "A refund returns funds after capture. For a partial refund, send the original payment reference and the refund amount to the original gateway. Track the refund separately until its final status is confirmed.",
    example: "On a captured ₹120 order, refund ₹40 for an unavailable item. That leaves ₹80 of the original charge. Check the remaining refundable balance and make retries idempotent.",
    source: paymentDocs.refunds,
    sourceLabel: "Cashfree refund API",
  },
  {
    title: "Settlements",
    icon: Landmark,
    description: "Settlement moves collected funds to the merchant’s bank account. Reconcile each settlement against its payment, refund and fee entries, then match the net amount to the bank credit using the settlement ID and bank reference (UTR).",
    example: "If a batch contains ₹10,000 in captured payments, ₹200 in fees and tax, and ₹500 in refunds, the expected credit is ₹9,300 before any other adjustments.",
    source: paymentDocs.settlements,
    sourceLabel: "Settlement lifecycle",
  },
];

const problems = [
  {
    title: "Duplicate and delayed events",
    description: "The same payment update can arrive again or out of order. I used idempotency, async queues, retries and audit logs to process events reliably and keep a record of each change.",
  },
  {
    title: "Manual settlement reconciliation",
    description: "Finance teams needed to match gateway collections to bank deposits across institutions. I built a reconciliation engine that matches payments with settlements and flags discrepancies for review.",
  },
  {
    title: "Limited visibility into webhook delivery",
    description: "Clients needed to know which events we sent and whether delivery succeeded. I built webhook logs and analytics so clients and support teams could investigate delivery without guessing.",
  },
  {
    title: "Manual switching between gateways",
    description: "We needed to meet agreed volume targets across gateways. I moved the selection into a routing service that compares current transaction volume with the configured split.",
  },
];

const checklist = [
  "Create orders on the server. Derive the amount and currency from your own records and use integer minor units, such as paise for INR.",
  "Use a hosted checkout where possible. Keep API keys and webhook secrets server-side and separate test and live credentials.",
  "Verify checkout signatures and webhooks using each gateway’s documented scheme. Keep raw webhook bytes and confirm the order, amount, currency and status before fulfilment.",
  "Use idempotency and durable event storage for payment attempts, captures and refunds. Treat timeouts as unknown outcomes and check provider status before retrying or switching gateways.",
  "Test abandoned checkouts, delayed or duplicate events, rejected captures, partial refunds and settlement mismatches in the sandbox.",
  "Keep searchable order, provider payment, refund and settlement references. Monitor failures and reconcile against gateway reports and bank credits.",
];

export default function FintechPage() {
  return (
    <main className="reference-detail pt-6 pb-16 sm:pt-9 sm:pb-20">
      <div className="wrap">
        <GlassLink data-back href="/#approach" className="mb-5 inline-flex min-h-11 items-center font-medium text-accent hover:underline">Back to portfolio</GlassLink>
        <header className="mb-8 max-w-[75ch]">
          <h1 className="text-[clamp(2rem,5.5vw,3.5rem)]">Fintech / Payment <em className="accent-word">Gateways</em></h1>
          <p className="mt-3 mb-4 text-muted">
            I worked across 5+ payment gateways at Thrivedge Edutech, including Cashfree, Easebuzz, Razorpay, CCAvenue and PayU. I built a common payment API, provider adapters, webhook processing and settlement reconciliation for education institutions, plus capture-at-will ordering for college canteens.
          </p>
          <p className="mb-4 text-muted">
            Gateways differ in which APIs and features they expose, how checkout starts, what their responses look like, and how they confirm payments. I kept those differences in the adapters so the product could use one payment contract.
          </p>
          <Tags items={["Node.js", "NestJS", "MongoDB", "REST APIs", "Webhooks", "Async queues", "Idempotency"]} />
        </header>

        <nav aria-label="On this page" className="mb-8 flex flex-wrap gap-x-4 gap-y-1 border-b border-line pb-3 text-sm font-semibold text-accent">
          <a href="#payment-flow-title" className="inline-flex min-h-11 items-center hover:underline">Payment flow</a>
          <a href="#gateway-routing-title" className="inline-flex min-h-11 items-center hover:underline">Gateway routing</a>
          <a href="#gateway-contract-title" className="inline-flex min-h-11 items-center hover:underline">Payment contract</a>
          <a href="#gateway-scale-title" className="inline-flex min-h-11 items-center hover:underline">Scaling</a>
        </nav>

        <div className="space-y-10 sm:space-y-12">
          <PaymentFlow />

          <section aria-labelledby="payment-concepts-title">
            <h2 id="payment-concepts-title" className="mb-4 text-xl sm:text-2xl">Payment concepts in practice</h2>
            <article className="rounded-2xl border border-line bg-surface p-4 sm:p-6">
              <h3 className="flex items-center gap-2 font-display text-lg font-semibold">
                <GitBranch aria-hidden="true" className="size-5 shrink-0 text-accent" /> Split payments
              </h3>
              <p className="mt-2 max-w-[75ch] text-muted">
                A split payment allocates one customer payment to multiple recipients. For example, a marketplace can collect ₹1,000 at checkout, allocate ₹900 to the seller and keep ₹100 as its commission, before fees and taxes.
              </p>
              <figure className="mt-4 max-w-[610px] rounded-xl border border-line bg-page p-3 sm:p-4">
                <figcaption className="text-center text-sm font-medium">Example marketplace order</figcaption>
                <p className="mt-2 text-center font-mono text-lg font-semibold text-accent">₹1,000 paid at checkout</p>
                <ArrowDown aria-hidden="true" className="mx-auto my-2 size-4 text-muted" />
                <div aria-hidden="true" className="flex h-2.5 overflow-hidden rounded-full">
                  <div className="w-9/10 bg-accent" />
                  <div className="w-1/10 bg-violet" />
                </div>
                <dl className="mt-2 grid grid-cols-2 gap-3 text-sm">
                  <div><dt className="text-muted">Seller’s share</dt><dd className="font-mono font-semibold text-accent">₹900</dd></div>
                  <div className="text-right"><dt className="text-muted">Platform commission</dt><dd className="font-mono font-semibold text-violet">₹100</dd></div>
                </dl>
              </figure>
              <p className="mt-3 text-sm text-muted">The gateway can track transfers and settle eligible linked accounts separately. Refunds may also require reversing the relevant transfers.</p>
              <div className="flex flex-wrap gap-x-4">
                <a href={paymentDocs.split} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center text-sm font-semibold text-accent hover:underline">Razorpay Route docs</a>
                <a href={paymentDocs.cashfreeSplit} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center text-sm font-semibold text-accent hover:underline">Cashfree Easy Split docs</a>
              </div>
            </article>

            <div className="mt-4 grid gap-4 md:grid-cols-3">
              {concepts.map(({ title, icon: Icon, description, example, source, sourceLabel }) => (
                <article key={title} className="flex min-w-0 flex-col rounded-2xl border border-line bg-surface p-4 sm:p-5">
                  <h3 className="flex items-center gap-2 font-display text-lg font-semibold">
                    <Icon aria-hidden="true" className="size-5 shrink-0 text-accent" /> {title}
                  </h3>
                  <p className="mt-2 text-muted">{description}</p>
                  <p className="mt-3 flex-1 text-sm">{example}</p>
                  <a href={source} target="_blank" rel="noopener noreferrer" className="mt-1 inline-flex min-h-11 items-center text-sm font-semibold text-accent hover:underline">{sourceLabel}</a>
                </article>
              ))}
            </div>
          </section>

          <section aria-labelledby="gateway-routing-title">
            <h2 id="gateway-routing-title" className="mb-2 text-xl sm:text-2xl">How I route across gateways</h2>
            <p className="max-w-[76ch] text-muted">
              I create the order in our database first. When the customer clicks Pay, the optimizer checks the configured rules and current volume split, then selects an eligible gateway. Only then do I create the payment on that gateway. I save the gateway and its payment references in the database and cache so the next click can reuse the same attempt.
            </p>
            <GatewayRoutingFlow />
            <p className="mt-4 max-w-[76ch] text-muted">With a 60/40 target, if gateway A has handled 65% of the measured volume, the optimizer can favour eligible gateway B for the next new payment. Existing attempts, captures and refunds stay with the gateway that owns them.</p>
            <div className="mt-1 flex flex-wrap gap-x-5">
              <GlassLink href="/projects/optimizer" className="inline-flex min-h-11 items-center text-sm font-semibold text-accent hover:underline">Payment Gateway Optimizer</GlassLink>
              <GlassLink href="/projects/canteen" className="inline-flex min-h-11 items-center text-sm font-semibold text-accent hover:underline">Canteen Payment Solution</GlassLink>
            </div>
          </section>

          <section aria-labelledby="gateway-contract-title">
            <h2 id="gateway-contract-title" className="mb-2 text-xl sm:text-2xl">One payment contract across gateways</h2>
            <p className="max-w-[76ch] text-muted">
              I mapped each gateway’s response into structured JSON. The frontend gets a stable order ID, amount, currency and payment status, with a checkout type for the fields it needs. The database keeps those shared fields plus the gateway account, provider IDs and original status for webhook matching, support and reconciliation.
            </p>
            <p className="mt-3 max-w-[76ch] text-muted">
              I handle optional features through the adapter. For example, requirements such as manual capture narrow the eligible providers and payment methods. When an operation has no API, the workflow can use the provider’s documented report, dashboard or manual review path.
            </p>
            <p className="mt-4 text-sm text-muted">Example payloads for the same pending ₹120 payment.</p>
            <div className="mt-2 grid gap-3 md:grid-cols-2">
              {responseExamples.map(({ title, example }) => (
                <article key={title} className="min-w-0 rounded-xl border border-line bg-surface p-4">
                  <h3 className="text-base">{title}</h3>
                  <pre tabIndex={0} aria-label={title} className="mt-3 overflow-auto rounded-lg border border-line bg-page p-3 font-mono text-xs leading-relaxed sm:text-sm">
                    <code>{JSON.stringify(example, null, 2)}</code>
                  </pre>
                </article>
              ))}
            </div>
          </section>

          <section aria-labelledby="gateway-scale-title">
            <h2 id="gateway-scale-title" className="mb-2 text-xl sm:text-2xl">How I’d scale this flow</h2>
            <p className="mb-4 max-w-[76ch] text-muted">Keep each order tied to one active attempt, even across servers. Maintain rolling volume totals per merchant, currency and gateway so routing can read a small snapshot instead of scanning payment history on each Pay click.</p>
            <dl className="grid gap-3 sm:grid-cols-2">
              {scalingChecks.map(({ title, description }) => (
                <div key={title} className="rounded-xl border border-line bg-surface p-4">
                  <dt className="font-semibold">{title}</dt>
                  <dd className="mt-1 text-muted">{description}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section aria-labelledby="payment-problems-title">
            <h2 id="payment-problems-title" className="mb-4 text-xl sm:text-2xl">Integration problems I faced and how I solved them</h2>
            <dl className="grid gap-3 sm:grid-cols-2">
              {problems.map(({ title, description }) => (
                <div key={title} className="rounded-xl border border-line bg-surface p-4">
                  <dt className="font-semibold">{title}</dt>
                  <dd className="mt-1 text-muted">{description}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section aria-labelledby="payment-checklist-title">
            <h2 id="payment-checklist-title" className="mb-4 text-xl sm:text-2xl">What to check before going live</h2>
            <ul role="list" className="grid gap-3 rounded-2xl border border-line bg-surface p-4 sm:grid-cols-2 sm:p-5">
              {checklist.map((item) => (
                <li key={item} className="flex min-w-0 items-start gap-2.5">
                  <Check aria-hidden="true" className="mt-1.5 size-4 shrink-0 text-accent" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
      <DetailMotion />
    </main>
  );
}

