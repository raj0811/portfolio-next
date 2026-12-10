---
name: threejs-webgl
description: Three.js / React Three Fiber / Drei for this Next.js 16 project — interactive 3D objects, GLTF/GLB models, lighting and shadows, camera moves, custom GLSL shaders, particle systems, scroll- and mouse-controlled 3D, lazy loading, adaptive quality and mobile/low-power fallbacks. Use whenever a request involves 3D, WebGL, canvas scenes, shaders, particles, models, or an `interactive-3d` / `product-showcase` section whose model URLs and config come from an API.
---

# threejs-webgl

3D must earn its weight. Ship a poster-first, lazily hydrated, adaptive scene
that gets its model URLs and parameters from data, and falls back gracefully.

**Read first:** `.claude/reference/dynamic-sections.md` and
`.claude/reference/design-standards.md`. Combine with `scroll-animation` for
scroll-driven cameras and `creative-motion` for pointer and spring behaviour.

## Activate when
- The request mentions 3D, WebGL, Three.js, R3F, Drei, GLB or GLTF, shaders,
  particles, an environment or scene, a camera fly-through, or a product viewer.
- Building `interactive-3d`, `product-showcase`, or a 3D layer inside
  `ocean-dive` / `animated-hero`.

## Stack in this repo
| Package | Version | Use |
|---|---|---|
| `three` | 0.187 | core |
| `@react-three/fiber` | 9.x (React 19) | declarative scene, `useFrame` |
| `@react-three/drei` | 10.x | `useGLTF`, `Environment`, `PerformanceMonitor`, `AdaptiveDpr`, `Bvh`, `Detailed`, `View`, `ScrollControls`, `Preload` |
| `@types/three` | dev | types |

Not installed (propose first, only if needed): `@react-three/postprocessing`,
`@react-three/rapier` (3D physics, WASM ~ heavy), `leva` (dev-only tweaking).
Compress models offline with `npx gltfjsx model.glb --transform` (Draco/Meshopt + WebP textures).

## Architecture (server → client boundary)

```
page.tsx (server)            fetch + validate section → { modelUrl, poster, alt, camera, … }
 └─ <Interactive3DSection>   server: renders <figure> with <Image poster>, heading, description (SEO)
     └─ <SceneLoader>        'use client': visibility + capability gate, next/dynamic(ssr:false)
         └─ <Scene>          'use client': <Canvas> … pure presentation of props
```

```tsx
// SceneLoader.tsx
"use client";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import type { SceneProps } from "./Scene";

const Scene = dynamic(() => import("./Scene"), { ssr: false });

export function SceneLoader(props: SceneProps & { poster: string; alt: string }) {
  const host = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const lowPower = (navigator as any).connection?.saveData || (navigator.hardwareConcurrency ?? 8) <= 4;
    const canWebGL = !!document.createElement("canvas").getContext("webgl2");
    if (!canWebGL || lowPower) return;              // keep the poster
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setEnabled(true); io.disconnect(); }
    }, { rootMargin: "200px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={host} className="relative aspect-[4/3]">   {/* reserves space: no CLS */}
      <img src={props.poster} alt={props.alt} className="absolute inset-0 size-full object-cover" />
      {enabled && <Scene {...props} />}
    </div>
  );
}
```

```tsx
// Scene.tsx
"use client";
import { Canvas } from "@react-three/fiber";
import { Environment, PerformanceMonitor, useGLTF, Bvh } from "@react-three/drei";
import { Suspense, useState } from "react";

export type SceneProps = { modelUrl: string; camera?: { fov?: number; position?: [number, number, number] }; autoRotate?: boolean };

function Model({ url }: { url: string }) {
  const { scene } = useGLTF(url);                    // cached by URL; preload with useGLTF.preload(url)
  return <primitive object={scene} />;
}

export default function Scene({ modelUrl, camera }: SceneProps) {
  const [dpr, setDpr] = useState(1.5);
  return (
    <Canvas
      className="!absolute inset-0"
      dpr={[1, dpr]}
      frameloop="demand"                             // render only when something changes
      camera={{ fov: camera?.fov ?? 35, position: camera?.position ?? [0, 0, 5] }}
      gl={{ antialias: false, powerPreference: "high-performance" }}
    >
      <PerformanceMonitor onDecline={() => setDpr(1)} onIncline={() => setDpr(2)} flipflops={3} onFallback={() => setDpr(1)} />
      <Suspense fallback={null}>
        <Bvh firstHitOnly><Model url={modelUrl} /></Bvh>
        <Environment preset="studio" />
      </Suspense>
    </Canvas>
  );
}
```

