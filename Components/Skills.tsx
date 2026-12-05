"use client";

import { useState, type CSSProperties } from "react";
import { skillGroups, skills } from "@/app/portfolio-data";

export default function Skills() {
  const [pinned, setPinned] = useState("");
  const [preview, setPreview] = useState("");
  const [selected, setSelected] = useState("");
  const active = preview || pinned;

  return (
    <section id="skills" className="portfolio-section">
      <div className="wrap">
        <div className="section-heading">
          <h2 className="section-title">Skills</h2>
          <span className="font-mono text-[0.8125rem] text-muted">Select a group to highlight its skills</span>
        </div>
        <div className="mb-7 flex flex-wrap gap-2.5" aria-label="Skill groups">
          {skillGroups.map((group) => (
            <button
              key={group}
              type="button"
              aria-pressed={pinned === group}
              onPointerEnter={(event) => { if (event.pointerType === "mouse") setPreview(group); }}
              onPointerLeave={() => setPreview("")}
              onClick={() => {
                setPinned(pinned === group ? "" : group);
                setPreview("");
              }}
              className={`min-h-11 rounded-xl border px-4 text-[0.9375rem] font-medium transition motion-safe:hover:-translate-y-0.5 ${active === group ? "border-transparent bg-linear-[100deg] from-[#4f46e5] to-[#a21caf] text-white" : "border-line bg-surface hover:border-accent"}`}
            >
              {group}
            </button>
          ))}
        </div>
        <ul className="grid grid-cols-2 gap-x-2 gap-y-1.5 sm:grid-cols-[repeat(auto-fill,minmax(200px,1fr))] sm:gap-x-[18px]">
          {skills.map(([name, icon, color, groups]) => {
            const highlighted = Boolean(active) && groups.includes(active);
            return (
              <li key={name} className="min-w-0">
                <button
                  type="button"
                  aria-pressed={selected === name}
                  onClick={() => setSelected(selected === name ? "" : name)}
                  style={{ "--skill-color": color } as CSSProperties}
                  className={`group flex min-h-12 w-full items-center gap-2 rounded-md px-1 py-2 text-left text-sm leading-snug font-medium transition hover:bg-raised focus-visible:bg-raised aria-pressed:bg-raised sm:gap-3 sm:text-base ${highlighted ? "text-ink" : "text-muted"}`}
                >
                  <span className={`grid size-[30px] shrink-0 place-items-center rounded-lg border transition group-hover:border-(--skill-color) group-focus-visible:border-(--skill-color) group-aria-pressed:border-(--skill-color) ${highlighted ? "border-ink" : "border-line"}`}>
                    <svg aria-hidden="true" className="size-[18px] fill-none stroke-current stroke-[1.6] group-hover:text-(--skill-color) group-focus-visible:text-(--skill-color) group-aria-pressed:text-(--skill-color)" strokeLinecap="round" strokeLinejoin="round">
                      <use href={`/skill-icons.svg#${icon}`} />
                    </svg>
                  </span>
                  <span className={`min-w-0 border-b-2 wrap-anywhere ${highlighted ? "border-current" : "border-transparent"}`}>{name}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
