"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import Matter from "matter-js";
import { Boxes, Braces, Cloud, PenTool, Search, Sparkles, Webhook } from "lucide-react";
import { siCss, siDocker, siGraphql, siMongodb, siNestjs, siNextdotjs, siNodedotjs, siRazorpay, siReact, siTypescript, siVercel } from "simple-icons";
import type { PlaygroundSkill, SkillShape } from "@/app/portfolio-data";

type Copy = { title: string; tip: string; zeroG: string; shake: string; add: string; skills: PlaygroundSkill[] };
type Api = { toggleGravity: () => boolean; shake: () => void; add: () => void };

const brand = (icon: { path: string }) => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"><path d={icon.path} /></svg>
);
const concept = (Icon: typeof Cloud) => <Icon size={22} strokeWidth={2} aria-hidden="true" />;

/** Icon keys used in content data → brand logos (simple-icons) or concept icons (lucide). */
const icons: Record<string, ReactNode> = {
  react: brand(siReact), nextjs: brand(siNextdotjs), nodejs: brand(siNodedotjs), nestjs: brand(siNestjs),
  mongodb: brand(siMongodb), typescript: brand(siTypescript), graphql: brand(siGraphql), docker: brand(siDocker),
  razorpay: brand(siRazorpay), css: brand(siCss), vercel: brand(siVercel),
  cloud: concept(Cloud), pen: concept(PenTool), sparkles: concept(Sparkles), braces: concept(Braces),
  webhook: concept(Webhook), search: concept(Search), boxes: concept(Boxes),
};

const SIDES: Partial<Record<SkillShape, number>> = { hexagon: 6, octagon: 8, pentagon: 5 };

/** One geometry for both the physics body and its drawn outline, so they always match. */
function geometry(label: string, shape: SkillShape) {
  const size = Math.max(70, label.length * 8.2 + 40);
  if (shape === "pill") return { w: size * 1.2 + 14, h: 48, chamfer: 24 };
  if (shape === "square") { const side = size * 0.84; return { w: side, h: side, chamfer: 16 }; }
  if (shape === "circle") return { w: size, h: size, radius: size / 2 };
  const sides = SIDES[shape]!;
  const r = size * (sides === 5 ? 0.6 : 0.56);
  // Matter's regular polygon: vertex i at angle (i + 0.5) * 2π/sides around the centre
  const points = Array.from({ length: sides }, (_, i) => {
    const a = (i + 0.5) * ((Math.PI * 2) / sides);
    return [r + r * Math.cos(a), r + r * Math.sin(a)] as const;
  });
  return { w: r * 2, h: r * 2, sides, r, points };
}

function Outline({ shape, label }: { shape: SkillShape; label: string }) {
  const g = geometry(label, shape);
  const common = { className: "chip-shape", vectorEffect: "non-scaling-stroke" } as const;
  return (
    <svg className="chip-svg" width={g.w} height={g.h} viewBox={`0 0 ${g.w} ${g.h}`} aria-hidden="true">
      {"radius" in g ? <circle cx={g.w / 2} cy={g.h / 2} r={g.radius! - 1} {...common} />
        : "points" in g ? <polygon points={g.points!.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" ")} strokeLinejoin="round" {...common} />
          : <rect x="1" y="1" width={g.w - 2} height={g.h - 2} rx={g.chamfer} {...common} />}
    </svg>
  );
}

/**
 * Skill shapes (circles, squares, pills, hexagons, octagons, pentagons) with gravity, collisions,
 * drag-and-throw and click-to-blast. Physics: Matter.js. Rendering: DOM, one transform per body.
 */
