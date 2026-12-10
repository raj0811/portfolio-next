export const education = [
  { date: "Feb 2022 – Feb 2023", title: "Full Stack Web Development", school: "Coding Ninjas", detail: "backend, frontend, Node.js, AWS" },
  { date: "2017 – 2020", title: "B.Com, Computer Applications", school: "GS College, Jabalpur" },
];

export default function Education() {
  return (
    <section id="education" className="block edu">
        <div className="sec-head"><h2>Education</h2><span className="count" aria-hidden="true">02</span></div>
        <div className="list">
          {education.map(({ date, title, school, detail }) => (
            <article key={title} className="row">
              <h3>{school}<span className="sub">{title}{detail && ` — ${detail}`}</span></h3>
              <div className="meta"><b>{date}</b><span>{detail ? "Certification" : "Degree"}</span></div>
            </article>
          ))}
        </div>
    </section>
  );
}
