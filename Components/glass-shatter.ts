import { gsap } from "gsap";

export type Point = { x: number; y: number };
export type GlassHandle = { reveal: () => void; dispose: () => void };
type Options = { point: Point; navigate: () => void; onDone: () => void; reduced?: boolean };

type Shard = {
  el: HTMLElement;
  glass: HTMLElement;
  center: Point;
  radius: number;
  dir: Point;
  delay: number;
  v: { x: number; y: number; z: number };
  spin: { x: number; y: number; z: number; ax: number };
  done: boolean;
};

type Crack = { paths: SVGPathElement[]; from: number; to: number };

const SVG = "http://www.w3.org/2000/svg";
const SKIP = new Set(["SCRIPT", "STYLE", "LINK", "TEMPLATE", "NOSCRIPT"]);
const CRACK_TIME = 0.62;
const LOOSEN_TIME = 0.4;
const HOLD_TIME = 0.16; // beat of stillness between the last crack and the pane giving way
const MAX_FALL_TIME = 3;
const READY_TIMEOUT = 6000;

const clamp = (value: number, min = 0, max = 1) => Math.max(min, Math.min(max, value));
const between = (min: number, max: number) => min + Math.random() * (max - min);
const sign = () => (Math.random() < 0.5 ? -1 : 1);
const distance = (a: Point, b: Point) => Math.hypot(a.x - b.x, a.y - b.y);
const easeOut = (t: number) => 1 - (1 - t) ** 3;
const lerp = (a: Point, b: Point, t: number) => ({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t });

function svg<K extends keyof SVGElementTagNameMap>(tag: K, attributes: Record<string, string | number>) {
  const node = document.createElementNS(SVG, tag);
  for (const [key, value] of Object.entries(attributes)) node.setAttribute(key, String(value));
  return node;
}

/** Bends a straight crack segment slightly so fragment edges look broken, not cut. */
function kink(a: Point, b: Point, amount: number): Point {
  const mid = lerp(a, b, between(0.38, 0.62));
  const length = distance(a, b);
  const nx = -(b.y - a.y) / (length || 1), ny = (b.x - a.x) / (length || 1);
  const offset = length * amount * (Math.random() - 0.5);
  return { x: mid.x + nx * offset, y: mid.y + ny * offset };
}

/**
 * Radial fracture: rays from the impact point (always including the four corners so every
 * fragment stays inside the viewport), one irregular ring crack, giving 2 large shards per ray.
 */
function fracture(width: number, height: number, impact: Point) {
  const corners = [{ x: 0, y: 0 }, { x: width, y: 0 }, { x: width, y: height }, { x: 0, y: height }];
  const angles = corners.map(({ x, y }) => Math.atan2(y - impact.y, x - impact.x));
  const extraRays = width < 640 ? 3 : 5;
  for (let added = 0; added < extraRays; added++) {
    angles.sort((a, b) => a - b);
    let widest = 0, gapStart = 0;
    angles.forEach((angle, index) => {
      const next = index === angles.length - 1 ? angles[0] + Math.PI * 2 : angles[index + 1];
      if (next - angle > widest) { widest = next - angle; gapStart = angle; }
    });
    angles.push(gapStart + widest * between(0.38, 0.62));
  }
  angles.sort((a, b) => a - b);

  const rays = angles.map((angle) => {
    const x = Math.cos(angle), y = Math.sin(angle);
    const reach = Math.min(
      Math.abs(x) < 1e-6 ? Infinity : (x > 0 ? width - impact.x : impact.x) / Math.abs(x),
      Math.abs(y) < 1e-6 ? Infinity : (y > 0 ? height - impact.y : impact.y) / Math.abs(y),
    );
    const rim = { x: clamp(impact.x + x * reach, 0, width), y: clamp(impact.y + y * reach, 0, height) };
    const ring = lerp(impact, rim, between(0.3, 0.46));
    return { rim, ring, inner: kink(impact, ring, 0.18), outer: kink(ring, rim, 0.12) };
  });
  const rings = rays.map((ray, index) => kink(ray.ring, rays[(index + 1) % rays.length].ring, 0.35));

  const polygons = rays.flatMap((ray, index) => {
    const next = rays[(index + 1) % rays.length];
    return [
      [impact, ray.inner, ray.ring, rings[index], next.ring, next.inner],
      [ray.ring, ray.outer, ray.rim, next.rim, next.outer, next.ring, rings[index]],
    ];
  });

  const lines: Point[][] = [
    ...rays.map((ray) => [impact, ray.inner, ray.ring, ray.outer, ray.rim]),
    ...rays.flatMap((ray, index) => [[ray.ring, rings[index]], [rays[(index + 1) % rays.length].ring, rings[index]]]),
  ];
  // hairline fractures around the impact: purely visual, they don't create fragments
  for (let index = 0; index < 14; index++) {
    const angle = Math.random() * Math.PI * 2, start = between(2, 7), length = between(10, 34);
    lines.push([
      { x: impact.x + Math.cos(angle) * start, y: impact.y + Math.sin(angle) * start },
      { x: impact.x + Math.cos(angle + between(-0.2, 0.2)) * (start + length), y: impact.y + Math.sin(angle + between(-0.2, 0.2)) * (start + length) },
    ]);
  }
  return { polygons, lines };
}

