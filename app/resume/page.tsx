import type { Metadata } from "next";
import Link from "next/link";
import { email, phone } from "@/Components/Contact";
import { education } from "@/Components/Education";
import { pageMetadata } from "@/app/seo";
import PrintResume from "@/Components/PrintResume";
import { experience, projects, resumeSkills, yearsOfExperience } from "@/app/portfolio-data";

export const metadata: Metadata = pageMetadata({
  title: "Resume",
  description: `Resume of Raj Barmaiya, backend software development engineer in Mumbai with ${yearsOfExperience} years in payments, APIs, microservices and e-commerce.`,
  path: "/resume",
});

const sectionTitle = "mt-5 mb-2.5 border-b border-[#d9dee8] pb-1 font-mono text-xs tracking-widest text-[#0f766e] uppercase";
const row = "mt-2.5 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1";

export default function ResumePage() {
  return (
    <main className="wrap py-6 sm:py-9 print:max-w-none print:p-0">
      <div className="mx-auto mb-5 flex max-w-[820px] flex-wrap items-center justify-between gap-3 print:hidden">
        <Link className="inline-flex min-h-11 items-center font-medium text-accent hover:underline" href="/#top">Back to portfolio</Link>
        <PrintResume />
      </div>
      <article className="mx-auto max-w-[820px] rounded-lg bg-white px-5 py-7 text-[0.90625rem] leading-[1.55] text-[#2a3142] shadow-lg sm:px-[52px] sm:py-12 print:max-w-none print:p-0 print:shadow-none">
        <h1 className="mb-2 text-3xl text-[#14171f]">Raj Barmaiya</h1>
        <p>Backend Software Development Engineer · {yearsOfExperience} years</p>
        <p>Mumbai, Maharashtra · <a className="wrap-anywhere hover:underline" href={`mailto:${email}`}>{email}</a> · {phone}</p>
        <p className="wrap-anywhere"><a className="hover:underline" href="https://github.com/raj0811">github.com/raj0811</a> · <a className="hover:underline" href="https://www.linkedin.com/in/raj-barmaiya-40885221b/">linkedin.com/in/raj-barmaiya-40885221b</a></p>
        <h2 className={sectionTitle}>Summary</h2>
        <p>Backend-focused engineer building reliable APIs, microservices, payment platforms and e-commerce systems, with hands-on webhook integrations, idempotency and production-ready delivery.</p>
        <h2 className={sectionTitle}>Experience</h2>
        {experience.map((role) => (
          <div key={role.id} className="print:break-inside-avoid">
            <div className={row}>
              <h3 className="text-[0.9375rem] text-[#14171f]">{role.title}, {role.company}</h3>
              <p className="text-[0.8125rem] text-[#4b5568]">{role.date}</p>
            </div>
            <ul className="mt-1 list-disc pl-[18px]">{role.highlights?.map((point) => <li key={point}>{point}</li>)}</ul>
          </div>
        ))}
        <h2 className={sectionTitle}>Projects</h2>
        {projects.map((project) => <p key={project.id} className="mb-1"><strong>{project.title}</strong> ({project.date}) · {project.tagline}</p>)}
        <h2 className={sectionTitle}>Skills</h2>
        {Object.entries(resumeSkills).map(([group, values]) => <p key={group} className="mb-1"><strong>{group}:</strong> {values.join(", ")}</p>)}
        <h2 className={sectionTitle}>Education</h2>
        {education.map(({ title, school, date }) => (
          <div className={row} key={title}>
            <h3 className="text-[0.9375rem] text-[#14171f]">{title}, {school}</h3>
            <p className="text-[0.8125rem] text-[#4b5568]">{date}</p>
          </div>
        ))}
      </article>
    </main>
  );
}
