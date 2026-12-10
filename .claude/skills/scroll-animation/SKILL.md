---
name: scroll-animation
description: GSAP + ScrollTrigger + Lenis scroll-driven animation for this Next.js 16 project — pinned sections, scrubbed timelines, horizontal scroll, parallax, SVG motion paths, text reveals, scroll-synced video/image sequences, scroll storytelling (e.g. a fish diving deeper as you scroll while light and copy change) and route/page transitions. Use whenever a request involves scroll-linked motion, pinning, smooth scrolling, scrollytelling or GSAP timelines, including data-driven sections whose content comes from an API.
---

# scroll-animation

Scroll is the timeline. Build scroll-driven scenes that are data-driven,
leak-free, reduced-motion safe and correct under Next.js 16 Cache Components.

**Read first:** `.claude/reference/dynamic-sections.md` (content/animation
separation, registry, validation, lifecycle) and
`.claude/reference/design-standards.md`. For 3D, also load `threejs-webgl`;
for springs, physics or cursor interactions, load `creative-motion`.

## Activate when
- The request mentions scroll, pinning, scrub, parallax, horizontal scroll,
  scrollytelling, text reveal on scroll, scroll-synced video/frames, GSAP,
  ScrollTrigger, Lenis, smooth scroll, or page transitions.
- Building any `scroll-story`, `ocean-dive`, `pendulum`, `horizontal-gallery`,
  `parallax-section`, `video-scroll`, `animated-text` or `cinematic-transition`
  section type.

## Stack in this repo
| Need | Use | Notes |
|---|---|---|
| Timelines, scroll-linking, pinning | `gsap` 3.15 + `gsap/ScrollTrigger` | already used in `Components/Pendulum.tsx` |
| React lifecycle + cleanup | `@gsap/react` → `useGSAP` | auto-reverts the gsap.context |
| Smooth scroll | `lenis` (`lenis/react`) | opt-in, see below |
| Text splitting | `gsap/SplitText` (free in 3.13+) | always `revert()` on cleanup |
| SVG paths | `gsap/MotionPathPlugin`, `gsap/DrawSVGPlugin` | free in 3.13+ |
| Simple non-scroll UI motion | `motion/react` | don't use GSAP for a hover fade |

Register plugins once, client-side: `gsap.registerPlugin(ScrollTrigger, useGSAP)`.

## Core pattern (copy this shape)

```tsx
"use client";
import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import type { MotionConfig } from "@/lib/sections/types";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type Props = {
  steps: { heading: string; body: string }[];   // content — from props, never hardcoded
  motion?: MotionConfig;                         // validated config
};

export default function ScrollStory({ steps, motion }: Props) {
  const root = useRef<HTMLElement>(null);

  useGSAP(() => {
    if (!steps.length) return;                   // empty data → static render
    const mm = gsap.matchMedia();
    mm.add(
      {
        desktop: "(min-width: 64rem) and (prefers-reduced-motion: no-preference)",
        mobile: "(max-width: 63.98rem) and (prefers-reduced-motion: no-preference)",
      },
      ({ conditions }) => {
        const pin = conditions?.desktop && motion?.pin !== false;
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: () => `+=${window.innerHeight * steps.length * (motion?.speed ?? 1)}`,
            scrub: motion?.scrub ?? true,
            pin,
            invalidateOnRefresh: true,
          },
        });
        gsap.utils.toArray<HTMLElement>("[data-step]").forEach((el, i) => {
          tl.from(el, { autoAlpha: 0, yPercent: 20 }, i).to(el, { autoAlpha: 0 }, i + 0.8);
        });
      },
    );
    // reduced motion: no condition matches → content stays static & readable
  }, { scope: root, dependencies: [steps, motion], revertOnUpdate: true });

  return (
    <section ref={root} className="relative min-h-svh">
      {steps.map((s, i) => (
        <article key={i} data-step className="…">
          <h2>{s.heading}</h2><p>{s.body}</p>
        </article>
      ))}
    </section>
  );
}
```

Why: `useGSAP` + `scope` limits selectors to this instance; `matchMedia`
gives desktop/mobile/reduced-motion branches that revert themselves;
`revertOnUpdate` rebuilds when API content changes; function-based `end`
with `invalidateOnRefresh` survives resizes.

## Reusable patterns

**Progressive scene (ocean-dive):** one scrubbed master timeline drives CSS
custom properties instead of many tweens:
```ts
tl.to(root.current, { "--depth": 1, ease: "none" });   // 0 → 1 over the pin
// CSS: background: color-mix(in oklch, var(--surface) calc((1 - var(--depth))*100%), var(--abyss));
//      .fish { transform: translate3d(0, calc(var(--depth) * 60vh), 0) rotate(calc(var(--depth) * 12deg)); }
```
Stage labels and copy come from `content.stages[]`; position them with
`tl.addLabel(stage.id, i / (n - 1))`.

**Horizontal gallery:** pin the wrapper, tween the track
`x: () => -(track.scrollWidth - window.innerWidth)`; use
`containerAnimation: tween` for triggers inside the track. Mobile: native
`overflow-x: auto` + `scroll-snap`, no pin.

**Parallax:** `yPercent` on layers with `scrub: true`, depth factor from config
(clamped). Never parallax body text.

