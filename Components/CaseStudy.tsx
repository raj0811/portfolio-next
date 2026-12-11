import { GlassLink } from "./GlassTransition";
import DetailMotion from "@/Components/DetailMotion";
import AccentTitle from "./AccentTitle";
import type { CaseStudySection, PortfolioEntry } from "@/app/portfolio-data";
import { WhatsAppLink } from "./Contact";
import { DiagramCover, Tags } from "./PortfolioVisuals";
import SystemDesign from "./SystemDesign";
import { ArrowLeft } from "lucide-react";
import { Button } from "./ui/button";

function DetailSection({ section }: { section: CaseStudySection }) {
  return (
    <section className="mt-9">
      <h2 className="mb-3.5 text-[1.375rem]">{section.title}</h2>
      {section.kind === "cards" ? (
        <div className="grid gap-3 sm:grid-cols-2">
          {section.items.map(({ title, description, link }) => (
            <article key={title} className="rounded-xl border border-line bg-surface p-4 sm:p-5">
              <h3 className="mb-2 text-base">{title}</h3>
              <p className="text-sm text-muted">{description}</p>
              {link && <a href={link} className="mt-1 inline-flex min-h-11 items-center text-sm font-semibold text-accent hover:underline">Open the tool</a>}
            </article>
          ))}
        </div>
      ) : section.kind === "tags" ? (
        <Tags items={section.items} label={section.title} />
      ) : section.kind === "prose" ? (
        <div className="max-w-[72ch] space-y-3 text-muted">
          {section.items.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
      ) : (
        <ul className="grid gap-2.5">
          {section.items.map((item) => <li key={item} className="relative rounded-xl border border-line bg-surface py-3.5 pr-4 pl-10 before:absolute before:top-[1.55rem] before:left-4 before:h-0.5 before:w-2.5 before:bg-accent">{item}</li>)}
        </ul>
      )}
    </section>
  );
}

export default function CaseStudy({ entry }: { entry: PortfolioEntry }) {
  const project = !entry.company;
  const section = project ? "projects" : "experience";
  const anchor = project ? "work" : "experience";

  return (
    <main className="reference-detail">
      <Button className="mb-10" asChild><GlassLink href={`/#${anchor}`}><ArrowLeft size={16} aria-hidden="true" /> Back to {section}</GlassLink></Button>
      <p className="mb-4 font-mono text-xs tracking-widest text-accent uppercase">{[project ? "Project" : "Experience", entry.date].filter(Boolean).join(" · ")}</p>
      <h1 className="detail-title mb-4"><AccentTitle text={entry.title} /></h1>
      {(entry.company || entry.location) && <p className="text-muted">{[entry.company, entry.location].filter(Boolean).join(" · ")}</p>}
      {(entry.tagline || entry.intro) && <p className="mt-3 max-w-[64ch] text-lg text-muted sm:text-xl">{entry.tagline ?? entry.intro}</p>}
      <div className="reference-detail-band"><DiagramCover flow={entry.flow} large /></div>
      <div className="mt-9 grid gap-6 md:grid-cols-[1.4fr_1fr] md:gap-7">
        <section>
          <h2 className="mb-3.5 text-[1.375rem]">{project ? "About the project" : "About the company"}</h2>
          <p className="text-muted">{entry.about}</p>
          {(entry.link || entry.repositoryUrl) && (
            <div className="mt-2 flex flex-wrap gap-x-5">
              {entry.link && (
                <a href={entry.link} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center text-sm font-semibold text-accent hover:underline">
                  {project ? "Open live project" : "Visit company website"}
                </a>
              )}
              {entry.repositoryUrl && (
                <a href={entry.repositoryUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center text-sm font-semibold text-accent hover:underline">
                  View on GitHub
                </a>
              )}
            </div>
          )}
        </section>
        <section>
          <h2 className="mb-3.5 text-[1.375rem]">Tech stack</h2>
          <Tags items={entry.stack} />
        </section>
      </div>
      {entry.motivation && <DetailSection section={{ kind: "prose", title: "Why I built this", items: entry.motivation }} />}
      <DetailSection section={{ kind: "list", title: project ? "What I built" : "My responsibilities", items: entry.responsibilities }} />
      {entry.impact && (
        <section className="mt-9">
          <h2 className="mb-3.5 text-[1.375rem]">Impact</h2>
          <dl className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,190px),1fr))] gap-3">
            {entry.impact.map(([value, label]) => (
              <div key={label} className="flex flex-col rounded-xl border border-line bg-surface px-[18px] py-4 text-sm text-muted">
                <dt className="order-last">{label}</dt>
                <dd className="font-display text-[1.375rem] font-bold text-accent">{value}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}
      {entry.sections?.map((section) => <DetailSection key={section.title} section={section} />)}
      <SystemDesign flow={entry.flow} schema={entry.schema} note={entry.diagramNote} />
      {entry.feedback && (
        <section className="mt-9 rounded-2xl border border-line bg-surface p-5 sm:p-7">
          <h2 className="mb-2 text-[1.375rem]">Share your feedback</h2>
          <p className="mb-4 max-w-[64ch] text-muted">{entry.feedback}</p>
          <WhatsAppLink label="Send feedback on WhatsApp" />
        </section>
      )}
    <DetailMotion />
    </main>
  );
}
