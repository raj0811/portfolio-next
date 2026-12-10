@AGENTS.md

# Creative frontend & animation workflow

## When the user asks for a creative / animated page, component, section or website
Use these skills **together** (load each relevant one before writing code):

| Skill | Invoke | Role |
|---|---|---|
| `frontend-design` (official plugin, project-enabled) | `/frontend-design:frontend-design` | art direction, typography, layout, design system |
| `scroll-animation` | `/scroll-animation` | GSAP, ScrollTrigger, Lenis, pinning, scrollytelling, transitions |
| `threejs-webgl` | `/threejs-webgl` | Three.js, R3F, Drei, shaders, particles, models |
| `creative-motion` | `/creative-motion` | physics, springs, pendulums, cursor/hover, SVG morph, masks |

Always start with `frontend-design` for the visual concept, then add whichever
motion skills the concept needs. Shared rules for all of them:
- `.claude/reference/design-standards.md`: quality bar and anti-patterns.
- `.claude/reference/dynamic-sections.md`: content/presentation/animation
  separation, section registry, backend config validation, lifecycle under
  Next.js 16 Cache Components and `<Activity>`.

## Hard rules
- Content is data. Never hardcode business copy, media, links or theme inside
  animation components. Today the source is `app/portfolio-data.ts`. A future
  API replaces only the content adapter. Do not invent API endpoints or change
  the backend without approval.
- Validate all backend-provided config server-side. Never execute backend-supplied
  JS, GLSL, easing strings or import paths.
- Don't replace the existing stack: Next 16 App Router, React 19, Tailwind 4,
  GSAP, Motion. Reuse `Components/ui/*`, `GlassTransition`, and existing tokens
  in `app/globals.css` / `app/reference.css`.
- Don't add overlapping libraries. Motion and GSAP are the animation
  libraries. Lenis is the only smooth scroller. Matter.js is for 2D physics.
  Ask before adding anything else (e.g. rapier, postprocessing, zod).
- Every animation: reduced-motion fallback, mobile plan, full cleanup, no CLS.

## Verification (compiling is not enough)
1. `npx tsc --noEmit` and `npm run lint`.
2. Run the app (`npm run dev`) and inspect the real rendered page in a browser
   (Playwright or Claude in Chrome): desktop, tablet and mobile, scroll top to
   bottom to top, route away and back, reduced motion, and the console for errors.
3. `npm run test:e2e` runs Playwright across desktop, tablet and mobile
   (`playwright.config.ts`, specs in `tests/e2e/`). Add a spec for each new
   animated section: content visible, no console errors, reduced-motion pass, and
   a screenshot.
4. Capture screenshots, identify visual problems, refine, and repeat.
