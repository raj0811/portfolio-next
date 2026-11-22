const technologies = [
    ["code", "Node.js"], ["code", "NestJS"], ["code", "JavaScript"], ["database", "MongoDB"],
    ["cloud", "AWS"], ["box", "Docker"], ["network", "REST APIs"], ["graph", "GraphQL"],
];

function SkillIcon({ kind }: { kind: string }) {
    const common = { width: 16, height: 16, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true as const };
    if (kind === "database") return <svg {...common}><ellipse cx="12" cy="5" rx="8" ry="3" /><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" /></svg>;
    if (kind === "cloud") return <svg {...common}><path d="M7 18h10a4 4 0 0 0 .5-8A6 6 0 0 0 6 9a4.5 4.5 0 0 0 1 9Z" /></svg>;
    if (kind === "box") return <svg {...common}><path d="m12 3 9 5-9 5-9-5 9-5ZM3 8v9l9 5 9-5V8M12 13v9" /></svg>;
    if (kind === "network") return <svg {...common}><circle cx="5" cy="12" r="2" /><circle cx="19" cy="6" r="2" /><circle cx="19" cy="18" r="2" /><path d="m7 11 10-4M7 13l10 4" /></svg>;
    if (kind === "graph") return <svg {...common}><path d="M4 19V5m0 14h17M7 15l4-4 3 2 6-7" /></svg>;
    return <svg {...common}><path d="m8 5-6 7 6 7M16 5l6 7-6 7M14 4l-4 16" /></svg>;
}

function SocialIcon({ kind }: { kind: "github" | "linkedin" }) {
  if (kind === "github") return <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.1c-3.1.67-3.75-1.32-3.75-1.32-.5-1.28-1.24-1.62-1.24-1.62-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 1.7 2.61 1.21 3.25.92.1-.72.39-1.21.71-1.49-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.12-1.45 3.05-1.15 3.05-1.15.61 1.54.23 2.68.12 2.96.71.78 1.14 1.78 1.14 3.01 0 4.29-2.61 5.23-5.1 5.5.4.35.76 1.03.76 2.08v3.07c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z"/></svg>;
  return <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.13 1.44-2.13 2.94v5.67H9.35V9h3.42v1.56h.05a3.75 3.75 0 0 1 3.37-1.85c3.6 0 4.26 2.37 4.26 5.45v6.29ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56c0 .95.79 1.72 1.77 1.72h20.45c.98 0 1.78-.77 1.78-1.72V1.72c0-.95-.8-1.72-1.78-1.72Z"/></svg>;
}

export default function Hero() {
    return (
        <section id="top" className="hero">
            <div className="wrap hero-grid">
                <div>
                    <h1>Hi, I’m Raj Barmaiya</h1>
                    <p className="role">Software Development Engineer | Full Stack Engineer</p>
                    <p className="hero-copy">I build reliable backend systems, payment platforms, and e-commerce experiences. I have 4+ years of software development experience, with a focus on APIs, microservices, integrations, and production-ready systems.</p>
          <div className="hero-details"><span>Mumbai, Maharashtra</span><a href="mailto:rpbarmaiya@gmail.com">rpbarmaiya@gmail.com</a></div>
          <div className="button-row"><a className="button primary" href="#projects">View my work</a><a className="button secondary" href="#contact">Contact me</a><a className="social-link" href="https://www.linkedin.com/in/raj-barmaiya-40885221b/" target="_blank" rel="noreferrer" aria-label="LinkedIn profile"><SocialIcon kind="linkedin" /></a><a className="social-link" href="https://github.com/raj0811" target="_blank" rel="noreferrer" aria-label="GitHub profile"><SocialIcon kind="github" /></a></div>
                </div>
                <div className="technology-cloud" aria-label="Core technologies">
                    <div className="cloud-core">Full Stack<span>Frontend + backend engineering</span></div>
                    {technologies.map(([icon, technology], index) => <span className={`tech-chip chip-${index + 1}`} key={technology}><SkillIcon kind={icon} /><span className="tech-label">{technology}</span></span>)}
                </div>
            </div>
        </section>
    );
}
