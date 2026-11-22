const projects = [
  { name: "Sprint Board", link: "https://projectra.vercel.app/", description: "Built a Jira-style sprint board for planning sprints and tasks, inviting teammates, and mapping workflows on an interactive canvas. Added drag-and-drop task management. Built entirely with Next.js.", tags: ["Next.js", "React", "Sprint planning", "Drag and drop", "Workflow canvas"] },
  { date: "May 2026", name: "Canteen Payment Solution", description: "An ERP-integrated payment module. Built digital canteen ordering, capture-at-will payments, approval workflows, transaction tracking, automated refunds, and an order-management dashboard.", tags: ["Node.js", "NestJS", "MongoDB", "AWS"] },
  { date: "Mar 2023", name: "Payment Gateway Optimizer", description: "Built centralized payment creation and routing services that select gateways using admin rules and transaction-volume distribution.", tags: ["Node.js", "NestJS", "Payment gateways", "MongoDB"] },
  { date: "Nov 2023", name: "Hotel Management System", description: "Implemented guest lifecycle workflows, automated check-in/check-out, tax-compliant invoice generation, and exportable PDF reporting.", tags: ["Node.js", "Express.js", "EJS", "AWS", "MongoDB"] },
];

export default function Projects() {
  return <section id="projects" className="section"><div className="wrap"><h2>Projects</h2><p className="lead">Selected backend work across payments, ordering, and hospitality.</p>
    <div className="card-grid">{projects.map((project) => <article className="card project-card" key={project.name}>{project.date && <div className="date">{project.date}</div>}<h3>{project.link ? <a className="project-title-link" href={project.link} target="_blank" rel="noopener noreferrer">{project.name}</a> : project.name}</h3><p className="project-copy">{project.description}</p><ul className="tags">{project.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul></article>)}</div>
  </div></section>;
}
