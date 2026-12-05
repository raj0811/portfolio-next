"use client";

import { useState } from "react";
import { ArrowDown, ArrowRight, BellRing, CheckCircle2, Code2, CreditCard, Globe, Server } from "lucide-react";
import { verificationExamples } from "./payment-flow-content";

const steps = {
  api: {
    label: "Order API",
    channel: "App backend",
    icon: Server,
    description: "My server first creates an internal order in the database and stores its amount and currency. The gateway receives a payment creation request only after the customer clicks Pay and the optimizer selects a provider for the first attempt.",
    next: "Save the provider and its references against the attempt. On a repeat click, recover the existing attempt before considering any new gateway call.",
  },
  checkout: {
    label: "Frontend checkout",
    channel: "Customer browser",
    icon: Globe,
    description: "The backend returns one JSON response shape. The checkout fields depend on the provider, such as an order ID, a payment session token, or a hosted checkout URL. The frontend reads the checkout type and opens the appropriate flow.",
    next: "Keep API secrets on the server. After checkout, show the payment status reported by your backend and allow a pending state.",
  },
  gateway: {
    label: "Payment gateway",
    channel: "Authorisation",
    icon: CreditCard,
    description: "The selected gateway processes the attempt. Some integrations capture automatically, while others support manual capture for eligible methods and accounts. Gateway adapters translate native responses into shared payment states.",
    next: "The callback and webhook are separate channels. Either can reach your backend first.",
  },
  callback: {
    label: "Checkout callback",
    channel: "Browser → backend",
    icon: Code2,
    description: "The customer’s browser returns to the app after checkout. Some gateways return a signed result, while others redirect the browser and require a separate server-side status lookup.",
    next: "Load the order from your database, verify that it belongs to the customer, and confirm its status through the selected adapter before fulfilling it.",
  },
  webhook: {
    label: "Webhook",
    channel: "Gateway → backend",
    icon: BellRing,
    description: "The gateway sends a server-to-server event. Signature headers, signing inputs and encodings vary by provider. Use the selected adapter to verify the original request bytes before parsing the payload.",
    next: "Validate and link the event to the stored attempt, persist it before acknowledging, and apply the payment state change idempotently.",
  },
  confirm: {
    label: "Confirm payment",
    channel: "App backend",
    icon: CheckCircle2,
    description: "Callback verification, webhook processing and provider status checks converge on one payment record. Track authorised, captured and failed attempts, with separate records for refunds and settlements.",
    next: "Commit the payment update and fulfilment work together, for example with a transaction and an outbox. A duplicate event or late authorisation must never fulfil another order or move a captured payment backwards.",
  },
};

type Step = keyof typeof steps;
type ExampleProvider = keyof typeof verificationExamples.callback;
const exampleProviders: ExampleProvider[] = ["Razorpay", "Cashfree"];

export default function PaymentFlow() {
  const [active, setActive] = useState<Step>("api");
  const [provider, setProvider] = useState<ExampleProvider>("Razorpay");
  const step = steps[active];
  const examples = active === "callback" || active === "webhook" ? verificationExamples[active] : null;

  function stepButton(id: Step) {
    const { label, channel, icon: Icon } = steps[id];
    return (
      <button
        type="button"
        aria-pressed={active === id}
        aria-controls="payment-flow-detail"
        onClick={() => setActive(id)}
        className="flex min-h-[76px] w-full min-w-0 items-center gap-2 rounded-xl border border-line bg-surface px-3 py-2.5 text-left transition hover:border-accent aria-pressed:border-accent aria-pressed:bg-glow sm:gap-3 sm:px-4"
      >
        <Icon aria-hidden="true" className="size-4 shrink-0 text-accent sm:size-5" />
        <span className="min-w-0">
          <span className="block text-sm leading-tight font-semibold sm:text-base">{label}</span>
          <span className="mt-1 block text-xs leading-tight text-muted">{channel}</span>
        </span>
      </button>
    );
  }

  return (
    <section aria-labelledby="payment-flow-title">
      <h2 id="payment-flow-title" className="mb-2 text-xl sm:text-2xl">How a payment flows</h2>
      <p className="mb-5 text-muted">Select a step to see how the flow works across gateways. Choose Checkout callback or Webhook to compare Razorpay and Cashfree verification examples.</p>
      <div className="rounded-2xl border border-line bg-raised/50 p-3 sm:p-5">
        <div className="mx-auto max-w-[730px]" role="group" aria-label="Payment flow steps">
          <div className="flex flex-col items-center gap-2 sm:flex-row">
            {stepButton("api")}
            <ArrowRight aria-hidden="true" className="size-4 shrink-0 rotate-90 text-muted sm:rotate-0" />
            {stepButton("checkout")}
            <ArrowRight aria-hidden="true" className="size-4 shrink-0 rotate-90 text-muted sm:rotate-0" />
            {stepButton("gateway")}
          </div>
          <ArrowDown aria-hidden="true" className="mx-auto my-2 size-4 text-muted" />
          <div className="mx-auto max-w-[535px] rounded-xl border border-dashed border-line px-2 py-2.5 sm:px-3">
            <p className="mb-2 text-center text-sm text-muted">Independent notifications</p>
            <div className="grid grid-cols-2 gap-2 sm:gap-3">
              {stepButton("callback")}
              {stepButton("webhook")}
            </div>
          </div>
          <ArrowDown aria-hidden="true" className="mx-auto my-2 size-4 text-muted" />
          <div className="mx-auto max-w-[270px]">{stepButton("confirm")}</div>
        </div>

        <div id="payment-flow-detail" role="region" aria-labelledby="payment-step-title" className="mt-5 min-w-0 rounded-xl border border-line bg-page p-4 sm:p-5">
          <h3 id="payment-step-title" aria-live="polite" className="font-display text-lg font-semibold">{step.label}</h3>
          <p className="mt-2 max-w-[74ch] text-muted">{step.description}</p>
          <p className="mt-3 max-w-[74ch]"><strong>What happens next</strong> {step.next}</p>
          {examples && (
            <div className="mt-5 border-t border-line pt-4">
              <div className="mb-3 flex flex-wrap gap-2" role="group" aria-label="Verification examples by gateway">
                {exampleProviders.map((name) => (
                  <button key={name} type="button" aria-pressed={name === provider} aria-controls="payment-provider-detail" onClick={() => setProvider(name)} className="min-h-11 rounded-full border border-line px-3.5 text-sm font-semibold text-muted transition hover:border-accent aria-pressed:border-accent aria-pressed:bg-glow aria-pressed:text-ink">
                    {name}
                  </button>
                ))}
              </div>
              <div id="payment-provider-detail">
                <div key={`${active}-${provider}`} className="motion-safe:animate-flow-in">
                  <p className="max-w-[74ch] text-muted">{examples[provider].explanation}</p>
                  <pre tabIndex={0} aria-label={`${provider} ${step.label} code example`} className="mt-3 max-w-full overflow-auto rounded-lg border border-line bg-surface p-3 font-mono text-xs leading-relaxed sm:p-4 sm:text-sm">
                    <code>{examples[provider].code}</code>
                  </pre>
                  <p className="mt-3 max-w-[74ch] text-muted">{examples[provider].next}</p>
                  <a href={examples[provider].source} target="_blank" rel="noopener noreferrer" className="mt-1 inline-flex min-h-11 items-center text-sm font-semibold text-accent hover:underline">
                    {examples[provider].sourceLabel}
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
