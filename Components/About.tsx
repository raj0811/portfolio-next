export default function About() {
  return (
    <section id="about" className="portfolio-section">
      <div className="wrap">
        <div className="section-heading">
          <h2 className="section-title">About</h2>
          <span className="font-mono text-[0.8125rem] text-muted">Mumbai, Maharashtra</span>
        </div>
        <div className="max-w-[70ch] space-y-3.5 text-muted">
          <p className="text-ink">I started with full-stack training, then found I enjoy backend work most: the part where data, money and stock have to be correct every time.</p>
          <p>I like clear APIs, careful integrations and systems that behave well when something fails. I build reliable webhook integrations for payment workflows and enjoy mentoring other engineers.</p>
          <p>I use agentic coding tools such as Claude and Codex in my day-to-day workflow.</p>
        </div>
      </div>
    </section>
  );
}
