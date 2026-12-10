"use client";

import { useLayoutEffect, useRef } from "react";
import Link from "next/link";
import { ArrowDownRight } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Button } from "./ui/button";

const raised = "rotate(-62 500 70)";

export default function Pendulum({ title, summary }: { title: string; summary?: string }) {
  const scene = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const root = scene.current;
    const stage = root?.querySelector<HTMLElement>(".pendulum-stage");
    const arm = root?.querySelector("[data-arm]");
    const work = root?.querySelector("[data-work]");
    const approach = root?.querySelector("[data-approach]");
    if (!root || !stage || !arm || !work || !approach) return;

    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add("(min-width: 64rem) and (min-height: 34rem) and (prefers-reduced-motion: no-preference)", () => {
      root.dataset.motion = "active";
      const rotor = { angle: -62 };
      gsap.set([work, approach], { autoAlpha: 0, y: 14 });

      const timeline = gsap.timeline({
        defaults: { ease: "sine.inOut" },
        onUpdate: () => arm.setAttribute("transform", `rotate(${rotor.angle} 500 70)`),
        scrollTrigger: {
          trigger: root,
          start: "top 61px",
          end: () => `+=${Math.max(1600, window.innerHeight * 2.55)}`,
          pin: stage,
          scrub: true,
          invalidateOnRefresh: true,
        },
      });

      timeline
        .to(rotor, { angle: 57, duration: 2.9 }, 0)
        .to(rotor, { angle: -37, duration: 2.85 }, 2.9)
        .to(rotor, { angle: 20, duration: 1.5 }, 5.75)
        .to(rotor, { angle: -10, duration: 1.05 }, 7.25)
        .to(rotor, { angle: 4, duration: .85 }, 8.3)
        .to(rotor, { angle: 0, duration: .85 }, 9.15)
        .to(work, { autoAlpha: 1, y: 0, duration: .45 }, 1.15)
        .to(work, { autoAlpha: 0, y: -10, duration: .4 }, 3.45)
        .to(approach, { autoAlpha: 1, y: 0, duration: .45 }, 4.1)
        .to(approach, { autoAlpha: 0, y: -10, duration: .4 }, 6.5);

      return () => {
        delete root.dataset.motion;
        arm.setAttribute("transform", raised);
      };
    }, root);

    return () => media.revert();
  }, []);

  return (
    <section ref={scene} className="pendulum" aria-label="Portfolio highlights">
      <div className="pendulum-stage">
        <div className="wrap pendulum-layout">
          <svg className="pendulum-figure" viewBox="0 0 1000 438" aria-hidden="true">
            <defs>
              <radialGradient id="bob-metal" cx="32%" cy="26%" r="77%">
                <stop stopColor="#f5c9a5" />
                <stop offset=".44" stopColor="#bf8059" />
                <stop offset="1" stopColor="#623a27" />
              </radialGradient>
            </defs>
            <path className="pendulum-guide" d="M500 18v387M135 70h730M236.2 210.3a300 300 0 0 0 527.6 0" />
            <path className="pendulum-arc" d="M230.4 201.5a300 300 0 0 0 539.2 0" />
            <g data-arm transform={raised}>
              <path className="pendulum-rod" d="M500 70v300" />
              <circle cx="500" cy="370" r="47" fill="url(#bob-metal)" stroke="currentColor" />
              <circle cx="500" cy="370" r="36" fill="none" stroke="#f5c9a5" opacity=".5" />
              <circle cx="500" cy="370" r="27" fill="none" stroke="#f5c9a5" opacity=".2" />
            </g>
            <circle cx="500" cy="70" r="18" fill="var(--background)" stroke="currentColor" strokeWidth="2" />
            <circle cx="500" cy="70" r="5" fill="currentColor" />
          </svg>
          <article data-work className="pendulum-panel">
            <h2>Selected Work</h2>
            <h3 className="mb-2 text-lg">{title}</h3>
            {summary && <p>{summary}</p>}
            <Button asChild><Link href="#projects">Explore projects <ArrowDownRight size={16} aria-hidden="true" /></Link></Button>
          </article>
          <article data-approach className="pendulum-panel">
            <h2>My engineering experience and approach</h2>
            <p>Fintech / Payment Gateways, DevOps &amp; Scalability, and AI Agents I Use.</p>
            <Button asChild><Link href="#engineering-approach">Explore my approach <ArrowDownRight size={16} aria-hidden="true" /></Link></Button>
          </article>
        </div>
      </div>
    </section>
  );
}
