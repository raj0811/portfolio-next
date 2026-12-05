export const education = [
  { date: "Feb 2022 – Feb 2023", title: "Full Stack Web Development", school: "Coding Ninjas", detail: "backend, frontend, Node.js, AWS" },
  { date: "2017 – 2020", title: "B.Com, Computer Applications", school: "GS College, Jabalpur" },
];

export default function Education() {
  return (
    <section id="education" className="portfolio-section">
      <div className="wrap">
        <h2 className="section-title mb-7">Education</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {education.map(({ date, title, school, detail }) => (
            <article key={title} className="rounded-[14px] border border-line bg-surface px-[22px] py-5">
              <p className="font-mono text-xs text-muted">{date}</p>
              <h3 className="my-1 text-[1.0625rem]">{title}</h3>
              <p className="text-[0.90625rem] text-muted">{school}{detail && ` · ${detail}`}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
