import type { Metadata } from "next";
import { pageMetadata } from "@/app/seo";
import DetailMotion from "@/Components/DetailMotion";
import { GlassLink } from "@/Components/GlassTransition";
import { incidents } from "@/app/portfolio-data";
import { ArrowDown, Building2, CreditCard, Database, Globe, Lightbulb, Wallet, Wrench } from "lucide-react";

export const metadata: Metadata = pageMetadata({
  title: "What I messed up and how I fixed it",
  description: "Recovering deleted transactions, reconciling a split-payment settlement, and restoring API access after a domain expired.",
  path: "/mistakes",
});

const icons = { "deleted-table": Database, "split-payments": Wallet, "domain-expiry": Globe } as const;

function SplitPaymentDiagram() {
  return (
    <figure className="mt-5 rounded-xl border border-line bg-page p-4 sm:p-5">
      <figcaption className="font-semibold">How split payments work</figcaption>
      <p className="mt-2 text-sm text-muted">
        A parent pays once. The payment gateway allocates the payment across accounts according to the split instructions. Schools can separate tuition from transport fees, and other organisations can settle shares with partners or service providers without making separate manual transfers.
      </p>
      <div className="mx-auto mt-4 grid max-w-lg justify-items-center gap-2 text-center text-sm">
        <div className="flex items-center gap-2 rounded-lg border border-line bg-surface px-3 py-2 font-semibold">
          <CreditCard aria-hidden="true" className="size-4 text-accent" />
          Parent pays ₹5,000
        </div>
        <ArrowDown aria-hidden="true" className="size-4 text-muted" />
        <div className="rounded-lg border border-line bg-surface px-3 py-2 font-semibold">Gateway applies the split</div>
        <div className="grid w-full grid-cols-2 gap-2 sm:gap-4">
          {[
            { name: "Main account", share: "₹4,500 tuition", icon: Building2 },
            { name: "Split account", share: "₹500 transport", icon: Wallet },
          ].map(({ name, share, icon: Icon }) => (
            <div key={name} className="flex min-w-0 flex-col items-center gap-2">
              <ArrowDown aria-hidden="true" className="size-4 text-muted" />
              <div className="grid flex-1 justify-items-center gap-1 self-stretch rounded-lg border border-line bg-surface p-2 sm:p-3">
                <Icon aria-hidden="true" className="size-4 text-accent" />
                <span className="font-semibold">{name}</span>
                <span className="text-muted">{share}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
      <p className="mt-4 text-center text-xs text-muted">Illustrative amounts</p>
    </figure>
  );
}

export default function MistakesPage() {
  return (
    <main className="reference-detail wrap pt-6 pb-16 sm:pt-9 sm:pb-20">
      <GlassLink data-back href="/#mistakes" className="mb-5 inline-flex min-h-11 items-center gap-2 font-medium text-accent hover:underline">
        Back to portfolio
      </GlassLink>
      <header className="mb-8 max-w-[70ch]">
        <h1 className="text-[clamp(2rem,5.5vw,3.5rem)]">What I messed up and how I fixed it</h1>
        <p className="mt-3 text-muted">
          A deleted table, a settlement that went to the wrong account, and a domain outage. Here’s how I handled each one and what I took away from it.
        </p>
      </header>
      <div className="max-w-4xl space-y-5 sm:space-y-7">
        {incidents.map(({ id, title, impact, fix, lesson }) => {
          const Icon = icons[id];
          return (
          <article key={id} aria-labelledby={id} className="rounded-2xl border border-line bg-surface p-4 shadow-sm transition-shadow hover:shadow-md sm:p-6">
            <h2 id={id} className="flex items-start gap-3 text-xl sm:text-2xl">
              <Icon aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-accent sm:size-6" />
              {title}
            </h2>
            <p className="mt-3 text-muted">{impact}</p>
            {id === "split-payments" && <SplitPaymentDiagram />}
            <div className="mt-5 rounded-xl border border-line border-l-4 border-l-accent bg-page p-3 sm:p-4">
              <h3 className="flex items-center gap-2 text-base">
                <Wrench aria-hidden="true" className="size-4 text-accent" />
                How I fixed it
              </h3>
              <p className="mt-2">{fix}</p>
            </div>
            <div className="mt-4">
              <h3 className="flex items-center gap-2 text-base">
                <Lightbulb aria-hidden="true" className="size-4 text-accent" />
                What I learned
              </h3>
              <p className="mt-2 text-muted">{lesson}</p>
            </div>
          </article>
          );
        })}
      </div>
      <DetailMotion />
    </main>
  );
}
