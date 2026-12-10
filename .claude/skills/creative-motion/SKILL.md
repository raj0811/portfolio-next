---
name: creative-motion
description: Physics-based and creative interaction motion for this Next.js 16 project — pendulums, gravity, inertia, springs, floating objects, interactive/morphing SVG, magnetic buttons, cursor followers, creative hovers, animated masks and clip-paths, split-screen storytelling (e.g. a pendulum swinging on the left while right-side content changes on scroll) and seamless section transitions, using Motion, GSAP and Matter.js. Use whenever a request involves natural/physical movement, cursor or hover interactions, SVG morphing, masks, or `pendulum` / `split-screen` sections driven by API data.
---

# creative-motion

Motion that feels physical: things have mass, momentum and rest positions.
Every interaction responds to the user's input, and nothing loops for no
reason.

**Read first:** `.claude/reference/dynamic-sections.md` and
`.claude/reference/design-standards.md`. Combine with `scroll-animation` when
motion is scroll-linked, and `threejs-webgl` when it is 3D.

## Activate when
- The request mentions physics, a pendulum, gravity, springs, inertia,
  floating, magnetic, cursor, hover, morph, mask, clip-path, split-screen,
  draggable, or "natural" or "organic" motion.
- Building `pendulum`, `split-screen` or `animated-hero` micro-interactions.

## Choose the right tool
| Need | Use | Why |
|---|---|---|
| Hover, press, layout, enter/exit, spring UI | `motion/react` (v15, installed) | declarative, spring physics, `useReducedMotion` |
| Scroll-linked or sequenced choreography | `gsap` + `useGSAP` | see `scroll-animation` (existing `Components/Pendulum.tsx` uses this) |
| SVG morph / draw | `gsap/MorphSVGPlugin`, `gsap/DrawSVGPlugin` | free in GSAP 3.13+ |
| Drag with momentum | `gsap/Draggable` + `InertiaPlugin`, or Motion `drag` | |
| Many colliding 2D bodies | `matter-js` (installed) | small, DOM-syncable |
| 3D rigid-body physics | `@react-three/rapier` (not installed; propose first) | WASM, only with R3F |
| A single pendulum, spring or float | analytic math in rAF or GSAP | don't start a physics engine for one body |

## Patterns

**Analytic damped pendulum (no engine):**
```ts
// θ(t) = θ0 · e^(−ζωt) · cos(ωt);  ω = √(g/L)
const omega = Math.sqrt(9.81 / lengthMeters);
const theta = (t: number) => amplitude * Math.exp(-damping * omega * t) * Math.cos(omega * t);
```
Drive it from `gsap.ticker` and write `transform` on an SVG group. For
scroll-scrubbed swings (as in `Components/Pendulum.tsx`), build keyframes from
the same decay curve so amplitude and timing look physically consistent. Do
not hand-pick angles.

**Split-screen pendulum story:** the left column is a sticky (or pinned on
desktop) stage. The right column holds `content.steps[]` as real articles. One
ScrollTrigger per step (`onToggle`) sets `activeIndex`, and the pendulum
target angle and the swatch or theme derive from that index. Mobile stacks
the columns, and the pendulum becomes a small static or idle header illustration.

**Springs with Motion:**
```tsx
const x = useSpring(0, { stiffness: 300, damping: 30, mass: 0.6 });
```
Use springs for anything the user "pushes": magnetic buttons, cursor
followers, drag release. Spring parameters can come from validated config
(clamp stiffness 50–1000, damping 5–100, mass 0.1–5).

**Magnetic button:**
```tsx
"use client";
import { motion, useMotionValue, useSpring, useReducedMotion } from "motion/react";

export function Magnetic({ children, strength = 0.35 }: { children: React.ReactNode; strength?: number }) {
  const reduce = useReducedMotion();
  const x = useSpring(useMotionValue(0), { stiffness: 250, damping: 18 });
  const y = useSpring(useMotionValue(0), { stiffness: 250, damping: 18 });
  if (reduce) return <>{children}</>;
  return (
    <motion.span
      style={{ x, y, display: "inline-block" }}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - r.left - r.width / 2) * strength);
        y.set((e.clientY - r.top - r.height / 2) * strength);
      }}
      onPointerLeave={() => { x.set(0); y.set(0); }}
    >{children}</motion.span>
  );
}
```
Wrap the existing `Components/ui/button.tsx`. Don't fork it.

