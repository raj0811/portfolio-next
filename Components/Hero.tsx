import Link from "next/link";
import { yearsOfExperience } from "@/app/portfolio-data";
import { CreditCard, Server, Terminal } from "lucide-react";
import { SocialLinks } from "./Contact";

const stats = [
  [yearsOfExperience, "years in software development"],
  ["3", "Startups, from backend developer to team lead"],
  ["5+", "payment gateways integrated"],
  ["Payments", "and e-commerce platforms"],
];

const engineeringTopics = [
  {
    id: "fintech",
    title: "Fintech / Payment Gateways",
    description: "Explore the payment flows I built, gateway integrations, and what I learned along the way.",
    icon: CreditCard,
  },
  {
    id: "devops",
    title: "DevOps & Scalability",
    description: "See how I deploy on AWS, scale with load balancers, and keep payment gateway traffic on a fixed IP.",
    icon: Server,
  },
  {
    id: "ai-agents",
    title: "AI Agents I Use",
    description: "How I use AI in the terminal and desktop apps for code, UI, images, and product copy.",
    icon: Terminal,
  },
];

export default function Hero() {
  return (
    <section id="top" className="wrap pt-12 pb-10 sm:pt-16 sm:pb-14 lg:pt-[84px]" aria-labelledby="hero-title">
      <p className="mb-[22px] inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1.5 font-mono text-xs text-muted sm:px-3.5 sm:text-[0.8125rem]">
        <span className="size-2 shrink-0 rounded-full bg-accent ring-4 ring-glow" aria-hidden="true" />
        Backend SDE · Payments · Microservices
      </p>
      <h1 id="hero-title" className="max-w-[14ch] text-[clamp(2.375rem,7vw,4.875rem)]">
        I build <em className="bg-linear-[100deg] from-accent to-violet bg-clip-text text-transparent not-italic">reliable backend systems</em> where money has to be right.
      </h1>
      <p className="mt-[22px] mb-7 max-w-[58ch] text-[clamp(1.0625rem,2vw,1.25rem)] text-muted">
        {yearsOfExperience} years building production-ready APIs, microservices and integrations for fintech and D2C e-commerce. Based in Mumbai.
      </p>
      <div className="flex flex-wrap gap-2.5">
        <Link className="action action-primary" href="/resume">
          <svg viewBox="0 0 16 16" aria-hidden="true" className="size-[17px] fill-none stroke-current stroke-[1.3]"><path strokeLinejoin="round" d="M3.5 1.5h6l3 3v10h-9zM9.5 1.5v3h3M5.5 8h5M5.5 11h5" /></svg>
          View resume
        </Link>
        <a className="action" href="#projects">View my work</a>
        <SocialLinks />
      </div>
      <div className="mt-7">
        <h2 className="mb-2.5 text-base font-semibold sm:text-lg">My engineering experience and approach</h2>
        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {engineeringTopics.map(({ id, title, description, icon: Icon }) => (
            <Link
              id={id}
              key={id}
              href={`/${id}`}
              aria-labelledby={`${id}-link-title`}
              aria-describedby={`${id}-link-description`}
              className="group flex min-w-0 items-center gap-3 rounded-xl border border-line bg-surface px-3.5 py-3 transition hover:border-accent sm:px-4"
            >
              <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-glow text-accent">
                <Icon aria-hidden="true" className="size-5" />
              </span>
              <span className="min-w-0">
                <span id={`${id}-link-title`} className="block font-semibold group-hover:text-accent">{title}</span>
                <span id={`${id}-link-description`} className="mt-0.5 block text-sm leading-snug text-muted">{description}</span>
              </span>
            </Link>
          ))}
        </div>
      </div>
      <dl className="mt-8 grid grid-cols-2 gap-2.5 sm:mt-[52px] sm:gap-3.5 lg:grid-cols-4">
        {stats.map(([value, label]) => (
          <div key={label} className="flex min-w-0 flex-col rounded-[14px] border border-line bg-surface px-3 py-4 sm:px-5">
            <dt className="order-last mt-1 text-[0.84375rem] leading-snug text-muted">{label}</dt>
            <dd className="font-display text-[clamp(1.25rem,4vw,1.75rem)] leading-tight font-bold text-accent">{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
