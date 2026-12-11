"use client";

import { usePathname } from "next/navigation";
import { site } from "@/app/portfolio-data";
import { GlassLink } from "./GlassTransition";

/** Floating pill nav. On the homepage links scroll in place; elsewhere they shatter back home. */
export default function Navbar() {
  const home = usePathname() === "/";
  const links = site.nav.filter((link) => home || !link.homeOnly);

  if (home) {
    return (
      <nav className="rb-nav" aria-label="Primary">
        <a href="#top" className="logo" aria-label="Back to top">{site.logo}</a>
        {links.map(({ label, id }) => <a key={id} className="l" href={`#${id}`}>{label}</a>)}
        <a className="hire magnetic" href={`#${site.hire.id}`}><i aria-hidden="true" />{site.hire.label}</a>
      </nav>
    );
  }

  return (
    <nav className="rb-nav" aria-label="Primary">
      <GlassLink href="/#top" className="logo" aria-label="Home">{site.logo}</GlassLink>
      {links.map(({ label, id }) => <GlassLink key={id} className="l" href={`/#${id}`}>{label}</GlassLink>)}
      <GlassLink className="hire" href={`/#${site.hire.id}`}><i aria-hidden="true" />{site.hire.label}</GlassLink>
    </nav>
  );
}
