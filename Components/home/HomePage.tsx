import type { CSSProperties } from "react";
import { Mail } from "lucide-react";
import { siGithub, siInstagram, siWhatsapp } from "simple-icons";
import { contact, home, incidents, projects, site } from "@/app/portfolio-data";
import { GlassLink } from "../GlassTransition";
import Clock from "./Clock";
import HomeRoot from "./HomeRoot";
import Playground from "./Playground";
import Text, { SplitText } from "./Text";
import WorkList from "./WorkList";

const ArrowUpRight = ({ width = 18, weight = 2.4 }: { width?: number; weight?: number }) => (
  <svg width={width} height={width} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={weight} aria-hidden="true"><path d="M7 17L17 7M9 7h8v8" /></svg>
);
const ArrowRight = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
);

const logo = (path: string) => <svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor" aria-hidden="true"><path d={path} /></svg>;
// LinkedIn is not in simple-icons or lucide (trademark); this is the mark the old contact section used.
const linkedinPath = "M0 1.15C0 .52.52 0 1.17 0h13.66C15.48 0 16 .52 16 1.15v13.7c0 .63-.52 1.15-1.17 1.15H1.17C.52 16 0 15.48 0 14.85zM4.94 13.4V6.17H2.54v7.23zM3.74 5.18c.84 0 1.36-.55 1.36-1.25-.02-.71-.52-1.26-1.35-1.26s-1.37.55-1.37 1.26c0 .7.52 1.25 1.34 1.25zM13.6 13.4V9.25c0-2.22-1.19-3.25-2.77-3.25-1.28 0-1.85.7-2.17 1.2V6.17H6.25c.03.68 0 7.23 0 7.23h2.41V9.36c0-.22.02-.43.08-.59.17-.43.57-.88 1.23-.88.87 0 1.21.66 1.21 1.63v3.88z";
const socialIcons: Record<string, React.ReactNode> = {
  github: logo(siGithub.path),
  linkedin: <svg viewBox="0 0 16 16" width="17" height="17" fill="currentColor" aria-hidden="true"><path d={linkedinPath} /></svg>,
  whatsapp: logo(siWhatsapp.path),
  instagram: logo(siInstagram.path),
  mail: <Mail size={19} strokeWidth={2} aria-hidden="true" />,
};

const serviceIcons = {
  payments: <><rect x="2" y="5" width="20" height="14" rx="2" /><path d="M2 10h20M6 15h4" /></>,
  cloud: <path d="M17.5 19H7a5 5 0 01-.9-9.9A6 6 0 0117.8 9 4.5 4.5 0 0117.5 19z" />,
  store: <path d="M6 2l-3 4v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4zM3 6h18M16 10a4 4 0 01-8 0" />,
  backend: <><ellipse cx="12" cy="5" rx="9" ry="3" /><path d="M3 5v14c0 1.7 4 3 9 3s9-1.3 9-3V5M3 12c0 1.7 4 3 9 3s9-1.3 9-3" /></>,
};

const incidentIcons = {
  "deleted-table": <><ellipse cx="12" cy="5" rx="9" ry="3" /><path d="M3 5v14c0 1.7 4 3 9 3s9-1.3 9-3V5M3 12c0 1.7 4 3 9 3s9-1.3 9-3" /></>,
  "split-payments": <><path d="M19 7V4a1 1 0 00-1-1H5a2 2 0 000 4h15a1 1 0 011 1v4h-3a2 2 0 000 4h3a1 1 0 001-1v-2a1 1 0 00-1-1" /><path d="M3 5v14a2 2 0 002 2h15a1 1 0 001-1v-4" /></>,
  "domain-expiry": <><circle cx="12" cy="12" r="10" /><path d="M2 12h20M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z" /></>,
};

function ApproachVisual({ kind }: { kind: "pay" | "ops" | "ai" }) {
  if (kind === "pay") return <div className="ap-vis v-pay" aria-hidden="true"><i /><i /><i /><b /></div>;
  if (kind === "ops") return <div className="ap-vis v-ops" aria-hidden="true"><i /><i /><i /><i /><i /></div>;
  const { prompt, typed } = home.approach.terminal;
  return <div className="ap-vis v-ai" aria-hidden="true"><span className="mono">{prompt}<em>{typed}</em><u /></span></div>;
}

