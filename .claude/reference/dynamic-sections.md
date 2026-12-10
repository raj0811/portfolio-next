# Dynamic, data-driven sections — shared architecture

Shared by the `scroll-animation`, `threejs-webgl`, `creative-motion` and
`frontend-design` skills. Read this before building any animated section.

## Current state of this project (verify before relying on it)

- **No backend API exists yet.** Content comes from the typed module
  `app/portfolio-data.ts` (`projects`, `experience`, `PortfolioEntry`, …) and is
  rendered by statically generated routes `app/projects/[slug]` and
  `app/experience/[slug]` using `generateStaticParams` + `generateMetadata`.
- Next.js 16 with `cacheComponents: true` and `partialPrefetching: true`.
  Read `node_modules/next/dist/docs/` before writing routing/data code.
- **Do not invent API endpoints or change the data contract without approval.**
  When a real API is introduced, only the *content adapter* below changes.

## Three layers — never mix them

```
content   (server)  getPage(slug) → unknown JSON from API / local module
   │                 parseSections() validates → typed SectionData[]
   ▼
presentation (server) <SectionRenderer sections={…}/> → registry lookup → component
   │                 business text rendered as real HTML (SEO, no-JS readable)
   ▼
animation  (client)  'use client' leaf that receives DOM + config via props,
                     owns timelines/canvas/physics and their cleanup only
```

Animation components must never import `portfolio-data.ts` or contain
business copy. They receive `content` and `motion` props.

## Section contract

```ts
// lib/sections/types.ts (suggested location)
export type Breakpointed<T> = { base: T; md?: Partial<T>; lg?: Partial<T> };

export type MotionConfig = {
  preset?: "fade-up" | "reveal-lines" | "parallax" | "pin-scrub" | "none";
  duration?: number;        // seconds, clamp 0.1–4
  speed?: number;           // multiplier, clamp 0.25–3
  direction?: "up" | "down" | "left" | "right";
  scrub?: boolean | number; // scroll-linked
  pin?: boolean;
  disableOnMobile?: boolean;
};

export type Theme = { background?: string; foreground?: string; accent?: string; mode?: "light" | "dark" };

export type SectionBase<T extends string, C> = {
  id: string;               // stable key + anchor
  type: T;
  content: C;
  layout?: Breakpointed<{ variant: string; align?: "start" | "center" | "end" }>;
  motion?: Breakpointed<MotionConfig>;
  theme?: Theme;
};

export type SectionData =
  | SectionBase<"animated-hero", { heading: string; body?: string; cta?: Link[]; media?: Media }>
  | SectionBase<"scroll-story", { steps: { heading: string; body: string; media?: Media }[] }>
  | SectionBase<"split-screen", { heading: string; body: string; media: Media }>
  | SectionBase<"pendulum", { heading: string; steps: { heading: string; body: string }[] }>
  | SectionBase<"ocean-dive", { stages: { depthLabel: string; heading: string; body: string }[] }>
  | SectionBase<"horizontal-gallery", { items: { title: string; media: Media; href?: string }[] }>
  | SectionBase<"parallax-section", { heading: string; layers: Media[] }>
  | SectionBase<"interactive-3d", { heading?: string; modelUrl: string; poster: string; alt: string }>
  | SectionBase<"product-showcase", { name: string; price?: string; media: Media[]; cta?: Link }>
  | SectionBase<"cinematic-transition", { label?: string }>
  | SectionBase<"animated-text", { text: string; as?: "h2" | "p" }>
  | SectionBase<"video-scroll", { src: string; poster: string; frames?: string[] }>;

export type Media = { kind: "image" | "video"; src: string; alt: string; width: number; height: number; poster?: string };
export type Link = { label: string; href: string };
```

## Validation rules (mandatory)

Backend data is `unknown` until validated. Validate on the **server** before
it crosses into client components.

- Unknown `type` → drop the section (log in dev), never crash the page.
- Numbers are clamped (`duration`, `speed`, `scrub`). Enums are whitelisted.
- Colours: accept only `#rgb/#rrggbb/#rrggbbaa`, `rgb()/hsl()/oklch()` or a
  named design token. Apply via CSS custom properties, never via raw `style`
  string concatenation.
- URLs: allow `https:` and same-origin relative paths only. Model URLs must end
  in `.glb`/`.gltf`; images must be allowed by `next.config.ts images.remotePatterns`.
- `href`: reject `javascript:`, `data:`, `vbscript:`.
- **Never** `eval`, `new Function`, `dangerouslySetInnerHTML` with backend
  strings, or dynamic `import()` from a backend-supplied path. Easing names map
  through a whitelist (`{ smooth: "power2.out", … }`), not passed raw to GSAP.
- Missing required fields → render the section's static fallback or skip it.

A dependency-free validator is fine; if schemas grow, propose adding `zod`
to the user first.

## Registry

```tsx
// Components/sections/registry.ts (suggested)
import dynamic from "next/dynamic";
import type { SectionData } from "@/lib/sections/types";

type Renderer<T extends SectionData["type"]> =
  React.ComponentType<{ section: Extract<SectionData, { type: T }> }>;

export const registry: { [K in SectionData["type"]]?: Renderer<K> } = {
  "split-screen": dynamic(() => import("./SplitScreen")),
  "interactive-3d": dynamic(() => import("./Interactive3D")), // heavy → code-split
  // …only approved components are registered
};
```

```tsx
// Components/sections/SectionRenderer.tsx (server component)
export function SectionRenderer({ sections }: { sections: SectionData[] }) {
  return sections.map((section) => {
    const Component = registry[section.type] as Renderer<typeof section.type> | undefined;
    return Component ? <Component key={section.id} section={section} /> : null;
  });
}
```

Ordering = array order from the backend. Keys = `section.id` (never index).

## Data fetching in this Next.js version

- Fetch in Server Components. Cache with `'use cache'` + `cacheLife(...)`
  (+ `cacheTag(...)` for on-demand revalidation). Uncached fetches must be
  wrapped in `<Suspense>` with a skeleton that **reserves final dimensions**
  (no CLS).
- Dynamic routes: `generateStaticParams` for known slugs, `notFound()` for
  missing ones, `generateMetadata` reads the same cached `getPage(slug)` for SEO.
- Client-only libraries (three, matter-js, lenis) load through a `'use client'`
  wrapper using `next/dynamic(..., { ssr: false })` — `ssr:false` is not allowed
  in Server Components.

## Lifecycle rules for animations fed by async data

- Cache Components keeps up to 3 routes alive with React `<Activity>`: hidden
  routes stay in the DOM but **their effects clean up and re-run when shown**.
  All setup must therefore be idempotent and fully reverted in cleanup.
- Pass the data that drives a timeline as the effect dependency
  (`useGSAP(fn, { dependencies: [section.id, contentHash], revertOnUpdate: true })`).
- After images/fonts/content change layout: `ScrollTrigger.refresh()` (debounced),
  or `document.fonts.ready.then(...)`.
- Empty arrays / missing media → render static content, start no timeline.
- Route change: everything created in the effect (triggers, Lenis listeners,
  rAF loops, WebGL contexts, physics runners, observers) is destroyed.

## Desktop vs mobile config

Resolve `Breakpointed<T>` in CSS where possible; for JS motion, resolve inside
`gsap.matchMedia()` / `matchMedia` listeners so config switches live on
resize and reverts cleanly. `prefers-reduced-motion: reduce` always wins over
backend config.