**Cursor follower:** one global `'use client'` component with `pointer-events: none`,
driven by `gsap.quickTo(el, "x", { duration: 0.4, ease: "power3" })`.
Enable it only under `(hover: hover) and (pointer: fine)`. Never hide the native cursor.

**Floating objects:** sum of 2–3 sines with prime-ish periods (e.g. 7.3s,
11.1s) per object, with phase from a seeded index so SSR and client agree.
Pause off-screen with an IntersectionObserver.

**Matter.js to DOM sync:**
```ts
const engine = Matter.Engine.create({ gravity: { y: 1 } });
const runner = Matter.Runner.create();
// bodies mirror DOM nodes measured once (getBoundingClientRect), plus static walls
Matter.Composite.add(engine.world, [...bodies, ...walls]);
Matter.Runner.run(runner, engine);
let raf = requestAnimationFrame(function sync() {
  bodies.forEach((b, i) => {
    nodes[i].style.transform = `translate3d(${b.position.x - w[i] / 2}px, ${b.position.y - h[i] / 2}px, 0) rotate(${b.angle}rad)`;
  });
  raf = requestAnimationFrame(sync);
});
// cleanup:
return () => { cancelAnimationFrame(raf); Matter.Runner.stop(runner); Matter.Composite.clear(engine.world, false); Matter.Engine.clear(engine); };
```
Load `matter-js` via dynamic `import("matter-js")` inside the effect so it is
never in the initial bundle. Start the simulation only when in view.

**Masks and clip-paths:** animate `clip-path: inset()/circle()/polygon()`
(same point count) or SVG `<mask>` attributes. Use the
`--reveal` CSS variable pattern so GSAP or Motion only tweens one number.

**Section transitions:** curtain, mask or morph between sections using a
shared scroll timeline. For route-level transitions use the existing
`Components/GlassTransition.tsx` or React `<ViewTransition>`. Do not add a
third system.

## Dynamic API integration
- Physics constants, spring params, hover strength, pendulum length and
  damping come from validated `motion` config with clamped ranges. The
  defaults live in the component.
- Content (step copy, labels, CTA text and links) comes through props. The
  number of steps is data-driven.
- SVG shapes for morphing: prefer local, approved SVG assets keyed by name
  (`shape: "wave" | "drop"`). If raw path data is accepted, validate it against a
  strict path-command regex and a maximum length.
- When data changes, reset the simulation or timeline (`revertOnUpdate`, or re-create
  the engine keyed by `section.id`).

## Performance
- One rAF loop per system. Prefer `gsap.ticker` so everything shares a frame.
- Write `transform` and `opacity` only. Batch DOM reads before writes and
  measure once and on resize, never per frame.
- Pause everything that's off-screen or in a hidden `<Activity>` route
  (effects clean up on hide, so put loops in effects).
- Cap physics bodies (about 60 DOM bodies). Beyond that, use canvas.

## Accessibility
- `prefers-reduced-motion`: no idle loops, no physics, and springs become
  instant. Content stays reachable.
- Hover-only effects must have a focus-visible equivalent. Magnetic or
  cursor effects only for fine pointers.
- Draggable or physical objects must not hold essential content or actions,
  or must provide a keyboard path.
- Avoid large-amplitude, fast or flashing motion (WCAG 2.3.1 / 2.3.3).

## Testing checklist
- [ ] Mouse, touch (mobile emulation) and keyboard-only passes.
- [ ] Reduced-motion context shows static layout and everything is readable.
- [ ] Physics stays stable for 60s (no tunnelling or NaN), and pauses when off-screen.
- [ ] Navigating away and back gives no duplicate loops (check with Performance panel or
      a `requestAnimationFrame` counter).
- [ ] The console stays clean. No memory growth across 5 route round-trips.
- [ ] Screenshots of rest state and mid-interaction (desktop, tablet, mobile).

## Common mistakes
- A physics engine for a single pendulum.
- Linear easing on "physical" objects.
- Starting loops at module scope or forgetting `cancelAnimationFrame`.
- Using `Math.random()` during render, which causes hydration mismatches. Seed from the index or id.
- Magnetic or cursor effects on touch devices.
- Hover-only disclosure of information.
- A third animation library when Motion plus GSAP already cover the need.
