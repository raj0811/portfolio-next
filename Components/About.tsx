export default function About() {
  return (
    <section id="about" className="intro" aria-labelledby="about-title">
      <h2 id="about-title" className="sr-only">About</h2>
      <p className="lead">
        I build <span className="lead-accent">reliable backend systems</span> where money has to be right.
        <span className="lead-sub">Backend SDE focused on payments and microservices.</span>
      </p>
      <div className="side">
          <p>{yearsOfExperience} years building production-ready APIs, microservices and integrations for fintech and D2C e-commerce. Based in Mumbai, Maharashtra.</p>
          <p>I started with full-stack training, then found I enjoy backend work most: the part where data, money and stock have to be correct every time.</p>
          <p>I like clear APIs, careful integrations and systems that behave well when something fails. I build reliable webhook integrations for payment workflows and enjoy mentoring other engineers.</p>
          <p>I use agentic coding tools such as Claude and Codex in my day-to-day workflow.</p>
      </div>
      <div className="about-btn"><a className="round fill" href={contact.resume} target="_blank" rel="noopener noreferrer">View resume</a></div>
    </section>
  );
}


import { contact, yearsOfExperience } from "@/app/portfolio-data";
