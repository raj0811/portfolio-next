"use client";

import { useState } from "react";
import { ArrowDown, Network, Server, Users } from "lucide-react";

const capacityPerInstance = 300;
const minimumInstances = 2;
const maximumInstances = 8;
const presets = [
  { label: "Light traffic", amount: 450 },
  { label: "Busy", amount: 1500 },
  { label: "Spike", amount: 3000 },
];

export default function ScalingDemo() {
  const [traffic, setTraffic] = useState(900);
  const required = Math.ceil(traffic / capacityPerInstance);
  const instances = Math.min(maximumInstances, Math.max(minimumInstances, required));
  const perInstance = Math.ceil(traffic / instances);
  const excess = Math.max(0, traffic - instances * capacityPerInstance);
  const formatter = new Intl.NumberFormat("en-IN");

  return (
    <figure className="mt-5 rounded-2xl border border-line bg-raised/50 p-4 sm:p-6">
      <figcaption className="mb-4 font-display text-lg font-semibold">Try scaling a load-balanced environment</figcaption>
      <div className="grid items-start gap-5 lg:grid-cols-[1fr_1.4fr]">
        <div className="rounded-xl border border-line bg-surface p-4">
          <div className="flex flex-wrap items-baseline justify-between gap-x-3">
            <label htmlFor="traffic-volume" className="font-semibold">Incoming traffic</label>
            <span className="font-mono text-sm text-accent">{formatter.format(traffic)} req/min</span>
          </div>
          <input
            id="traffic-volume"
            type="range"
            min={0}
            max={3600}
            step={150}
            value={traffic}
            aria-valuetext={`${formatter.format(traffic)} requests per minute`}
            onChange={(event) => setTraffic(event.currentTarget.valueAsNumber)}
            className="mt-3 h-9 w-full cursor-pointer accent-(--primary)"
          />
          <div aria-hidden="true" className="flex justify-between font-mono text-xs text-muted">
            <span>0</span><span>3,600 req/min</span>
          </div>
          <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Traffic presets">
            {presets.map(({ label, amount }) => (
              <button key={amount} type="button" onClick={() => setTraffic(amount)} aria-pressed={traffic === amount} className="min-h-11 rounded-lg border border-line px-2.5 text-sm transition hover:border-accent aria-pressed:border-accent aria-pressed:bg-glow">
                {label}
              </button>
            ))}
          </div>
          <div className="mt-4 border-t border-line pt-3 text-sm text-muted" aria-live="polite" aria-atomic="true">
            <p><strong className="text-ink">{instances} instances</strong> · about {formatter.format(perInstance)} requests/min each</p>
            {excess > 0 && <p className="mt-1 text-violet">At the scaling ceiling, demand exceeds the target by {formatter.format(excess)} requests/min.</p>}
          </div>
        </div>
        <div aria-label="Traffic flows from users through the load balancer to healthy EC2 instances" className="text-center">
          <div className="mx-auto flex w-fit items-center gap-2 rounded-lg border border-line bg-surface px-3 py-2 text-sm">
            <Users aria-hidden="true" className="size-4 text-accent" /> Incoming requests
          </div>
          <ArrowDown aria-hidden="true" className="mx-auto my-1.5 size-4 text-muted" />
          <div className="mx-auto flex w-fit items-center gap-2 rounded-lg border border-accent bg-glow px-3 py-2 text-sm font-semibold">
            <Network aria-hidden="true" className="size-4 text-accent" /> Application Load Balancer
          </div>
          <ArrowDown aria-hidden="true" className="mx-auto my-1.5 size-4 text-muted" />
          <div className="rounded-xl border border-dashed border-line bg-page p-3">
            <p className="mb-2 text-sm text-muted">EC2 Auto Scaling group</p>
            <ul role="list" className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {Array.from({ length: instances }, (_, index) => (
                <li key={index} className="flex min-w-0 items-center justify-center gap-1.5 rounded-lg border border-line bg-surface px-2 py-2 text-xs motion-safe:animate-flow-in" style={{ animationDelay: `${index * 25}ms` }}>
                  <Server aria-hidden="true" className="size-4 shrink-0 text-accent" /> EC2 {index + 1}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <p className="mt-4 text-sm text-muted">This example models 300 requests/min per instance with a minimum of 2 and a maximum of 8. In production, the scaling policy responds to measured load, and new targets need time to start and pass health checks.</p>
    </figure>
  );
}
