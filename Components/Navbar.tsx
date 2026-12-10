"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Button } from "./ui/button";
import { Moon, Sun } from "lucide-react";

const links = ["About", "Skills", "Experience", "Projects", "Education", "Contact"];
const referenceLinks = ["Approach", "Experience", "Projects", "Contact"];

function ThemeIcon() {
  return <><Sun className="theme-sun" size={19} aria-hidden="true" /><Moon className="theme-moon" size={19} aria-hidden="true" /></>;
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [pastHero, setPastHero] = useState(false);
  const home = usePathname() === "/";
  const menuButton = useRef<HTMLButtonElement>(null);
  const primaryNav = useRef<HTMLElement>(null);

  useEffect(() => {
    if (open) primaryNav.current?.querySelector("a")?.focus();
  }, [open]);

  useEffect(() => {
    if (!home) return;
    const update = () => setPastHero(window.scrollY > window.innerHeight * .25);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [home]);

  useEffect(() => {
    function syncTheme() {
      let saved: string | null = null;
      try {
        saved = localStorage.getItem("theme");
      } catch { /* Keep the default dark theme if storage is unavailable. */ }

      if (saved === "light" || saved === "dark") {
        document.documentElement.dataset.theme = saved;
      }
    }

    syncTheme();
  }, []);

  function toggleTheme() {
    const root = document.documentElement;
    const next = root.dataset.theme === "light" ? "dark" : "light";
    root.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch { /* The active theme still works without storage. */ }
  }

  if (home) {
    return (
      <header className="reference-header print:hidden" onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          menuButton.current?.focus();
        }
      }}>
        <div className="reference-nav">
          <Link href="/#top" className="reference-logo" aria-label="Home">© Code by Raj</Link>
          <nav className="reference-desktop-nav" aria-label="Primary">
            {referenceLinks.map((label) => <Link key={label} href={`/#${label.toLowerCase()}`}>{label}</Link>)}
            <button type="button" className="reference-theme-button" aria-label="Toggle light and dark theme" onClick={toggleTheme}><ThemeIcon /></button>
          </nav>
        </div>
        <button type="button" className={`reference-theme-button reference-theme-floating ${pastHero || open ? "visible-theme" : ""}`} aria-label="Toggle light and dark theme" onClick={toggleTheme}><ThemeIcon /></button>
        <button type="button" className={`reference-menu-button ${pastHero || open ? "visible-menu" : ""}`} ref={menuButton} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="reference-menu" onClick={() => setOpen(!open)}>
          <i aria-hidden="true" /><i aria-hidden="true" />
        </button>
        <div className="reference-menu-shade" hidden={!open} onClick={() => { setOpen(false); menuButton.current?.focus(); }} />
        <aside className="reference-menu" id="reference-menu" hidden={!open}>
          <p>Navigation</p>
          <nav aria-label="Menu" ref={primaryNav}>
            {["Home", "Approach", ...links].map((label) => <Link key={label} href={`/#${label === "Home" ? "top" : label.toLowerCase()}`} onClick={() => setOpen(false)}>{label}</Link>)}
          </nav>
        </aside>
      </header>
    );
  }

  return (
    <header
      className="sticky top-0 z-20 border-b border-line bg-page/85 backdrop-blur-md print:hidden"
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          menuButton.current?.focus();
        }
      }}
    >
      <div className="wrap flex min-h-[60px] items-center justify-between gap-3">
        <Link href="/#top" onClick={() => setOpen(false)} className="shrink-0 font-display text-lg font-bold">
          Raj<span className="text-accent">.</span>Barmaiya
        </Link>
        <div className="flex items-center gap-2 md:gap-5">
          <nav
            ref={primaryNav}
            id="main-nav"
            aria-label="Primary"
            className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-full max-h-[calc(100dvh-60px)] flex-col overflow-auto border-b border-line bg-page px-4 py-2 text-[0.90625rem] text-muted md:static md:flex md:max-h-none md:flex-row md:items-center md:gap-4 md:overflow-visible md:border-0 md:bg-transparent md:p-0 lg:gap-[22px]`}
          >
            {links.map((label) => (
              <Link key={label} href={`/#${label.toLowerCase()}`} onClick={() => setOpen(false)} className="rounded-md px-2 py-2 hover:text-ink md:px-0">
                {label}
              </Link>
            ))}
          </nav>
          <Button variant="icon" type="button" aria-label="Toggle light and dark theme" onClick={toggleTheme}>
            <ThemeIcon />
          </Button>
          <Button variant="icon" ref={menuButton} type="button" aria-expanded={open} aria-controls="main-nav" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)} className="md:hidden">
            <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5 fill-none stroke-current stroke-2">
              <path d={open ? "m6 6 12 12M18 6 6 18" : "M4 6h16M4 12h16M4 18h16"} strokeLinecap="round" />
            </svg>
          </Button>
        </div>
      </div>
    </header>
  );
}