export default function Playground({ copy }: { copy: Copy }) {
  const box = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const templates = useRef<HTMLDivElement>(null);
  const api = useRef<Api | null>(null);
  const [zeroG, setZeroG] = useState(false);

  useEffect(() => {
    const host = box.current, layer = stage.current, source = templates.current;
    if (!host || !layer || !source) return;
    const { Engine, Bodies, Body, Composite, Constraint, Query } = Matter;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const engine = Engine.create({ gravity: { x: 0, y: 1, scale: 0.0011 } });
    const world = engine.world;
    let W = 0, H = 0, scale = 1, frame = 0, spawnTimer = 0, started = false, gravity = true;
    let walls: Matter.Body[] = [];
    let ceiling: Matter.Body | null = null;
    const items: { body: Matter.Body; el: HTMLElement; w: number; h: number; bw: number; bh: number }[] = [];
    let drag: Matter.Constraint | null = null;
    let hot: HTMLElement | null = null;
    let pointer = { x: -999, y: -999 };

    const wall = (x: number, y: number, w: number, h: number) => Bodies.rectangle(x, y, w, h, { isStatic: true, friction: 0.2 });
    const buildWalls = () => {
      Composite.remove(world, walls);
      const t = 200;
      walls = [wall(W / 2, H + t / 2, W + t * 2, t), wall(-t / 2, H / 2 - H, t, H * 4), wall(W + t / 2, H / 2 - H, t, H * 4)];
      Composite.add(world, walls);
      if (ceiling) { Composite.remove(world, ceiling); ceiling = wall(W / 2, -t / 2, W + t * 2, t); Composite.add(world, ceiling); }
    };
    const size = () => {
      const r = host.getBoundingClientRect();
      W = r.width; H = r.height;
      scale = W < 500 ? 0.78 : 1;
      buildWalls();
      for (const { body } of items) {
        Body.setPosition(body, { x: Math.min(Math.max(body.position.x, 20), W - 20), y: Math.min(body.position.y, H - 20) });
      }
      if (reduce) draw();
    };

    const make = (index: number, x?: number, y?: number) => {
      const skill = copy.skills[index];
      const g = geometry(skill.label, skill.shape);
      const w = g.w * scale, h = g.h * scale;
      const px = x ?? w / 2 + Math.random() * Math.max(1, W - w), py = y ?? -Math.random() * H - h;
      const options = { restitution: 0.45, friction: 0.08, frictionAir: 0.012, density: 0.0012, angle: (Math.random() - 0.5) * 0.6 };
      const body = "radius" in g ? Bodies.circle(px, py, g.radius! * scale, options)
        : "sides" in g ? Bodies.polygon(px, py, g.sides!, g.r! * scale, options)
          : Bodies.rectangle(px, py, w, h, { ...options, chamfer: { radius: g.chamfer! * scale } });
      Body.setVelocity(body, { x: (Math.random() - 0.5) * 4, y: 0 });
      const el = source.children[index].cloneNode(true) as HTMLElement;
      el.style.width = `${g.w}px`; el.style.height = `${g.h}px`;
      layer.append(el);
      items.push({ body, el, w, h, bw: g.w, bh: g.h });
      Composite.add(world, body);
      if (items.length > 40) { const old = items.shift()!; Composite.remove(world, old.body); old.el.remove(); }
    };

    function draw() {
      for (const { body, el, bw, bh } of items) {
        // centre the unscaled chip on the body; rotate + scale about that centre.
        // Matter centres polygons on their centroid; ours are regular, so centroid = centre.
        el.style.transform = `translate(${body.position.x - bw / 2}px,${body.position.y - bh / 2}px) rotate(${body.angle}rad) scale(${scale})`;
        el.style.setProperty("--a", `${-body.angle}rad`); // labels stay upright while the shape spins
        el.style.setProperty("--flip", Math.cos(body.angle) < 0 ? "180deg" : "0deg"); // pills: never upside down
      }
    }

    const nudge = () => {
      if (drag) return;
      for (const { body, w } of items) {
        const dx = body.position.x - pointer.x, dy = body.position.y - pointer.y, d = Math.hypot(dx, dy);
        if (d > 0 && d < w / 2 + 40) Body.setVelocity(body, { x: body.velocity.x + (dx / d) * 0.25, y: body.velocity.y + (dy / d) * 0.25 });
      }
    };
    const rescue = () => {
      for (const { body } of items) {
        const { x, y } = body.position;
        if (x < -100 || x > W + 100 || y > H + 200 || y < -H * 3) {
          Body.setPosition(body, { x: W / 2, y: -60 });
          Body.setVelocity(body, { x: 0, y: 0 });
        }
      }
    };
    const loop = () => {
      nudge();
      Engine.update(engine, 1000 / 60);
      rescue();
      draw();
      frame = requestAnimationFrame(loop);
    };

    const spawn = () => {
      copy.skills.forEach((_, index) => make(index));
      if (reduce) {
        // no falling: settle the pile instantly, then show it at rest
        for (let i = 0; i < 600; i++) Engine.update(engine, 1000 / 60);
        draw();
      }
    };

    const pos = (event: PointerEvent) => { const r = host.getBoundingClientRect(); return { x: event.clientX - r.left, y: event.clientY - r.top }; };
    const setHot = (el: HTMLElement | null) => { if (hot === el) return; hot?.classList.remove("hot"); hot = el; hot?.classList.add("hot"); };
    const hit = (p: { x: number; y: number }) => {
      const found = Query.point(items.map((item) => item.body), p).at(-1);
      return found ? items.find((item) => item.body === found) : undefined;
    };
    const down = (event: PointerEvent) => {
      if ((event.target as Element).closest("button")) return;
      const p = pos(event);
      const item = hit(p);
      if (item) {
        drag = Constraint.create({ pointA: p, bodyB: item.body, pointB: { x: p.x - item.body.position.x, y: p.y - item.body.position.y }, stiffness: 0.2, damping: 0.1, length: 0 });
        // keep the grab point attached as the body spins
        drag.pointB = Matter.Vector.rotate(drag.pointB, -item.body.angle);
        Composite.add(world, drag);
        setHot(item.el);
        host.setPointerCapture(event.pointerId);
      } else if (!reduce) {
        for (const { body } of items) {
          const dx = body.position.x - p.x, dy = body.position.y - p.y, d = Math.hypot(dx, dy) || 1;
          const f = Math.max(0, 1 - d / 260) * 22;
          Body.setVelocity(body, { x: body.velocity.x + (dx / d) * f, y: body.velocity.y + (dy / d) * f });
        }
        const ring = document.createElement("span");
        ring.className = "blast";
        ring.style.left = `${p.x}px`; ring.style.top = `${p.y}px`;
        layer.append(ring);
        window.setTimeout(() => ring.remove(), 700);
      }
      event.preventDefault();
    };
    const move = (event: PointerEvent) => {
      const p = pos(event);
      pointer = event.pointerType === "mouse" ? p : { x: -999, y: -999 };
      if (drag) { drag.pointA = p; if (reduce) { Engine.update(engine, 1000 / 60); draw(); } return; }
      if (event.pointerType === "mouse") setHot(hit(p)?.el ?? null);
    };
    const up = () => {
      if (drag) { Composite.remove(world, drag); drag = null; }
      if (reduce) items.forEach(({ body }) => Body.setVelocity(body, { x: 0, y: 0 }));
    };
    const leave = () => { pointer = { x: -999, y: -999 }; if (!drag) setHot(null); };

    api.current = {
      toggleGravity: () => {
        gravity = !gravity;
        engine.gravity.y = gravity ? 1 : 0;
        if (!gravity) {
          ceiling = wall(W / 2, -100, W + 400, 200);
          Composite.add(world, ceiling);
          items.forEach(({ body }) => Body.setVelocity(body, { x: body.velocity.x + (Math.random() - 0.5) * 6, y: body.velocity.y - Math.random() * 6 }));
        } else if (ceiling) { Composite.remove(world, ceiling); ceiling = null; }
        return !gravity;
      },
      shake: () => items.forEach(({ body }) => {
        Body.setVelocity(body, { x: body.velocity.x + (Math.random() - 0.5) * 24, y: body.velocity.y - 8 - Math.random() * 14 });
        Body.setAngularVelocity(body, (Math.random() - 0.5) * 0.3);
      }),
      add: () => make(Math.floor(Math.random() * copy.skills.length), W / 2 + (Math.random() - 0.5) * 80, -50),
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
    host.addEventListener("pointerdown", down);
    host.addEventListener("pointermove", move);
    host.addEventListener("pointerup", up);
    host.addEventListener("pointercancel", up);
    host.addEventListener("pointerleave", leave);
    if (!reduce) frame = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(spawnTimer);
      resize.disconnect(); seen.disconnect();
      host.removeEventListener("pointerdown", down);
      host.removeEventListener("pointermove", move);
      host.removeEventListener("pointerup", up);
      host.removeEventListener("pointercancel", up);
      host.removeEventListener("pointerleave", leave);
      items.forEach(({ el }) => el.remove());
      Composite.clear(world, false);
      Engine.clear(engine);
      api.current = null;
    };
  }, [copy]);

  return (
    <div className="play" ref={box}>
      <div className="stage" ref={stage} aria-hidden="true" />
      {/* one rendered chip per skill; the physics layer clones these */}
      <div hidden ref={templates}>
        {copy.skills.map((skill) => (
          <div key={skill.label} className={`chip chip-${skill.shape}`} style={{ "--c": skill.color } as CSSProperties}>
            <Outline shape={skill.shape} label={skill.label} />
            <span className="chip-body">{icons[skill.icon]}<span>{skill.label}</span></span>
          </div>
        ))}
      </div>
      <ul className="sr-only" aria-label="Skills">{copy.skills.map((skill) => <li key={skill.label}>{skill.label}</li>)}</ul>
      <div className="hud">
        <span className="mono">{copy.title}</span>
        <div className="tools">
          <button type="button" className={zeroG ? "on" : undefined} aria-pressed={zeroG} title="Toggle gravity" onClick={() => setZeroG(api.current?.toggleGravity() ?? false)}>{copy.zeroG}</button>
          <button type="button" title="Shake" onClick={() => api.current?.shake()}>{copy.shake}</button>
          <button type="button" title="Add a skill" onClick={() => api.current?.add()}>{copy.add}</button>
        </div>
      </div>
      <div className="tip mono" aria-hidden="true">{copy.tip}</div>
    </div>
  );
}