/** Clone of the visible page, with off-screen subtrees skipped (sized, but not painted). */
function snapshot(height: number) {
  const sources = [...document.body.children].filter(
    (node): node is HTMLElement => node instanceof HTMLElement && !SKIP.has(node.tagName) && !node.hasAttribute("data-glass-overlay") && !node.hasAttribute("data-glass-skip"),
  );
  const body = document.body.getBoundingClientRect();
  const bodyStyle = getComputedStyle(document.body);
  const page = document.createElement("div");
  page.style.cssText = `position:absolute;left:${body.left}px;top:${body.top}px;width:${body.width}px;display:${bodyStyle.display};padding:${bodyStyle.padding};`;

  function prune(original: Element, copy: Element, depth: number) {
    for (let index = 0; index < original.children.length; index++) {
      const from = original.children[index], to = copy.children[index];
      if (!(from instanceof HTMLElement) || !(to instanceof HTMLElement)) continue;
      const rect = from.getBoundingClientRect();
      if (rect.bottom < -120 || rect.top > height + 120) {
        const style = getComputedStyle(from);
        if (style.position !== "fixed" && !["inline", "contents", "none"].includes(style.display)) {
          const box = (a: string, b: string) => parseFloat(style.getPropertyValue(a)) + parseFloat(style.getPropertyValue(b));
          const inline = Math.max(0, from.offsetWidth - box("padding-left", "padding-right") - box("border-left-width", "border-right-width"));
          const block = Math.max(0, from.offsetHeight - box("padding-top", "padding-bottom") - box("border-top-width", "border-bottom-width"));
          to.style.setProperty("content-visibility", "hidden");
          to.style.setProperty("contain-intrinsic-size", `${inline}px ${block}px`);
          continue;
        }
      }
      if (depth < 6 && from.children.length) prune(from, to, depth + 1);
    }
  }

  const originals: Element[] = [];
  for (const source of sources) {
    const copy = source.cloneNode(true) as HTMLElement;
    prune(source, copy, 0);
    // hover-only overlays (e.g. the project preview) must not freeze into the glass
    copy.querySelectorAll<HTMLElement>("[data-glass-skip]").forEach((node) => { node.style.visibility = "hidden"; });
    page.append(copy);
    originals.push(source, ...source.querySelectorAll("*"));
  }
  page.querySelectorAll<HTMLImageElement>("img[loading='lazy']").forEach((image) => { image.loading = "eager"; });

  // state cloneNode cannot carry: canvas bitmaps and inner scroll offsets
  const fixups: ((all: Element[]) => void)[] = [];
  originals.forEach((node, index) => {
    if (node instanceof HTMLCanvasElement && node.width && node.height) {
      const rect = node.getBoundingClientRect();
      if (rect.bottom > 0 && rect.top < height) fixups.push((all) => {
        try { (all[index] as HTMLCanvasElement).getContext("2d")?.drawImage(node, 0, 0); } catch { /* tainted or webgl-only canvas */ }
      });
    }
    if (node.scrollTop || node.scrollLeft) {
      const { scrollTop, scrollLeft } = node;
      fixups.push((all) => { all[index].scrollTop = scrollTop; all[index].scrollLeft = scrollLeft; });
    }
  });
  const restore = (copy: HTMLElement) => {
    if (!fixups.length) return;
    const all = [...copy.children].flatMap((child) => [child, ...child.querySelectorAll("*")]);
    fixups.forEach((fixup) => fixup(all));
  };
  return { page, restore, background: bodyStyle.backgroundColor };
}

