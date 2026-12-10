import Link from "next/link";
import { projects } from "@/app/portfolio-data";
import { ArrowUpRight } from "lucide-react";
import { DiagramCover, Tags } from "./PortfolioVisuals";

export default function Projects() {
  return (
    <section id="projects" className="og-sec">
      <div className="og-wrap">
        <div className="og-head">
          <h2 className="og-h2">Projects</h2>
          <span className="og-hint">Open a project for architecture and schema</span>
        </div>
        <div className="og-cards">
          {projects.map((project) => (
            <Link key={project.id} href={`/projects/${project.id}`} className="og-card">
              <DiagramCover flow={project.flow} className="thumb" />
              <span className="date">{project.date}</span>
              <h3>{project.title}</h3>
              {project.tagline && <p>{project.tagline}</p>}
              <Tags items={project.stack.slice(0, 3)} />
              <span className="og-link">View architecture <ArrowUpRight className="ar" aria-hidden="true" size={16} /></span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
