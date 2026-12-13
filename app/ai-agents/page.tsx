import type { Metadata } from "next";
import { pageMetadata } from "@/app/seo";
import DetailMotion from "@/Components/DetailMotion";
import { GlassLink } from "@/Components/GlassTransition";
import { Code2, Image, PencilLine, Server } from "lucide-react";

export const metadata: Metadata = pageMetadata({
  title: "AI Agents I Use",
  description: "How Raj Barmaiya uses Codex, Claude, Kiro, Copilot, and ChatGPT for engineering and creative work.",
  path: "/ai-agents",
});

const workflow = [
  {
    title: "Frontend changes",
    description: "I mostly use Codex, Kiro, and GitHub Copilot for frontend edits.",
    icon: Code2,
  },
  {
    title: "Backend and full-stack work",
    description: "I mostly use Claude for backend changes or when I need to work on the frontend and backend together.",
    icon: Server,
  },
  {
    title: "UI and image generation",
    description: "I use Claude to generate UI concepts and ChatGPT to generate images.",
    icon: Image,
  },
  {
    title: "Product copy",
    description: "I use GitHub Copilot to draft product descriptions and short feature bullet points.",
    icon: PencilLine,
  },
];

export default function AiAgentsPage() {
  return (
    <main className="reference-detail wrap pt-6 pb-16 sm:pt-9 sm:pb-20">
      <GlassLink data-back href="/#approach" className="mb-5 inline-flex min-h-11 items-center font-medium text-accent hover:underline">Back to portfolio</GlassLink>
      <header className="mb-6 max-w-[68ch]">
        <h1 className="text-[clamp(2rem,5.5vw,3.5rem)]">AI Agents I <em className="accent-word">Use</em></h1>
        <p className="mt-3 text-muted">
          I’ve worked with Codex, Claude, Kiro, and GitHub Copilot. Most of my vibe coding happens in the terminal with Kiro, Claude, and Codex. I switch to desktop apps when I want to generate UI concepts or images.
        </p>
        <p className="mt-3 text-sm text-muted">These are my personal preferences, based on how I work.</p>
      </header>
      <dl className="grid gap-3 sm:grid-cols-2">
        {workflow.map(({ title, description, icon: Icon }) => (
          <div key={title} className="rounded-xl border border-line bg-surface p-4 sm:p-5">
            <dt className="flex items-center gap-2 font-display font-semibold">
              <Icon aria-hidden="true" className="size-5 shrink-0 text-accent" /> {title}
            </dt>
            <dd className="mt-2 text-muted">{description}</dd>
          </div>
        ))}
      </dl>
      <DetailMotion />
    </main>
  );
}
