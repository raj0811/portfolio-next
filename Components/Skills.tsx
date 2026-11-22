const groups = [
  ["Languages", "Core languages for web and server work.", ["JavaScript", "HTML", "CSS"]],
  ["Backend", "Daily work: APIs and services.", ["Node.js", "Express.js", "NestJS", "REST APIs", "GraphQL", "Microservices", "Admin panels", "Role-based access control"]],
  ["Databases", "Data storage for transactional systems.", ["MongoDB", "DynamoDB"]],
  ["Cloud and DevOps", "Deploying and shipping services.", ["AWS", "S3", "Docker", "CI/CD", "Elastic Beanstalk", "AWS Certificate Manager", "AWS Amplify", "Load balancing", "GitHub"]],
  ["Integrations", "Connecting services and helping clients integrate reliably.", ["Payment gateways", "Shiprocket", "Client integration support", "Webhooks", "Asynchronous queues", "Retry patterns", "Idempotency"]],
  ["Testing and tools", "Keeping changes safe and easy to check.", ["Unit testing", "Postman", "VS Code", "Android Studio", "GitHub Copilot"]],
  ["AI-assisted development", "Active interest and hands-on use.", ["Codex", "Claude", "Antigravity", "Agentic coding workflows", "Coding assistants"]],
  ["Frontend", "Building responsive interfaces and full-stack web experiences.", ["React", "Next.js", "HTML", "CSS"]],
  ["Professional strengths", "How I work with teams.", ["Communication", "Teamwork", "Mentoring", "Collaboration"]],
];

export default function Skills() {
  return <section id="skills" className="section"><div className="wrap"><h2>Skills</h2><p className="lead">Grouped by what I use them for. The notes describe how I apply each area, not a rating.</p>
    <div className="card-grid">{groups.map(([title, note, tags]) => <article className="card skill-card" key={title as string}><h3>{title as string}</h3><p className="card-note">{note as string}</p><ul className="tags">{(tags as string[]).map((tag) => <li key={tag}>{tag}</li>)}</ul></article>)}</div>
  </div></section>;
}
