"use client";

import { useEffect, useRef, useState } from "react";

type Ball = { label: string; color: string; x: number; y: number; vx: number; vy: number; r: number; m: number; rot: number; squash: number };
type Copy = { title: string; tip: string; zeroG: string; shake: string; add: string; skills: [label: string, color: string][] };
type Api = { toggleGravity: () => boolean; shake: () => void; add: () => void };

/**
 * Skill "balls" with gravity, collisions, drag-and-throw and click-to-blast.
 * Small custom solver (circles only), sub-stepped 3× per frame.
 */
export default function Playground({ copy }: { copy: Copy }) {
  const box = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const api = useRef<Api | null>(null);
  const [zeroG, setZeroG] = useState(false);

  useEffect(() => {
    const host = box.current, C = canvas.current;
    const ctx = C?.getContext("2d");
    if (!host || !C || !ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const family = getComputedStyle(C).fontFamily || "sans-serif";
    let W = 0, H = 0, frame = 0, spawnTimer = 0, started = false, gravity = true;
    let balls: Ball[] = [];
    let rings: { x: number; y: number; r: number; a: number }[] = [];
    let drag: { b: Ball; ox: number; oy: number } | null = null;
    let last = { x: 0, y: 0, t: 0 };
    let pointer = { x: -999, y: -999 };

    const size = () => {
      const r = host.getBoundingClientRect();
      W = r.width; H = r.height;
      C.width = W * dpr; C.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      for (const b of balls) { b.x = Math.min(Math.max(b.x, b.r), W - b.r); if (b.y > H - b.r) b.y = H - b.r; }
      if (reduce) draw();
    };
    const font = () => `600 ${W < 500 ? 13 : 15}px ${family}`;
    const make = (label: string, color: string, x?: number, y?: number): Ball => {
      ctx.font = `600 15px ${family}`;
      const r = Math.max(30, ctx.measureText(label).width / 2 + 16) * (W < 500 ? 0.85 : 1);
      return { label, color, x: x ?? r + Math.random() * (W - 2 * r), y: y ?? -Math.random() * H - r, vx: (Math.random() - 0.5) * 4, vy: 0, r, m: r * r, rot: 0, squash: 0 };
    };

    function step() {
      const G = gravity ? 0.5 : 0, sub = 3;
      for (let s = 0; s < sub; s++) {
        for (const b of balls) {
          if (drag?.b === b) continue;
          b.vy += G / sub;
          if (!gravity) { b.vx *= 0.998; b.vy *= 0.998; }
          const dx = b.x - pointer.x, dy = b.y - pointer.y, d = Math.hypot(dx, dy);
          if (d < b.r + 40 && d > 0 && !drag) { b.vx += (dx / d) * 0.35 / sub; b.vy += (dy / d) * 0.35 / sub; }
          b.x += b.vx / sub; b.y += b.vy / sub;
          const e = 0.55;
          if (b.x < b.r) { b.x = b.r; b.vx = -b.vx * e; }
          if (b.x > W - b.r) { b.x = W - b.r; b.vx = -b.vx * e; }
          if (b.y > H - b.r) { if (b.vy > 3) b.squash = Math.min(0.25, b.vy / 40); b.y = H - b.r; b.vy = -b.vy * e; b.vx *= 0.97; }
          if (!gravity && b.y < b.r) { b.y = b.r; b.vy = -b.vy * e; }
        }
        for (let i = 0; i < balls.length; i++) for (let j = i + 1; j < balls.length; j++) {
          const a = balls[i], b = balls[j];
          const dx = b.x - a.x, dy = b.y - a.y, dist = Math.hypot(dx, dy), min = a.r + b.r;
          if (dist < min && dist > 0) {
            const nx = dx / dist, ny = dy / dist, overlap = min - dist;
            const ia = drag?.b === a ? 0 : 1 / a.m, ib = drag?.b === b ? 0 : 1 / b.m, it = ia + ib || 1;
            a.x -= (nx * overlap * ia) / it; a.y -= (ny * overlap * ia) / it;
            b.x += (nx * overlap * ib) / it; b.y += (ny * overlap * ib) / it;
            const rv = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny;
            if (rv < 0) {
              const impulse = (-(1 + 0.4) * rv) / it;
              a.vx -= impulse * nx * ia; a.vy -= impulse * ny * ia; b.vx += impulse * nx * ib; b.vy += impulse * ny * ib;
              if (-rv > 4) { a.squash = Math.max(a.squash, 0.12); b.squash = Math.max(b.squash, 0.12); }
            }
          }
        }
      }
      for (const b of balls) { b.rot += (b.vx / b.r) * 0.6; b.squash *= 0.85; }
    }

    function draw() {
      ctx!.clearRect(0, 0, W, H);
      for (const ring of rings) {
        ring.r += 9; ring.a *= 0.92;
        ctx!.strokeStyle = `rgba(200,255,62,${ring.a})`; ctx!.lineWidth = 2;
        ctx!.beginPath(); ctx!.arc(ring.x, ring.y, ring.r, 0, 7); ctx!.stroke();
      }
      rings = rings.filter((ring) => ring.a > 0.03);
      for (const b of balls) {
        ctx!.save(); ctx!.translate(b.x, b.y);
        ctx!.scale(1 + b.squash, 1 - b.squash);
        const hot = Math.hypot(b.x - pointer.x, b.y - pointer.y) < b.r || drag?.b === b;
        const g = ctx!.createRadialGradient(-b.r * 0.35, -b.r * 0.4, b.r * 0.1, 0, 0, b.r);
        g.addColorStop(0, `${b.color}55`); g.addColorStop(1, `${b.color}12`);
        ctx!.fillStyle = g; ctx!.beginPath(); ctx!.arc(0, 0, b.r, 0, 7); ctx!.fill();
        ctx!.lineWidth = hot ? 2.5 : 1.3; ctx!.strokeStyle = hot ? b.color : `${b.color}99`; ctx!.stroke();
        if (hot) { ctx!.shadowColor = b.color; ctx!.shadowBlur = 24; ctx!.stroke(); ctx!.shadowBlur = 0; }
        const turn = b.rot % (Math.PI * 2);
        ctx!.rotate(Math.max(-0.5, Math.min(0.5, turn > Math.PI ? turn - Math.PI * 2 : turn)) * 0.3);
        ctx!.fillStyle = "#fff"; ctx!.font = font(); ctx!.textAlign = "center"; ctx!.textBaseline = "middle";
        ctx!.fillText(b.label, 0, 1);
        ctx!.restore();
      }
    }

    const loop = () => { step(); draw(); frame = requestAnimationFrame(loop); };
    const redraw = () => { if (reduce) draw(); };

    const spawn = () => {
      balls = copy.skills.map(([label, color]) => make(label, color));
      if (reduce) {
        // no falling: settle the pile off-screen, then show it at rest
        balls.forEach((b) => { b.y = Math.random() * (H - 2 * b.r) + b.r; });
        for (let i = 0; i < 400; i++) step();
        balls.forEach((b) => { b.vx = 0; b.vy = 0; b.squash = 0; b.rot = 0; });
        draw();
      }
    };

    const pos = (event: PointerEvent) => { const r = C.getBoundingClientRect(); return { x: event.clientX - r.left, y: event.clientY - r.top }; };
    const down = (event: PointerEvent) => {
      const p = pos(event);
      const hit = [...balls].reverse().find((b) => Math.hypot(b.x - p.x, b.y - p.y) < b.r);
      if (hit) {
        drag = { b: hit, ox: p.x - hit.x, oy: p.y - hit.y };
        last = { ...p, t: performance.now() };
        balls.splice(balls.indexOf(hit), 1); balls.push(hit);
        C.setPointerCapture(event.pointerId);
      } else if (!reduce) {
        for (const b of balls) {
          const dx = b.x - p.x, dy = b.y - p.y, d = Math.hypot(dx, dy) || 1;
          const f = Math.max(0, 1 - d / 260) * 28;
          b.vx += (dx / d) * f; b.vy += (dy / d) * f;
        }
        rings.push({ x: p.x, y: p.y, r: 0, a: 1 });
      }
      event.preventDefault();
    };
    const move = (event: PointerEvent) => {
      const p = pos(event);
      pointer = event.pointerType === "mouse" || drag ? p : { x: -999, y: -999 };
      if (!drag) return;
      const now = performance.now(), dt = Math.max(1, now - last.t);
      drag.b.vx = ((p.x - last.x) / dt) * 16; drag.b.vy = ((p.y - last.y) / dt) * 16;
      drag.b.x = p.x - drag.ox; drag.b.y = p.y - drag.oy;
      last = { ...p, t: now };
      redraw();
    };
    const up = () => { drag = null; if (reduce) { balls.forEach((b) => { b.vx = 0; b.vy = 0; }); redraw(); } };
    const leave = () => { if (!drag) pointer = { x: -999, y: -999 }; redraw(); };

    api.current = {
      toggleGravity: () => {
        gravity = !gravity;
        if (!gravity) balls.forEach((b) => { b.vx += (Math.random() - 0.5) * 6; b.vy -= Math.random() * 6; });
        return !gravity;
      },
      shake: () => balls.forEach((b) => { b.vx += (Math.random() - 0.5) * 30; b.vy -= 10 + Math.random() * 18; }),
      add: () => {
        const [label, color] = copy.skills[Math.floor(Math.random() * copy.skills.length)];
        balls.push(make(label, color, W / 2 + (Math.random() - 0.5) * 80, -40));
        if (balls.length > 40) balls.shift();
      },
    };

    size();
    const resize = new ResizeObserver(size);
    resize.observe(host);
    const seen = new IntersectionObserver((entries) => {
      if (!entries[0].isIntersecting || started) return;
      started = true;
      if (reduce) spawn(); else spawnTimer = window.setTimeout(spawn, 900);
    });
    seen.observe(host);
    C.addEventListener("pointerdown", down);
    C.addEventListener("pointermove", move);
    C.addEventListener("pointerup", up);
    C.addEventListener("pointercancel", up);
    C.addEventListener("pointerleave", leave);
    if (!reduce) frame = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(spawnTimer);
      resize.disconnect(); seen.disconnect();
      C.removeEventListener("pointerdown", down);
      C.removeEventListener("pointermove", move);
      C.removeEventListener("pointerup", up);
      C.removeEventListener("pointercancel", up);
      C.removeEventListener("pointerleave", leave);
      api.current = null;
    };
  }, [copy]);

  return (
    <div className="play" ref={box}>
      <canvas ref={canvas} aria-hidden="true" />
      <ul className="sr-only" aria-label="Skills">{copy.skills.map(([label]) => <li key={label}>{label}</li>)}</ul>
      <div className="hud">
        <span className="mono">{copy.title}</span>
        <div className="tools">
          <button type="button" className={zeroG ? "on" : undefined} aria-pressed={zeroG} title="Toggle gravity" onClick={() => setZeroG(api.current?.toggleGravity() ?? false)}>{copy.zeroG}</button>
          <button type="button" title="Shake" onClick={() => api.current?.shake()}>{copy.shake}</button>
          <button type="button" title="Add a ball" onClick={() => api.current?.add()}>{copy.add}</button>
        </div>
      </div>
      <div className="tip mono" aria-hidden="true">{copy.tip}</div>
    </div>
  );
}
