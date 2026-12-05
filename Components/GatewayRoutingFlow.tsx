"use client";

import { useState } from "react";
import { ArrowDown, ArrowRight, CreditCard, Database, GitBranch, Layers, MousePointerClick, RotateCcw, ShieldCheck } from "lucide-react";

const paths = [
  {
    label: "First Pay click",
    summary: "This path creates one gateway payment and records which provider owns it.",
    steps: [
      { label: "Save internal order", detail: "Create the order in our database. Its gateway is still unassigned.", icon: Database },
      { label: "Customer clicks Pay", detail: "Load the order and check for an active payment attempt.", icon: MousePointerClick },
      { label: "Optimizer selects a gateway", detail: "Filter by supported features and apply the configured volume split.", icon: GitBranch },
      { label: "Create gateway payment", detail: "Call the selected adapter to get the provider order or checkout session.", icon: CreditCard },
      { label: "Persist and open checkout", detail: "Save the provider mapping in the database, cache it, then return checkout data.", icon: Layers },
    ],
  },
  {
    label: "Repeat Pay click",
    summary: "This path keeps the same gateway and payment reference, even if the routing weights have changed.",
    steps: [
      { label: "Customer clicks Pay again", detail: "The request refers to the same internal order.", icon: MousePointerClick },
      { label: "Look up the attempt", detail: "Use the cache for a fast lookup and fall back to the database on a miss.", icon: Layers },
      { label: "Read provider assignment", detail: "The stored attempt already identifies the gateway and its order or session.", icon: Database },
      { label: "Check current status", detail: "Continue the existing attempt and confirm its status when needed.", icon: ShieldCheck },
      { label: "Reuse the same payment", detail: "Resume checkout for a valid session or return the latest payment status.", icon: RotateCcw },
    ],
  },
];

export default function GatewayRoutingFlow() {
  const [selected, setSelected] = useState(0);
  const path = paths[selected];

  return (
    <div className="mt-5 rounded-2xl border border-line bg-raised/50 p-3 sm:p-5">
      <div className="flex flex-wrap gap-2" role="group" aria-label="Choose a payment routing scenario">
        {paths.map(({ label }, index) => (
          <button
            key={label}
            type="button"
            aria-pressed={index === selected}
            aria-controls="gateway-routing-diagram"
            onClick={() => setSelected(index)}
            className="min-h-11 rounded-full border border-line px-3.5 text-sm font-semibold text-muted transition hover:border-accent aria-pressed:border-accent aria-pressed:bg-glow aria-pressed:text-ink"
          >
            {label}
          </button>
        ))}
      </div>
      <div id="gateway-routing-diagram">
        <p className="mt-3 text-sm text-muted" aria-live="polite">{path.summary}</p>
        <ol key={selected} role="list" aria-label={path.label} className="mt-3 flex flex-col gap-2 lg:flex-row">
          {path.steps.map(({ label, detail, icon: Icon }, index) => (
            <li
              key={label}
              className="flex min-w-0 flex-col items-center gap-2 motion-safe:animate-flow-in lg:flex-1 lg:flex-row"
              style={{ animationDelay: `${index * 55}ms` }}
            >
              {index > 0 && (
                <>
                  <ArrowDown aria-hidden="true" className="size-4 shrink-0 text-muted lg:hidden" />
                  <ArrowRight aria-hidden="true" className="hidden size-4 shrink-0 text-muted lg:block" />
                </>
              )}
              <div className="w-full min-w-0 flex-1 rounded-xl border border-line bg-surface p-3 lg:self-stretch">
                <Icon aria-hidden="true" className="mb-2 size-[18px] text-accent" />
                <p className="text-sm leading-snug font-semibold">{label}</p>
                <p className="mt-1 text-sm leading-snug text-muted">{detail}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

