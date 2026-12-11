"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { createContext, Suspense, useContext, useEffect, useRef, type ComponentProps, type ReactNode } from "react";
import { shatterPage, type GlassHandle, type Point } from "./glass-shatter";

type GlassController = {
  start: (href: string, point: Point, navigate: () => void) => boolean;
  ready: (href: string) => void;
};

const GlassContext = createContext<GlassController | null>(null);

export function GlassTransition({ children }: { children: ReactNode }) {
  const active = useRef<(GlassHandle & { href: string }) | undefined>(undefined);

  useEffect(() => {
    const cancel = () => active.current?.dispose();
    window.addEventListener("popstate", cancel);
    window.addEventListener("pagehide", cancel);
    return () => {
      window.removeEventListener("popstate", cancel);
      window.removeEventListener("pagehide", cancel);
      cancel();
    };
  }, []);

  const controller: GlassController = {
    start(href, point, navigate) {
      if (active.current) return true; // a transition is already running: swallow repeat clicks
      try {
        const handle = shatterPage({
          point,
          navigate,
          reduced: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
          onDone: () => { if (active.current?.href === href) active.current = undefined; },
        });
        active.current = { ...handle, href };
        return true;
      } catch {
        document.querySelector("[data-glass-overlay]")?.remove();
        active.current = undefined;
        return false; // fall back to the plain Link navigation
      }
    },
    ready(href) {
      const current = active.current;
      if (!current) return;
      const target = new URL(current.href, window.location.href).pathname;
      if (current.href === href || target === href) current.reveal();
    },
  };

  return (
    <GlassContext.Provider value={controller}>
      {children}
      <Suspense fallback={null}><RouteWatcher /></Suspense>
    </GlassContext.Provider>
  );
}

/**
 * Any committed route change counts as "destination rendered", so every page can be a target
 * without rendering <GlassDestination> itself (hash targets such as "/#work" resolve to "/").
 */
function RouteWatcher() {
  const glass = useContext(GlassContext);
  const pathname = usePathname();
  useEffect(() => { glass?.ready(pathname); }, [glass, pathname]);
  return null;
}

/** Rendered by the destination page: signals that it has mounted, so the glass may fall away. */
export function GlassDestination({ href }: { href: string }) {
  const glass = useContext(GlassContext);

  useEffect(() => { glass?.ready(href); }, [glass, href]);
  return null;
}

type GlassLinkProps = Omit<ComponentProps<typeof Link>, "href" | "onClick" | "onNavigate"> & { href: string };

export function GlassLink({ href, onPointerEnter, onFocus, onPointerDown, ...props }: GlassLinkProps) {
  const glass = useContext(GlassContext);
  const router = useRouter();
  const point = useRef<Point | undefined>(undefined);
  const prefetch = () => router.prefetch(href);

  return (
    <Link
      {...props}
      href={href}
      onPointerEnter={(event) => { prefetch(); onPointerEnter?.(event); }}
      onFocus={(event) => { prefetch(); onFocus?.(event); }}
      onPointerDown={(event) => { prefetch(); onPointerDown?.(event); }}
      onClick={(event) => {
        const bounds = event.currentTarget.getBoundingClientRect();
        point.current = event.detail ? { x: event.clientX, y: event.clientY } : { x: bounds.left + bounds.width / 2, y: bounds.top + bounds.height / 2 };
      }}
      onNavigate={(event) => {
        if (point.current && glass?.start(href, point.current, () => router.push(href))) event.preventDefault();
      }}
    />
  );
}
