"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import HelloLoader, { helloPlayed } from "../HelloLoader";

/**
 * Homepage root: plays the "Hello" greeting, lifts the hero in as it leaves, and wires the page's DOM-level motion
 * (scroll reveals, counters, magnetic buttons, 3D tilt cards, timeline progress).
 * All listeners/observers are removed on unmount (routes can be hidden by <Activity>).
 */
export default function HomeRoot({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const [loaded, setLoaded] = useState(helloPlayed);
  const reveal = useCallback(() => setLoaded(true), []);

  // page motion
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const hover = window.matchMedia("(hover: hover)").matches;
    const cleanups: (() => void)[] = [];
    const listen = <K extends keyof HTMLElementEventMap>(target: HTMLElement, type: K, fn: (event: HTMLElementEventMap[K]) => void) => {
      target.addEventListener(type, fn);
      cleanups.push(() => target.removeEventListener(type, fn));
    };

    // counters
    const frames = new Set<number>();
    const count = (scope: Element) => scope.querySelectorAll<HTMLElement>(".ctr").forEach((counter) => {
      const to = Number(counter.dataset.to), decimals = Number(counter.dataset.dec || 0);
      if (reduce) { counter.textContent = to.toFixed(decimals); return; }
      const start = performance.now();
      const step = (now: number) => {
        const p = Math.min(1, (now - start) / 1600);
        counter.textContent = (to * (1 - Math.pow(1 - p, 4))).toFixed(decimals);
        if (p < 1) frames.add(requestAnimationFrame(step));
      };
      frames.add(requestAnimationFrame(step));
    });
    cleanups.push(() => frames.forEach(cancelAnimationFrame));

    // reveals
    const targets = [...el.querySelectorAll<HTMLElement>(".rv,.split,.step")];
    if (reduce) {
      targets.forEach((target) => { target.classList.add("in"); count(target); });
    } else {
      const pending = new Set<Element>(targets);
      const reveal = (target: Element) => {
        if (!pending.delete(target)) return;
        target.classList.add("in");
        observer.unobserve(target);
        count(target);
      };
      const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
        if (entry.isIntersecting) reveal(entry.target);
      }), { threshold: 0.2 });
      targets.forEach((target, index) => {
        if (target.classList.contains("rv")) target.style.transitionDelay = `${(index % 4) * 0.08}s`;
        observer.observe(target);
      });
      // a fast fling (or anchor jump) can carry an element past the viewport within one frame,
      // so the observer never sees it intersect: reveal anything already scrolled past
      let queued = 0;
      const sweep = () => {
        queued = 0;
        pending.forEach((target) => { if (target.getBoundingClientRect().top < window.innerHeight * 0.8) reveal(target); });
      };
      const onScroll = () => { if (!queued) queued = requestAnimationFrame(sweep); };
      window.addEventListener("scroll", onScroll, { passive: true });
      cleanups.push(() => { observer.disconnect(); cancelAnimationFrame(queued); window.removeEventListener("scroll", onScroll); });
    }

    // magnetic buttons (nav "hire" lives outside the root)
    if (hover && !reduce) {
      document.querySelectorAll<HTMLElement>(".magnetic").forEach((magnet) => {
        let settle = 0;
        listen(magnet, "mousemove", (event) => {
          const r = magnet.getBoundingClientRect();
          const x = event.clientX - r.left - r.width / 2, y = event.clientY - r.top - r.height / 2;
          magnet.style.transform = `translate(${x * 0.3}px,${y * 0.4}px)`;
        });
        listen(magnet, "mouseleave", () => {
          magnet.style.transition = "transform .6s cubic-bezier(.2,.9,.3,1.4)";
          magnet.style.transform = "";
          window.clearTimeout(settle);
          settle = window.setTimeout(() => { magnet.style.transition = ""; }, 600);
        });
        cleanups.push(() => { window.clearTimeout(settle); magnet.style.transform = ""; magnet.style.transition = ""; });
      });

      // tilt cards
      el.querySelectorAll<HTMLElement>(".tilt").forEach((card) => {
        listen(card, "mousemove", (event) => {
          const r = card.getBoundingClientRect();
          const px = (event.clientX - r.left) / r.width, py = (event.clientY - r.top) / r.height;
          card.style.setProperty("--mx", `${px * 100}%`);
          card.style.setProperty("--my", `${py * 100}%`);
          card.style.transform = `rotateY(${(px - 0.5) * 14}deg) rotateX(${(0.5 - py) * 14}deg) translateY(-6px)`;
        });
        listen(card, "mouseleave", () => { card.style.transform = ""; });
      });
    }

    // timeline progress
    const line = el.querySelector<HTMLElement>(".timeline"), fill = el.querySelector<HTMLElement>(".timeline .prog");
    if (line && fill) {
      const onScroll = () => {
        const r = line.getBoundingClientRect();
        const p = reduce ? 1 : Math.min(1, Math.max(0, (window.innerHeight * 0.7 - r.top) / r.height));
        fill.style.height = `${p * (r.height - 16)}px`;
      };
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onScroll);
      cleanups.push(() => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); });
    }

    return () => cleanups.forEach((cleanup) => cleanup());
  }, []);

  return (
    <div ref={root} className={`rb-home${loaded ? " loaded" : ""}`}>
      <HelloLoader onReveal={reveal} />
      {children}
    </div>
  );
}
