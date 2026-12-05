import Link from "next/link";
import { cacheLife } from "next/cache";
import { ChevronRight } from "lucide-react";
import { experience, yearsOfExperience } from "@/app/portfolio-data";
import { Tags } from "./PortfolioVisuals";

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
    <section id="experience" className="portfolio-section">
      <div className="wrap">
        <svg viewBox="0 0 68 64" aria-hidden="true" className="mb-5 h-[62px] w-[66px] fill-none">
          <defs><linearGradient id="experience-mark"><stop stopColor="#e879f9" /><stop offset="1" stopColor="#8b9dff" /></linearGradient></defs>
          <rect x="2" y="2" width="42" height="42" stroke="url(#experience-mark)" strokeWidth="3" />
          <rect x="22" y="20" width="42" height="42" stroke="url(#experience-mark)" strokeWidth="3" />
        </svg>
        <h2 className="mb-4 text-[clamp(2.375rem,6vw,4rem)]">Work Experience</h2>
        <p className="mb-9 max-w-[65ch] text-muted md:mb-14">
          Over {yearsOfExperience} years, I’ve built backend tools for retailers and hotels, grown into a founding engineer and team lead in fintech, and taken on a full-stack D2C e-commerce platform.
        </p>
        <div className="space-y-10 md:space-y-16">
          {experience.map((role) => (
            <article key={role.id} className="grid gap-4 border-b border-line pb-8 last:border-b-0 last:pb-0 md:grid-cols-[minmax(220px,1fr)_1.7fr] md:gap-12 md:border-0 md:pb-0">
              <div className="flex flex-col">
                <h3 className="mb-1 text-[clamp(1.375rem,2.6vw,1.75rem)]">{role.title}</h3>
                <a href={role.link} target="_blank" rel="noopener noreferrer" className="w-fit text-lg leading-tight font-medium text-muted hover:text-accent">{role.company}</a>
                <p className="mt-1 text-sm text-muted">{role.location}</p>
                <div className="relative mt-4 pl-6 before:absolute before:top-2 before:left-0 before:size-2.5 before:rounded-full before:bg-ink md:mt-6">
                  <p className="font-mono text-sm md:text-base">{role.date}</p>
                  <p className="mt-1 text-sm text-muted">{formatTenure(role.startMonth, role.endMonth ?? currentMonth)}</p>
                  <Link href={`/experience/${role.id}`} className="inline-flex min-h-11 items-center text-sm font-semibold text-accent hover:underline">
                    View architecture &amp; details
                  </Link>
                </div>
                <div className="ml-1 hidden min-h-[60px] w-0.5 flex-1 bg-line md:block" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <div className="space-y-4 text-[1.0625rem]">
                  <p>{role.summary}</p>
                  {role.highlights && (
                    <ul role="list" className="space-y-3">
                      {role.highlights.map((point) => (
                        <li key={point} className="flex items-start gap-2.5">
                          <ChevronRight aria-hidden="true" className="mt-1.5 size-4 shrink-0 text-accent" />
                          <span>{point}.</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
                <div className="mt-[18px]"><Tags items={role.stack.slice(0, 8)} /></div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
