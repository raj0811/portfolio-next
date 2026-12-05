import Link from "next/link";
import { projects } from "@/app/portfolio-data";
import { DiagramCover, Tags } from "./PortfolioVisuals";

export default function Projects() {
  return (
    <section id="projects" className="portfolio-section">
      <div className="wrap">
        <div className="section-heading">
          <h2 className="section-title">Projects</h2>
          <span className="font-mono text-[0.8125rem] text-muted">Open a project for architecture and schema</span>
        </div>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,235px),1fr))] gap-4">
          {projects.map((project) => (
            <Link key={project.id} href={`/projects/${project.id}`} className="flex min-w-0 flex-col gap-2.5 rounded-2xl border border-line bg-surface p-5 transition hover:border-accent motion-safe:hover:-translate-y-1 sm:p-6">
              <DiagramCover flow={project.flow} />
              <p className="font-mono text-xs text-muted">{project.date}</p>
              <h3 className="text-[1.1875rem]">{project.title}</h3>
              <p className="flex-1 text-[0.90625rem] text-muted">{project.tagline}</p>
              <Tags items={project.stack.slice(0, 3)} />
              <span className="text-sm font-semibold text-accent">View architecture</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
