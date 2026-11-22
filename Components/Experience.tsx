const roles = [
  { title: "Full-Stack Engineer", company: "Alpha Male", companyUrl: "https://www.alphamale.co.in/", meta: "Mumbai, Maharashtra | Nov 2026 – Present", companySummary: "Alpha Male is a science-backed men’s wellness brand focused on evidence-informed products and wellness solutions.", skills: ["Node.js", "NestJS", "Next.js", "MongoDB", "AWS"], intro: "Built the brand’s e-commerce experience and admin tools, and managed deployment of the platform.", points: [
    "Created an e-commerce website for the brand’s products.",
    "Built an admin panel to manage the online store and its operations.",
    "Handled deployment of the website and supporting services on AWS.",
  ] },
  { title: "Founding Engineer & Team Lead", company: "Thrivedge Edutech Pvt. Ltd.", companyUrl: "https://www.clearn.in/", meta: "Mumbai, Maharashtra | Nov 2023 – Sept 2026", companySummary: "Thrivedge, now building ClearN, is developing financial infrastructure for India’s education sector. Its platform helps institutions and education partners manage payments, reconciliation, payouts, and financial operations in one place.", skills: ["Node.js", "NestJS", "React", "AWS", "MongoDB", "Payment gateways", "Webhooks", "GraphQL", "Unit testing", "Microservices"], intro: "Joined as a founding engineer and built the product from scratch, later growing into the team lead role.", points: [
    "Designed and scaled distributed backend systems and microservices for high-volume transactions, with a focus on reliability, performance, observability, and production stability.",
    "Architected a unified payment microservices layer that integrates multiple gateways, plus a settlement reconciliation engine adopted by 500+ institutions. It processes 2,000–2,500 transactions per day and ₹25–30 Cr in monthly transaction volume.",
    "Reduced manual reconciliation effort and related support workload by approximately 50%. Webhook analytics and reporting cut related support interactions and stakeholder meetings by approximately 40%.",
    "Introduced idempotency, asynchronous queue processing, retry orchestration, and audit logging. This supported approximately 99.9% uptime, p95 API latency under 300 ms, and transaction confirmation within 2 seconds.",
    "Raised unit-test coverage from approximately 0.5% to 80% in two months, reduced production incidents by approximately 30%, and mentored engineers.",
  ] },
  { title: "Backend Developer", company: "Magicstep Solution Pvt. Ltd.", companyUrl: "https://www.linkedin.com/company/magicstep", meta: "Remote | Mar 2023 – Oct 2023", companySummary: "Founded in 2020, Magicstep Solutions supports small and medium businesses with technology services that help strengthen their online presence.", skills: ["Node.js", "MongoDB", "HTML", "CSS", "APIs", "Microservices"], intro: "Joined as a backend developer and one of the company’s early employees. Learned the product in depth, maintained it, and delivered updates before taking ownership of a complete project vertical.", points: [
    "Developed with Node.js and maintained backend services, shipping updates as product needs evolved.",
    "Built and maintained APIs backed by MongoDB for multiple projects.",
    "Collaborated with the team across projects and documented APIs for clear integration and handover.",
    "Owned a complete project vertical, including an inventory and billing platform for grocery retailers.",
    "Developed a hotel guest-management module with check-in/check-out, tax-compliant invoices, and PDF reporting.",
  ] },
];

export default function Experience() {
  return <section id="experience" className="section section-alt"><div className="wrap"><h2>Experience</h2><p className="lead">Most recent first.</p>
    <ol className="timeline">{roles.map((role) => <li key={role.company}><article className="card"><h3>{role.title}<span>, </span><a className="company-name" href={role.companyUrl} target="_blank" rel="noopener noreferrer">{role.company}</a></h3><p className="meta">{role.meta}</p><details className="company-details"><summary>About the company</summary><p>{role.companySummary}</p></details>{role.skills && <ul className="tags role-tags" aria-label="Technologies and skills">{role.skills.map((skill) => <li key={skill}>{skill}</li>)}</ul>}{role.intro && <p className="role-intro">{role.intro}</p>}<ul className="points">{role.points.map((point) => <li key={point}>{point}</li>)}</ul></article></li>)}</ol>
    <p className="callout current-domain">Current domain: e-commerce platforms and admin panels.</p>
  </div></section>;
}