## Reusable patterns
- **Scroll-controlled camera:** read ScrollTrigger progress into a ref
  (`onUpdate: self => progress.current = self.progress`) and in `useFrame`
  damp toward it with `THREE.MathUtils.damp(current, target, lambda, delta)`
  per axis. (`maath`'s `easing.damp3` is only a transitive dependency of drei,
  so add it explicitly before importing it.) Call `invalidate()` when using `frameloop="demand"`.
  Don't re-render React on scroll.
- **Mouse interaction:** `state.pointer` in `useFrame` with damping. Gate
  behind `(hover: hover) and (pointer: fine)`. Touch devices get a gentle
  auto-motion or drag only.
- **Custom shaders:** `shaderMaterial` from drei, uniforms in a ref, update
  `uTime`/`uProgress` in `useFrame`. Colours from the theme go in as `THREE.Color`
  uniforms; backend never provides GLSL source.
- **Particles:** a single `<points>` / `InstancedMesh` with a typed
  `Float32Array` built in `useMemo`. Animate in the vertex shader, not on the CPU.
  Scale the count by device tier (e.g. 20k desktop, 4k mobile).
- **Lighting and shadows:** an HDRI `Environment` plus one key light. Use baked
  `ContactShadows`/`AccumulativeShadows` over real-time shadow maps where possible.
- **Multiple canvases:** use drei `<View>` with one shared `<Canvas>` rather
  than several WebGL contexts (browsers cap the count at about 16).

## Dynamic API integration
- Allowed backend inputs: `modelUrl` (https or same-origin, `.glb`/`.gltf`),
  `poster`, `alt`, camera numbers (clamped), named environment preset
  (whitelisted), colours (validated), `autoRotate`, quality hints.
- Missing or failed model: an error boundary around `<Suspense>` keeps the poster
  visible. Never show a blank black canvas.
- `modelUrl` change: `useGLTF` re-suspends. Key the `<Model>` by URL. Call
  `useGLTF.clear(oldUrl)` if memory matters.
- Never `eval` shader strings or load scripts from the backend.

## Lifecycle and cleanup
- R3F disposes geometries and materials it creates on unmount. Objects you
  create imperatively (`new THREE.Texture`, render targets) must be
  `.dispose()`d in cleanup.
- Next.js `<Activity>` hides routes without unmounting. Pause rendering
  when hidden or off-screen: `frameloop={visible ? "always" : "never"}` driven by an
  IntersectionObserver, or `"demand"`.
- Context loss: listen to `webglcontextlost` on `gl.domElement`. Show the poster.

## Performance budget
- Model under ~2–3 MB compressed, textures 1–2k WebP or KTX2, under ~100 draw calls.
- DPR clamp `[1, 1.5–2]`. Mobile is `1`.
- No React state updates inside `useFrame`. Mutate refs.
- Lazy-load the whole scene chunk (`next/dynamic`, `ssr:false`) only near viewport.
- Measure with `r3f-perf` only in dev (propose before installing).

## Accessibility
- The canvas is decorative: `aria-hidden` on it, and real HTML heading,
  description and `alt` text next to it.
- Reduced motion means no auto-rotate or camera drift. Static framing or the poster only.
- Interactive controls (orbit or drag) need a keyboard alternative or must not
  be required to access content.

## Testing checklist
- [ ] The poster renders server-side and the scene appears only after it scrolls into view.
- [ ] Throttled CPU (4×) and mobile viewport: `PerformanceMonitor` drops DPR, FPS stays acceptable.
- [ ] WebGL disabled (`--disable-webgl`) or a bad `modelUrl`: the poster remains, no console errors.
- [ ] Navigating away and back gives no "Too many active WebGL contexts" warning.
- [ ] Reduced motion: no continuous animation.
- [ ] Bundle: the three chunk does not ship to pages without 3D sections.
- [ ] Screenshots desktop, tablet and mobile.

## Common mistakes
- Importing `three` in a server component or a shared layout, which ships it everywhere.
- `frameloop="always"` on a mostly static product shot.
- `setState` inside `useFrame`.
- Uncompressed 20 MB GLB files and 4k PNG textures.
- Several `<Canvas>` elements on one page instead of `<View>`.
- Text only in the canvas, which is invisible to SEO and screen readers.
- No fallback when WebGL is unavailable.
