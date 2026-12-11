"use client";

import { useEffect, useRef } from "react";
import { GlassLink } from "../GlassTransition";

type Item = { id: string; index: string; title: string; body: string; color: string; preview: "board" | "routing" | "bars" | "rows" };

const Arrow = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
);

/** Project rows with a cursor-following, animated "app window" preview (hover devices only). */
export default function WorkList({ items }: { items: Item[] }) {
  const list = useRef<HTMLDivElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const host = list.current, preview = card.current, pv = canvas.current;
    const pc = pv?.getContext("2d");
    if (!host || !preview || !pv || !pc || !window.matchMedia("(hover: hover)").matches) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let mx = 0, my = 0, px = 0, py = 0, t = 0, frame = 0, on = false;
    let kind: Item["preview"] = "board", color = "#c8ff3e";

    const paint = () => {
      const w = 680, h = 440;
      pc.fillStyle = "#0d0d14"; pc.fillRect(0, 0, w, h);
      pc.fillStyle = "#16161f"; pc.fillRect(0, 0, w, 46);
      ["#ff5c5c", "#ffbd3e", "#3ed16b"].forEach((c, k) => { pc.fillStyle = c; pc.beginPath(); pc.arc(24 + k * 22, 23, 6, 0, 7); pc.fill(); });
      if (kind === "board") {
        for (let c = 0; c < 3; c++) {
          pc.fillStyle = "#1b1b27"; pc.fillRect(30 + c * 210, 70, 190, 340);
          for (let k = 0; k < 3; k++) {
            const yy = 90 + k * 90 + Math.sin(t * 2 + c + k) * 6;
            pc.fillStyle = k === (Math.floor(t) + c) % 3 ? color : "#2a2a3a"; pc.fillRect(44 + c * 210, yy, 162, 74);
          }
        }
      } else if (kind === "routing") {
        for (let k = 0; k < 5; k++) {
          const y = 90 + k * 66;
          pc.strokeStyle = "#2a2a3a"; pc.lineWidth = 2; pc.beginPath(); pc.moveTo(120, 240); pc.bezierCurveTo(300, 240, 300, y, 520, y); pc.stroke();
          const p = (t * 0.6 + k * 0.2) % 1;
          const bx = 120 + (520 - 120) * p, by = 240 + (y - 240) * (p * p * (3 - 2 * p));
          pc.fillStyle = color; pc.beginPath(); pc.arc(bx, by, 7, 0, 7); pc.fill();
          pc.fillStyle = "#1b1b27"; pc.fillRect(520, y - 20, 120, 40);
        }
        pc.fillStyle = color; pc.beginPath(); pc.arc(100, 240, 34, 0, 7); pc.fill();
      } else if (kind === "bars") {
        for (let k = 0; k < 8; k++) {
          const hgt = 60 + Math.abs(Math.sin(t * 1.5 + k * 0.7)) * 240;
          pc.fillStyle = k % 2 ? color : "#2a2a3a"; pc.fillRect(60 + k * 72, 410 - hgt, 48, hgt);
        }
      } else {
        for (let r = 0; r < 4; r++) {
          pc.fillStyle = r === Math.floor(t * 1.5) % 4 ? `${color}40` : "#1b1b27"; pc.fillRect(40, 80 + r * 84, 600, 66);
          pc.fillStyle = color; pc.fillRect(60, 100 + r * 84, 120 * (0.5 + 0.5 * Math.sin(t + r)), 10);
          pc.fillStyle = "#2a2a3a"; pc.fillRect(60, 120 + r * 84, 260, 8);
        }
      }
    };

    const loop = () => {
      px += (mx - px) * 0.12; py += (my - py) * 0.12;
      preview.style.left = `${px}px`; preview.style.top = `${py}px`;
      if (on) { if (!reduce) t += 0.016; paint(); }
      if (on || Math.abs(mx - px) > 0.5 || Math.abs(my - py) > 0.5) frame = requestAnimationFrame(loop);
      else frame = 0;
    };
    const kick = () => { if (!frame) frame = requestAnimationFrame(loop); };
    const onMove = (event: PointerEvent) => { mx = event.clientX; my = event.clientY; kick(); };
    const rows = [...host.querySelectorAll<HTMLElement>(".proj")];
    const enters = rows.map((row, i) => () => {
      kind = items[i].preview; color = items[i].color; on = true;
      preview.classList.add("show"); kick();
    });
    const leave = () => { on = false; preview.classList.remove("show"); };

    window.addEventListener("pointermove", onMove, { passive: true });
    rows.forEach((row, i) => { row.addEventListener("mouseenter", enters[i]); row.addEventListener("mouseleave", leave); });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      rows.forEach((row, i) => { row.removeEventListener("mouseenter", enters[i]); row.removeEventListener("mouseleave", leave); });
    };
  }, [items]);

  return (
    <>
      <div className="projects" ref={list}>
        {items.map((item) => (
          <GlassLink key={item.id} className="proj" href={`/projects/${item.id}`}>
            <span className="i mono">{item.index}</span>
            <h3>{item.title}</h3>
            <p>{item.body}</p>
            <span className="arrow"><Arrow /></span>
          </GlassLink>
        ))}
      </div>
      <div className="preview" ref={card} aria-hidden="true" data-glass-skip="">
        <canvas ref={canvas} width={680} height={440} />
      </div>
    </>
  );
}
