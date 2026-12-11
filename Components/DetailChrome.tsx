"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { site } from "@/app/portfolio-data";
import { GlassLink } from "./GlassTransition";
import Text from "./home/Text";

const bare = new Set(["/", "/resume"]);

/** Scroll progress bar, "get in touch" CTA and next-page footer for every detail page. */
export default function DetailChrome() {
  const pathname = usePathname();
  const bar = useRef<HTMLDivElement>(null);
  const hidden = bare.has(pathname);

  useEffect(() => {
    const progress = bar.current;
    if (hidden || !progress) return;
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); };
  }, [hidden, pathname]);

  if (hidden) return null;
  const next = site.next[pathname];
  const { cta } = site;
  return (
    <>
      <div className="rb-progress" ref={bar} aria-hidden="true" />
      <section className="rb-cta" aria-label="Get in touch">
        <div className="box">
          <div>
            <h3><Text segments={cta.title} serifTag="em" /><br />{cta.titleEnd}</h3>
            <p>{cta.body}</p>
          </div>
          <div className="btns">
            <a className="rb-btn" href={cta.primary.href}>{cta.primary.label}</a>
            <a className="rb-btn ghost" href={cta.secondary.href} target="_blank" rel="noopener noreferrer">{cta.secondary.label}</a>
          </div>
        </div>
      </section>
      <footer className="rb-foot">
        <span>{site.copyright}</span>
        {next && <GlassLink className="rb-next" href={next.href}>{next.label}</GlassLink>}
      </footer>
    </>
  );
}
