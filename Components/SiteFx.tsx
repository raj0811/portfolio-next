"use client";

import { useEffect, useRef } from "react";

/**
 * Site-wide ambience: a cursor-reactive dot field behind the page, film grain, and a lagging
 * ring cursor (hover devices only). Everything is torn down on unmount.
 */
export default function SiteFx() {
  const field = useRef<HTMLCanvasElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = field.current, cur = ring.current, pin = dot.current;
    if (!canvas || !cur || !pin) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const hover = window.matchMedia("(hover: hover)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let mx = window.innerWidth / 2, my = window.innerHeight / 2, cx = mx, cy = my;
    let fw = 0, fh = 0, frame = 0;
    let dots: { ox: number; oy: number; x: number; y: number; vx: number; vy: number }[] = [];
    let pointerSeen = false;

    const init = () => {
      fw = canvas.width = window.innerWidth * dpr;
      fh = canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      dots = [];
      const gap = 34 * dpr;
      for (let y = gap / 2; y < fh; y += gap) for (let x = gap / 2; x < fw; x += gap) dots.push({ ox: x, oy: y, x, y, vx: 0, vy: 0 });
    };

    const draw = () => {
      ctx.clearRect(0, 0, fw, fh);
      const radius = 140 * dpr, px = mx * dpr, py = my * dpr;
      for (const d of dots) {
        const dx = d.x - px, dy = d.y - py, dist = Math.hypot(dx, dy);
        if (pointerSeen && !reduce && dist < radius && dist > 0) {
          const force = (1 - dist / radius) * 2.2;
          d.vx += (dx / dist) * force; d.vy += (dy / dist) * force;
        }
        d.vx += (d.ox - d.x) * 0.06; d.vy += (d.oy - d.y) * 0.06;
        d.vx *= 0.82; d.vy *= 0.82; d.x += d.vx; d.y += d.vy;
        const off = Math.min(1, Math.hypot(d.x - d.ox, d.y - d.oy) / 18);
        ctx.fillStyle = off > 0.05 ? `rgba(200,255,62,${0.15 + off * 0.6})` : "rgba(255,255,255,.07)";
        ctx.beginPath(); ctx.arc(d.x, d.y, (1 + off * 1.6) * dpr, 0, 7); ctx.fill();
      }
    };

    const loop = () => {
      draw();
      if (hover) {
        cx += (mx - cx) * 0.18; cy += (my - cy) * 0.18;
        cur.style.transform = `translate(${cx - cur.offsetWidth / 2}px,${cy - cur.offsetHeight / 2}px)`;
      }
      frame = requestAnimationFrame(loop);
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      mx = event.clientX; my = event.clientY; pointerSeen = true;
      pin.style.transform = `translate(${mx - 3}px,${my - 3}px)`;
    };
    const onOver = (event: MouseEvent) => {
      const target = event.target instanceof Element ? event.target : null;
      cur.classList.toggle("big", !!target?.closest("a,button,input,.card"));
    };
    const onLeave = () => { pointerSeen = false; };

    init();
    if (reduce) draw();
    else frame = requestAnimationFrame(loop);
    window.addEventListener("resize", init);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("mouseover", onOver);
    document.documentElement.addEventListener("mouseleave", onLeave);
    const onResizeReduced = () => draw();
    if (reduce) window.addEventListener("resize", onResizeReduced);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", init);
      window.removeEventListener("resize", onResizeReduced);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("mouseover", onOver);
      document.documentElement.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <>
      <canvas id="field" ref={field} aria-hidden="true" />
      <div className="noise" aria-hidden="true" />
      <div className="cursor" ref={ring} aria-hidden="true" data-glass-skip="" style={{ transform: "translate(-100px,-100px)" }} />
      <div className="cursor-dot" ref={dot} aria-hidden="true" data-glass-skip="" style={{ transform: "translate(-100px,-100px)" }} />
    </>
  );
}
