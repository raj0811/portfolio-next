"use client";

import { useEffect, useState } from "react";

const links = ["About", "Skills", "Experience", "Projects", "Education", "Contact"];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  useEffect(() => {
    let saved: "dark" | "light" = "dark";
    try {
      const stored = localStorage.getItem("theme");
      if (stored === "light" || stored === "dark") saved = stored;
    } catch { /* Theme storage can be unavailable in private browsing. */ }
    setTheme(saved);
    document.documentElement.dataset.theme = saved;
  }, []);

  function toggleTheme() {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch { /* Keep the in-memory choice. */ }
  }

  function closeMenu() { setOpen(false); }

  return (
    <header className="site-header">
      <div className="wrap nav-bar">
        <a className="logo" href="#top" onClick={closeMenu}>Raj<span>.</span>Barmaiya</a>
        <nav id="main-nav" aria-label="Main navigation" className={open ? "main-nav open" : "main-nav"}>
          <ul>{links.map((label) => <li key={label}><a href={`#${label.toLowerCase()}`} onClick={closeMenu}>{label}</a></li>)}</ul>
        </nav>
        <div className="nav-tools">
          <button className="icon-button" type="button" aria-label="Switch colour theme" onClick={toggleTheme}>{theme === "dark" ? "☼" : "◐"}</button>
          <button className="icon-button menu-button" type="button" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="main-nav" onClick={() => setOpen((value) => !value)}>{open ? "×" : "☰"}</button>
        </div>
      </div>
    </header>
  );
}