export default function HomePage() {
  const { hero, playground, services, stats, work, approach, experience, process } = home;
  const marquee = [...home.marquee, ...home.marquee];
  // only list projects that have a detail page
  const workItems = work.items.filter((item) => projects.some((project) => project.id === item.id));

  return (
    <HomeRoot>
      <main id="top">
        {/* HERO */}
        <section className="hero wrap" aria-labelledby="hero-title">
          <div className="hero-top">
            <div className="badge"><div className="av" aria-hidden="true">{site.logo}</div>{hero.badge}</div>
            <div className="mono hero-clock">{hero.clockPrefix} <Clock /> · {hero.clockSuffix}</div>
          </div>
          <h1 id="hero-title">
            {hero.lines.map((line, index) => <span key={index} className="line"><span><Text segments={line} /></span>{" "}</span>)}
          </h1>
          <div className="hero-bottom">
            <div className="hero-copy">
              <div className="hero-intro">{hero.intro.map((paragraph, index) => <p key={index}><Text segments={paragraph} /></p>)}</div>
              <div className="ctas">
                <a href={`#${hero.primary.id}`} className="btn primary magnetic"><div className="fill" /><span>{hero.primary.label}</span><ArrowUpRight /></a>
                <a href={`#${hero.secondary.id}`} className="btn ghost magnetic"><div className="fill" /><span>{hero.secondary.label}</span></a>
                <a href={hero.resume.href} target="_blank" rel="noopener noreferrer" className="btn ghost magnetic"><div className="fill" /><span>{hero.resume.label}</span><ArrowUpRight /></a>
              </div>
              <ul className="socials" aria-label="Social links">
                {hero.socials.map((social) => (
                  <li key={social.label}>
                    <a href={social.href} aria-label={social.label} title={social.label} {...(social.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                      {socialIcons[social.icon]}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <Playground copy={playground} />
          </div>
        </section>

        <div className="marquee" aria-hidden="true"><div className="track">{marquee.map((word, index) => <span key={index}>{word}</span>)}</div></div>

        {/* SERVICES */}
        <section id="services" className="wrap" aria-labelledby="services-title">
          <div className="svc-head">
            <div>
              <span className="eyebrow">{services.eyebrow}</span>
              <h2 id="services-title" className="title split"><SplitText segments={services.title} /></h2>
            </div>
            <p className="rv">{services.intro}</p>
          </div>
          <div className="services">
            {services.items.map((item) => (
              <div key={item.title} className={`card tilt rv${item.feature ? " feature" : ""}`}>
                <span className="num mono">{item.num}</span>
                <div className="ico" style={{ background: item.feature ? "#000" : `${item.color}22` }}>
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke={item.color} strokeWidth="2" aria-hidden="true">{serviceIcons[item.icon]}</svg>
                </div>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
                <ul>{item.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
              </div>
            ))}
          </div>
        </section>

        {/* STATS */}
        <div className="wrap">
          <div className="stats">
            {stats.map((stat) => (
              <div key={stat.label} className="stat rv">
                <div className="big">
                  <span className="sr-only">{stat.to.toFixed(stat.decimals)}{stat.suffix}</span>
                  <span aria-hidden="true"><span className="ctr" data-to={stat.to} data-dec={stat.decimals}>0</span><em>{stat.suffix}</em></span>
                </div>
                <p>{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* WORK */}
        <section id="work" className="wrap" aria-labelledby="work-title">
          <span className="eyebrow">{work.eyebrow}</span>
          <h2 id="work-title" className="title split"><SplitText segments={work.title} /></h2>
          <WorkList items={workItems} />
        </section>

        {/* APPROACH */}
        <section id="approach" className="wrap" style={{ paddingTop: 40 }} aria-labelledby="approach-title">
          <span className="eyebrow">{approach.eyebrow}</span>
          <h2 id="approach-title" className="title split"><SplitText segments={approach.title} /></h2>
          <div className="approach">
            {approach.items.map((item) => (
              <GlassLink key={item.href} className="ap rv" href={item.href} style={{ "--c": item.color } as CSSProperties}>
                <div className="ap-top"><span className="mono">{item.num}</span><span className="ap-go"><ArrowUpRight /></span></div>
                <ApproachVisual kind={item.visual} />
                <h3>{item.title}</h3>
                <p>{item.body}</p>
                <span className="ap-link">{approach.link}</span>
              </GlassLink>
            ))}
          </div>
        </section>

        {/* LESSONS */}
        <section id="mistakes" className="wrap" style={{ paddingTop: 40 }} aria-labelledby="mistakes-title">
          <div className="svc-head">
            <div>
              <span className="eyebrow">{home.mistakes.eyebrow}</span>
              <h2 id="mistakes-title" className="title split"><SplitText segments={home.mistakes.title} /></h2>
            </div>
            <p className="rv">{home.mistakes.intro}</p>
          </div>
          <div className="approach">
            {incidents.map((incident, index) => (
              <GlassLink key={incident.id} className="ap lesson rv" href={`/mistakes#${incident.id}`} style={{ "--c": home.mistakes.colors[incident.id] } as CSSProperties}>
                <div className="ap-top"><span className="mono">{String(index + 1).padStart(2, "0")}</span><span className="ap-go"><ArrowUpRight /></span></div>
                <div className="lesson-ico" aria-hidden="true">
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">{incidentIcons[incident.id]}</svg>
                </div>
                <h3>{incident.title}</h3>
                <p>{incident.summary}</p>
                <span className="ap-link">{home.mistakes.link}</span>
              </GlassLink>
            ))}
          </div>
        </section>

        {/* EXPERIENCE */}
        <section id="experience" className="wrap" style={{ paddingTop: 40 }} aria-labelledby="experience-title">
          <span className="eyebrow">{experience.eyebrow}</span>
          <h2 id="experience-title" className="title split"><SplitText segments={experience.title} /></h2>
          <div className="xp">
            <div className="xp-side rv">
              <p>{experience.intro}</p>
              <a href={contact.resume} target="_blank" rel="noopener noreferrer" className="btn ghost magnetic"><div className="fill" /><span>{experience.resumeLabel}</span></a>
            </div>
            <div className="timeline">
              <div className="prog" aria-hidden="true" />
              {experience.jobs.map((job) => (
                <div key={job.id} className="job rv">
                  <span className="when mono">{job.when}</span>
                  <h3>{job.role} · <a href={job.url} target="_blank" rel="noopener noreferrer">{job.company}</a></h3>
                  <p>{job.body}</p>
                  <div className="chips">{job.chips.map((chip) => <span key={chip}>{chip}</span>)}</div>
                  <GlassLink className="more" href={`/experience/${job.id}`}>{experience.detailsLabel} <ArrowRight /></GlassLink>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PROCESS */}
        <section id="process" className="wrap" style={{ paddingTop: 40 }} aria-labelledby="process-title">
          <span className="eyebrow">{process.eyebrow}</span>
          <h2 id="process-title" className="title split"><SplitText segments={process.title} /></h2>
          <div className="process">
            {process.steps.map((step, index) => (
              <div key={step.title} className="step rv"><b aria-hidden="true">{String(index + 1).padStart(2, "0")}</b><h4>{step.title}</h4><p>{step.body}</p></div>
            ))}
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="contact wrap" aria-labelledby="contact-title">
          <span className="eyebrow">{home.contact.eyebrow}</span>
          <h2 id="contact-title" className="split"><SplitText segments={home.contact.title} /></h2>
          <p className="rv">{home.contact.body}</p>
          <div className="orb-wrap rv">
            <a className="orb magnetic" href={contact.enquiryHref}>
              <svg className="ring" viewBox="0 0 280 280" aria-hidden="true">
                <defs><path id="orb-circle" d="M140,140 m-125,0 a125,125 0 1,1 250,0 a125,125 0 1,1 -250,0" /></defs>
                <text><textPath href="#orb-circle">{home.contact.ring}</textPath></text>
              </svg>
              <span>{home.contact.orb[0]}<br />{home.contact.orb[1]}</span>
            </a>
          </div>
          <div className="links rv">
            {home.contact.links.map((link) => (
              <a key={link.href} href={link.href} {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{link.label}</a>
            ))}
          </div>
        </section>
      </main>
      <footer>
        <div className="wrap"><span>{site.copyright}</span><span className="mono">{site.footerNote}</span></div>
      </footer>
    </HomeRoot>
  );
}
