"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const links = ["About", "Skills", "Experience", "Projects", "Education", "Contact"];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-color-scheme: light)");

    function syncTheme() {
      let saved: string | null = null;
      try {
        saved = localStorage.getItem("theme");
      } catch { /* Keep the system preference if storage is unavailable. */ }

      if (saved === "light" || saved === "dark") {
        document.documentElement.dataset.theme = saved;
      } else {
        const root = document.documentElement;
        root.dataset.theme = preference.matches ? "light" : "dark";
      }
    }

    syncTheme();
    preference.addEventListener("change", syncTheme);
    return () => preference.removeEventListener("change", syncTheme);
  }, []);

  function toggleTheme() {
    const root = document.documentElement;
    const next = root.dataset.theme === "light" ? "dark" : "light";
    root.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch { /* The active theme still works without storage. */ }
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
          <button type="button" aria-label="Toggle light and dark theme" onClick={toggleTheme} className="grid size-11 place-items-center rounded-full border border-line bg-surface hover:border-accent md:size-9">
            <span aria-hidden="true">◐</span>
          </button>
          <button ref={menuButton} type="button" aria-expanded={open} aria-controls="main-nav" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)} className="grid size-11 place-items-center rounded-full border border-line bg-surface hover:border-accent md:hidden">
            <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5 fill-none stroke-current stroke-2">
              <path d={open ? "m6 6 12 12M18 6 6 18" : "M4 6h16M4 12h16M4 18h16"} strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}