export function shatterPage({ point, navigate, onDone, reduced = false }: Options): GlassHandle {
  const width = document.documentElement.clientWidth;
  const height = document.documentElement.clientHeight;
  const impact = { x: clamp(point.x, 1, width - 1), y: clamp(point.y, 1, height - 1) };
  const light = document.documentElement.dataset.theme === "light";
  const { page, restore, background } = snapshot(height);

  const overlay = document.createElement("div");
  overlay.setAttribute("data-glass-overlay", "");
  overlay.setAttribute("aria-hidden", "true");
  overlay.inert = true;
  overlay.style.cssText = "position:fixed;inset:0;z-index:2147483000;overflow:hidden;contain:strict;pointer-events:auto;opacity:0;";
  const freeze = document.createElement("style");
  // cloned nodes must look exactly like the settled page: no CSS animation/transition restarts
  freeze.textContent = "[data-glass-overlay] *,[data-glass-overlay] *::before,[data-glass-overlay] *::after{animation-delay:-60s!important;animation-play-state:paused!important;transition:none!important;caret-color:transparent!important}";
  overlay.append(freeze);

  const stage = document.createElement("div");
  stage.style.cssText = `position:absolute;inset:0;perspective:${Math.max(width, height) * 1.25}px;perspective-origin:${impact.x}px ${impact.y}px;`;
  const shade = document.createElement("div");
  shade.style.cssText = `position:absolute;inset:0;background:${light ? "#1d2633" : "#020305"};opacity:0;will-change:opacity;`;
  stage.append(shade);
  overlay.append(stage);

  const copies: HTMLElement[] = [];
  const view = (left: number, top: number, copy: HTMLElement) => {
    copies.push(copy);
    const frame = document.createElement("div");
    frame.style.cssText = `position:absolute;left:${-left}px;top:${-top}px;width:${width}px;height:${height}px;overflow:hidden;contain:strict;background:${background};`;
    frame.append(copy);
    return frame;
  };

  const shards: Shard[] = [];
  const cracks: Crack[] = [];
  let glare: HTMLElement | undefined;
  let crackLayer: SVGSVGElement | undefined;
  let furthest = 1;

  if (reduced) {
    stage.append(view(0, 0, page));
  } else {
    const { polygons, lines } = fracture(width, height, impact);
    furthest = Math.max(width, height, ...[[0, 0], [width, 0], [0, height], [width, height]].map(([x, y]) => distance({ x, y }, impact)));
    const edge = light ? "rgba(255,255,255,.95)" : "rgba(226,240,255,.9)";

    polygons.forEach((points, index) => {
      const xs = points.map((p) => p.x), ys = points.map((p) => p.y);
      const left = Math.floor(Math.min(...xs)) - 1, top = Math.floor(Math.min(...ys)) - 1;
      const boxWidth = Math.ceil(Math.max(...xs)) + 1 - left, boxHeight = Math.ceil(Math.max(...ys)) + 1 - top;
      if (boxWidth < 3 || boxHeight < 3) return;
      const center = points.reduce((sum, p) => ({ x: sum.x + p.x / points.length, y: sum.y + p.y / points.length }), { x: 0, y: 0 });
      const local = points.map((p) => `${(p.x - left).toFixed(1)}px ${(p.y - top).toFixed(1)}px`).join(",");
      const svgPoints = points.map((p) => `${(p.x - left).toFixed(1)},${(p.y - top).toFixed(1)}`).join(" ");

      const el = document.createElement("div");
      el.style.cssText = `position:absolute;left:${left}px;top:${top}px;width:${boxWidth}px;height:${boxHeight}px;clip-path:polygon(${local});transform-origin:${center.x - left}px ${center.y - top}px;will-change:transform;backface-visibility:hidden;`;
      const copy = index === 0 ? page : (page.cloneNode(true) as HTMLElement);
      el.append(view(left, top, copy));

      // edges + reflection live in their own composited layer, so revealing and glinting them is
      // an opacity change and never re-rasterises the cloned page beneath
      const glass = document.createElement("div");
      glass.style.cssText = `position:absolute;inset:0;opacity:0;will-change:opacity;background:linear-gradient(${between(95, 150)}deg,rgba(255,255,255,0) 34%,rgba(255,255,255,.2) 49%,rgba(255,255,255,.05) 54%,rgba(255,255,255,0) 66%);`;
      const edges = svg("svg", { width: boxWidth, height: boxHeight, viewBox: `0 0 ${boxWidth} ${boxHeight}` });
      edges.style.cssText = "position:absolute;inset:0;overflow:visible;";
      edges.append(
        svg("polygon", { points: svgPoints, fill: light ? "rgba(120,160,205,.05)" : "rgba(170,205,240,.045)", stroke: "rgba(160,200,235,.14)", "stroke-width": 4.5, "stroke-linejoin": "round" }),
        svg("polygon", { points: svgPoints, fill: "none", stroke: "rgba(0,0,0,.24)", "stroke-width": 2.4, "stroke-linejoin": "round" }),
        svg("polygon", { points: svgPoints, fill: "none", stroke: edge, "stroke-width": 1.2, "stroke-linejoin": "round" }),
      );
      glass.append(edges);
      el.append(glass);
      stage.append(el);

      const reach = distance(center, impact);
      const away = { x: (center.x - impact.x) / (reach || 1), y: (center.y - impact.y) / (reach || 1) };
      shards.push({
        el, glass, center,
        radius: Math.max(...points.map((p) => distance(p, center))),
        dir: away,
        delay: 0.12 + (reach / furthest) * 0.42 + between(0, 0.08),
        v: { x: away.x * between(18, 46), y: between(-34, -8), z: -between(50, 150) },
        spin: { x: sign() * between(10, 26), y: sign() * between(6, 20), z: (away.x || sign()) * between(6, 24), ax: sign() * between(16, 34) },
        done: false,
      });
    });

    crackLayer = svg("svg", { width, height, viewBox: `0 0 ${width} ${height}` });
    crackLayer.style.cssText = "position:absolute;inset:0;overflow:visible;";
    for (const line of lines) {
      const d = `M${line.map((p) => `${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join("L")}`;
      const length = line.slice(1).reduce((sum, p, index) => sum + distance(line[index], p), 0);
      const from = distance(line[0], impact);
      const paths = [
        svg("path", { d, stroke: "rgba(0,0,0,.38)", "stroke-width": 2.4, transform: "translate(.6 .8)" }),
        svg("path", { d, stroke: edge, "stroke-width": 1 }),
      ];
      for (const path of paths) {
        path.setAttribute("fill", "none");
        path.setAttribute("stroke-linecap", "round");
        path.setAttribute("stroke-linejoin", "round");
        path.setAttribute("pathLength", "1");
        path.setAttribute("stroke-dasharray", "1 2");
        path.setAttribute("stroke-dashoffset", "1");
        crackLayer.append(path);
      }
      cracks.push({ paths, from, to: from + length });
    }
    const flare = svg("circle", { cx: impact.x, cy: impact.y, r: 26, fill: "url(#glass-impact)" });
    const defs = svg("defs", {});
    const gradient = svg("radialGradient", { id: "glass-impact" });
    gradient.append(svg("stop", { offset: 0, "stop-color": "#fff", "stop-opacity": 0.55 }), svg("stop", { offset: 1, "stop-color": "#fff", "stop-opacity": 0 }));
    defs.append(gradient);
    crackLayer.prepend(defs);
    crackLayer.append(flare);

    glare = document.createElement("div");
    glare.style.cssText = "position:absolute;inset:0;opacity:0;will-change:opacity;background:linear-gradient(118deg,rgba(255,255,255,0) 30%,rgba(255,255,255,.07) 46%,rgba(255,255,255,0) 58%);";
    overlay.append(glare, crackLayer);
  }
  document.body.append(overlay);
  copies.forEach(restore);

  let disposed = false;
  let navigated = false;
  let ready = false;
  let started = 0;
  let releasedAt = -1;
  let fadeFrom = -1;
  let readyTimer = 0;
  let lastCrack = -1;
  let readyAt = -1;
  // Next scrolls the destination to the top behind the glass; with CSS smooth scrolling that
  // would animate thousands of pixels under the transition, so make it instant meanwhile.
  const root = document.documentElement;
  const scrollBehavior = root.style.scrollBehavior;
  root.style.scrollBehavior = "auto";

  function dispose() {
    if (disposed) return;
    disposed = true;
    gsap.ticker.remove(tick);
    window.clearTimeout(readyTimer);
    root.style.scrollBehavior = scrollBehavior;
    overlay.remove();
    onDone();
  }

  function go() {
    if (navigated || disposed) return;
    navigated = true;
    readyTimer = window.setTimeout(() => { ready = true; }, READY_TIMEOUT);
    navigate();
  }

  function tick() {
    try { frame(); } catch {
      go();
      dispose();
    }
  }

  function frame() {
    const time = (performance.now() - started) / 1000;

    if (reduced) {
      go();
      if (!ready) return;
      if (fadeFrom < 0) fadeFrom = time;
      const fade = clamp((time - fadeFrom) / 0.35);
      overlay.style.opacity = String(1 - fade);
      if (fade >= 1) dispose();
      return;
    }

    // 1 · cracks race outward from the impact point
    const front = furthest * easeOut(clamp(time / CRACK_TIME));
    if (front !== lastCrack) {
      lastCrack = front;
      for (const crack of cracks) {
        const grown = clamp((front - crack.from) / (crack.to - crack.from || 1));
        for (const path of crack.paths) path.setAttribute("stroke-dashoffset", String(1 - grown));
      }
    }

    // 2 · once the destination has rendered underneath, the pane gives way
    if (releasedAt < 0) {
      if (glare) glare.style.opacity = String(easeOut(clamp(time / CRACK_TIME)));
      // Commit the (prefetched) route only once the cracks have finished spreading: the
      // destination renders while the broken pane is still, so its render cost can't stutter motion.
      if (time >= CRACK_TIME) go();
      if (!ready) return;
      if (readyAt < 0) readyAt = time;
      // let the destination's post-commit work (effects, first paint) settle while nothing moves
      if (time < Math.max(CRACK_TIME, readyAt) + HOLD_TIME) return;
      releasedAt = time;
      overlay.style.pointerEvents = "none";
    }

    const since = time - releasedAt;
    const gravity = Math.max(720, height * 1.18);
    const loosen = easeOut(clamp(since / LOOSEN_TIME));
    if (crackLayer) crackLayer.style.opacity = String(1 - clamp(since / 0.3));
    if (glare) glare.style.opacity = String(1 - clamp(since / 0.9));
    shade.style.opacity = String(0.3 * clamp(since / 0.35) * (1 - clamp((since - 0.6) / 1.7)));

    let falling = 0;
    for (const shard of shards) {
      if (shard.done) continue;
      falling++;
      const t = Math.max(0, since - shard.delay);
      // hairline separation first, then gravity and momentum take over
      const x = shard.dir.x * 3 * loosen + shard.v.x * t;
      const y = shard.dir.y * 3 * loosen + shard.v.y * t + 0.5 * gravity * t * t;
      const z = -7 * loosen + shard.v.z * t;
      const rx = shard.spin.x * t + 0.5 * shard.spin.ax * t * t;
      const ry = shard.spin.y * t;
      const rz = shard.dir.x * 0.4 * loosen + shard.spin.z * t;
      shard.el.style.transform = `translate3d(${x.toFixed(2)}px,${y.toFixed(2)}px,${z.toFixed(2)}px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) rotateZ(${rz.toFixed(2)}deg)`;
      // edges catch more light as the fragment tilts away from the viewer
      shard.glass.style.opacity = (clamp(since / 0.12) * (0.72 + clamp((Math.abs(rx) + Math.abs(ry)) / 50) * 0.28)).toFixed(3);
      if (shard.center.y + y - shard.radius > height + 40) {
        shard.done = true;
        shard.el.style.visibility = "hidden";
      }
    }

    if (!falling) return dispose();
    if (since > MAX_FALL_TIME) {
      if (fadeFrom < 0) fadeFrom = time;
      const fade = clamp((time - fadeFrom) / 0.25);
      overlay.style.opacity = String(1 - fade);
      if (fade >= 1) dispose();
    }
  }

  async function begin() {
    // Near-invisible (not 0, which Chromium skips) so the fragments are painted and rasterised
    // before the first crack frame instead of stalling it.
    overlay.style.opacity = "0.004";
    const images = [...overlay.querySelectorAll("img")].slice(0, 160);
    await Promise.race([
      Promise.allSettled(images.map((image) => image.decode())),
      new Promise((resolve) => window.setTimeout(resolve, 140)),
    ]);
    for (let warm = 0; warm < 2; warm++) await new Promise((resolve) => requestAnimationFrame(resolve));
    if (disposed) return;
    overlay.style.opacity = "1";
    started = performance.now();
    gsap.ticker.add(tick);
  }

  begin().catch(() => {
    go();
    dispose();
  });

  return {
    dispose,
    reveal() {
      if (navigated) ready = true;
    },
  };
}
