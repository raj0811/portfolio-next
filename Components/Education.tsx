const education = [
  { date: "2017–2020", title: "Bachelor of Commerce, Computer Applications", detail: "GS College, Jabalpur" },
  { date: "Feb 2022 – Feb 2023", title: "Full Stack Web Development", detail: "Coding Ninjas. Focus: backend, frontend, Node.js, AWS." },
];

export default function Education() {
  return <section id="education" className="section section-alt"><div className="wrap"><h2>Education and training</h2><div className="education-grid">{education.map((item) => <article className="card" key={item.title}><div className="date">{item.date}</div><h3>{item.title}</h3><p className="card-note last-note">{item.detail}</p></article>)}</div></div></section>;
}
