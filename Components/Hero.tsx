import { yearsOfExperience } from "@/app/portfolio-data";
import { ArrowDownRight, BriefcaseBusiness, CreditCard, Plug, Rocket, Server, Terminal } from "lucide-react";
import ApproachLink from "./ApproachLink";
import StatFlipCard from "./StatFlipCard";

const stats = [
  {
    title: yearsOfExperience,
    label: "years in software development",
    details: `${yearsOfExperience} years of experience across fintech, direct-to-consumer e-commerce, and SaaS products.`,
    icon: BriefcaseBusiness,
  },
  {
    title: "3",
    label: "startups, from backend developer to team lead",
    details: "Joined three startups as an early employee. Helped build products from scratch and set up development environments and project structures.",
    icon: Rocket,
  },
  {
    title: "5",
    label: "payment gateways integrated",
    details: "Integrated Cashfree, Razorpay, Easebuzz, CCAvenue, and PayU. Built split payments, settlement reconciliation, partial refunds, and capture-at-will flows.",
    icon: CreditCard,
  },
  {
    title: "Payments & Integrations",
    label: "Webhooks, APIs, and third-party services",
    details: "Integrated payment gateway webhooks and APIs, Shiprocket, and the WhatsApp API.",
    icon: Plug,
  },
];

const engineeringTopics = [
  {
    id: "fintech",
    title: "Fintech / Payment Gateways",
    description: "Explore the payment flows I built, gateway integrations, and what I learned along the way.",
    icon: CreditCard,
    color: "#263643",
  },
  {
    id: "devops",
    title: "DevOps & Scalability",
    description: "See how I deploy on AWS, scale with load balancers, and keep payment gateway traffic on a fixed IP.",
    icon: Server,
    color: "#38323f",
  },
  {
    id: "ai-agents",
    title: "AI Agents I Use",
    description: "How I use AI in the terminal and desktop apps for code, UI, images, and product copy.",
    icon: Terminal,
    color: "#39403a",
  },
];

export default function Hero() {
  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      <svg className="silhouette" viewBox="0 0 400 500" fill="#1c1d20" aria-hidden="true">
        <circle cx="200" cy="150" r="92" />
        <path d="M40 500c0-110 72-200 160-200s160 90 160 200z" />
      </svg>
      <div className="locate">
        <span>Based<br />in Mumbai,<br />India</span>
        <span className="globe" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.2"><circle cx="12" cy="12" r="10" /><ellipse cx="12" cy="12" rx="4.2" ry="10" /><path d="M2 12h20M4 7h16M4 17h16" /></svg></span>
      </div>
      <p className="role"><ArrowDownRight aria-hidden="true" />Software<br />Development Engineer</p>
      <h1 id="hero-title" className="sr-only">Raj Barmaiya</h1>
      <div className="marquee" aria-hidden="true">
        {[0, 1, 2, 3].map((piece) => <span key={piece}>Raj Barmaiya —</span>)}
      </div>
    </section>
  );
}

export function EngineeringApproach() {
  return (
    <section id="approach" className="block" aria-labelledby="engineering-approach-title">
        <div className="sec-head"><h2 id="engineering-approach-title">My engineering experience and approach</h2><span className="count" aria-hidden="true">03</span></div>
        <div className="list" id="engineering-approach">
          {engineeringTopics.map(({ id, title, description, icon: Icon, color }) => (
            <ApproachLink id={id} key={id} title={title} color={color}>
              <h3><span id={`${id}-link-title`}>{title}</span><span id={`${id}-link-description`} className="sub">{description}</span></h3>
              <span className="meta"><Icon aria-hidden="true" className="inline size-5" /></span>
            </ApproachLink>
          ))}
        </div>
    </section>
  );
}

export function PortfolioStats() {
  return (
    <ul className="stats" aria-label="Career highlights">
      {stats.map(({ icon: Icon, ...stat }) => (
        <StatFlipCard key={stat.title} {...stat} icon={<Icon size={26} strokeWidth={1.6} aria-hidden="true" />} />
      ))}
    </ul>
  );
}
