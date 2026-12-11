"use client";

import { useEffect, useRef } from "react";

/**
 * Scroll reveals and the hero-diagram spotlight for a detail page. Render it as the last child
 * of the page's <main>: its effect then runs only after that <main> has hydrated, so the classes
 * it adds never race React's hydration.
 */
export default function DetailMotion() {
  const marker = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const main = marker.current?.closest("main");
    if (!main) return;
    const cleanups: (() => void)[] = [];

    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("in");
        observer.unobserve(entry.target);
      }), { threshold: 0.08 });
      const targets = new Set<Element>([...main.children].slice(5));
      main.querySelectorAll(":scope > div > section, :scope > div > div > section").forEach((el) => targets.add(el));
      targets.delete(marker.current!);
      const hidden: Element[] = [];
      targets.forEach((el) => {
        // only hide what is still below the fold, so nothing visible blinks out
        if (el.classList.contains("in") || el.getBoundingClientRect().top < window.innerHeight) return;
        el.classList.add("rv");
        hidden.push(el);
        observer.observe(el);
      });
      cleanups.push(() => { observer.disconnect(); hidden.forEach((el) => el.classList.add("in")); });
    }

    main.querySelectorAll<HTMLElement>(".reference-detail-band .cover").forEach((cover) => {
      const onMove = (event: PointerEvent) => {
        const rect = cover.getBoundingClientRect();
        cover.style.setProperty("--mx", `${event.clientX - rect.left}px`);
        cover.style.setProperty("--my", `${event.clientY - rect.top}px`);
      };
      cover.addEventListener("pointermove", onMove);
      cleanups.push(() => cover.removeEventListener("pointermove", onMove));
    });

    return () => cleanups.forEach((cleanup) => cleanup());
  }, []);

  return <span ref={marker} hidden />;
}
