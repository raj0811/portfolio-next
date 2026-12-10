import Link from "next/link";
import { cacheLife } from "next/cache";
import { ArrowUpRight, BriefcaseBusiness } from "lucide-react";
import { experience, yearsOfExperience } from "@/app/portfolio-data";
import { Tags } from "./PortfolioVisuals";
import { GlassLink } from "./GlassTransition";

function formatTenure(startMonth: string, endMonth: string) {
  const [startYear, start] = startMonth.split("-").map(Number);
  const [endYear, end] = endMonth.split("-").map(Number);
  const totalMonths = (endYear - startYear) * 12 + end - start;
  if (totalMonths < 1) return "Less than 1 month";

  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;
  return [
    years && `${years} ${years === 1 ? "year" : "years"}`,
    months && `${months} ${months === 1 ? "month" : "months"}`,
  ].filter(Boolean).join(" ");
}

export default async function Experience() {
  "use cache";
  cacheLife("days");

  const currentMonth = new Date().toISOString().slice(0, 7);

  return (
    <section id="experience" className="og-sec">
      <div className="og-wrap">
        <BriefcaseBusiness className="og-mark" strokeWidth={1.5} aria-hidden="true" />
        <h2 className="og-h1">Work Experience</h2>
        <p className="og-intro">
          Over {yearsOfExperience} years, I’ve built backend tools for retailers and hotels, grown into a founding engineer and team lead in fintech, and taken on a full-stack D2C e-commerce platform.
        </p>
        <div>
          {experience.map((role) => (
            <article key={role.id} className="og-job">
              <div>
                <h3><Link href={`/experience/${role.id}`} className="job-target">{role.title}</Link></h3>
                <p className="co">{role.link ? <a className="job-company" href={role.link} target="_blank" rel="noopener noreferrer">{role.company}</a> : role.company}</p>
                <p className="loc">{role.location}</p>
                <div className="tl">
                  <p className="date">{role.date}</p>
                  <p className="dur">{formatTenure(role.startMonth, role.endMonth ?? currentMonth)}</p>
                  <GlassLink href={`/experience/${role.id}`} className="og-link job-details" aria-label={`View architecture & details for ${role.title} at ${role.company}`}>
                    View architecture &amp; details <ArrowUpRight className="ar" size={16} aria-hidden="true" />
                  </GlassLink>
                </div>
              </div>
              <div>
                  <p className="sum">{role.summary}</p>
                  {role.highlights && (
                    <ul role="list" className="job-highlights">
                      {role.highlights.map((point) => (
                        <li key={point}>{point}.</li>
                      ))}
                    </ul>
                  )}
                  <Tags items={role.stack.slice(0, 8)} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