**Text reveal:** `SplitText.create(el, { type: "lines", mask: "lines", autoSplit: true, onSplit: (s) => gsap.from(s.lines, {...}) })`.
Return the tween from `onSplit` so re-splits on resize are cleaned up. Keep
`aria-label` on the original element (SplitText sets it by default).

**SVG motion path:** `motionPath: { path: "#route", align: "#route", autoRotate: true, alignOrigin: [0.5, 0.5] }`
scrubbed to scroll. The path `d` may come from the backend only as a validated
string matching `/^[MmLlHhVvCcSsQqTtAaZz0-9.,\s-]+$/`.

**Scroll-synced video:** prefer image sequences on `<canvas>` (preload
progressively, draw `frames[Math.round(progress * (n-1))]` in `onUpdate`).
For `<video>`, use an all-intra encoded file and set `currentTime` inside
`requestAnimationFrame`; always provide `poster`.

**Route transitions:** this app already has `Components/GlassTransition.tsx`.
Extend it, or use React `<ViewTransition>` (see
`node_modules/next/dist/docs/01-app/02-guides/view-transitions.md`). Do not add
a second transition system.

## Smooth scrolling with Lenis (opt-in per page/layout)

```tsx
"use client";
import { ReactLenis, type LenisRef } from "lenis/react";
import "lenis/dist/lenis.css";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";

export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const lenis = useRef<LenisRef>(null);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const update = (t: number) => lenis.current?.lenis?.raf(t * 1000);
    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);
    const off = lenis.current?.lenis?.on("scroll", ScrollTrigger.update);
    return () => { gsap.ticker.remove(update); off?.(); };
  }, []);
  return <ReactLenis root options={{ autoRaf: false, lerp: 0.1 }} ref={lenis}>{children}</ReactLenis>;
}
```
Rules: one Lenis instance only; drive it from the GSAP ticker; disable on
reduced motion; keep native scroll on touch (`syncTouch: false`); mark inner
scrollers with `data-lenis-prevent`. Don't use Lenis just for anchor links.

## Dynamic API integration
- Content and validated `motion` config arrive as props; the component builds
  the timeline from data length (steps, stages, frames), never a fixed count.
- Rebuild on change: `dependencies: [section.id, data]`, `revertOnUpdate: true`.
- After async media load: `ScrollTrigger.refresh()` (debounced) or
  `ScrollTrigger.config({ ignoreMobileResize: true })` for address-bar jumps.
- Section order is dynamic, so never rely on a sibling's trigger; when pins
  stack, use `refreshPriority` or create triggers in DOM order.
- Map easing names through a whitelist; never pass backend strings to
  `gsap.parseEase` unchecked.

## Next.js 16 specifics
- `cacheComponents` keeps hidden routes mounted inside `<Activity>`. Effects
  clean up on hide and re-run on show, so `useGSAP` cleanup must leave the DOM
  as it was (no stray inline styles and no pin-spacers). `ScrollTrigger.refresh()`
  is called automatically on re-creation; avoid global `ScrollTrigger.getAll().forEach(kill)`
  because it kills other routes' triggers.
- Animation components are `'use client'` leaves. Pages and data stay server.

## Performance
- Animate `transform`, `opacity`, `clip-path` and CSS vars feeding them.
- `will-change` only during the active range (`onToggle`), not globally.
- Pins: ≤ 2 per viewport-height of scroll on mobile; prefer no pin on mobile.
- No `scroll` event listeners; ScrollTrigger and `IntersectionObserver` only.
- `scrub: 0.5–1` for smoothing instead of heavy Lenis lerp.

## Accessibility
- `prefers-reduced-motion: reduce` → no scrub, no pin, no parallax; content is
  fully readable in normal document flow.
- Never hide content that only becomes visible through animation; initial
  states are set by GSAP at runtime (`gsap.set` / `from`), not in CSS.
- Keyboard: Tab into a pinned section must scroll it into a sensible place.
  Anchor links still work.
- No auto-playing audio; videos are `muted playsInline` with controls where meaningful.

## Testing checklist
- [ ] Desktop 1440×900, tablet 834×1112, mobile 390×844 (Playwright projects).
- [ ] Scroll through top → bottom → top. No jumps, no pin-spacer gaps.
- [ ] Resize and rotate. Triggers recompute.
- [ ] `reducedMotion: "reduce"` context. All content visible and static.
- [ ] Navigate away and back (Activity). No duplicated triggers:
      `ScrollTrigger.getAll().length` is stable.
- [ ] Change data (fewer or more steps, empty array). Timeline adapts, no errors.
- [ ] Console has no errors or warnings. CLS ≈ 0. Performance trace shows no long frames while scrubbing.
- [ ] Screenshots at key scroll progress points (0, 0.5, 1).

## Common mistakes
- `useEffect` + bare `gsap.to` without context, which leaks tweens and triggers.
- Querying `document` instead of scoping with `scope`, which breaks multiple instances.
- Hardcoding `end: "+=3000"` or a fixed step count.
- Hiding content in CSS (`opacity: 0`) before JS runs. No-JS, SEO and reduced-motion users see nothing.
- Creating triggers before images load, which gives wrong start/end positions.
- Two smooth-scroll libraries, or Lenis plus `scroll-behavior: smooth`.
- Pinning on mobile with `100vh`. Use `svh`/`dvh`, or skip the pin.
