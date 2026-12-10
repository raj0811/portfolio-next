"use client";

import { useState, type CSSProperties } from "react";
import { skillGroups, skills } from "@/app/portfolio-data";

export default function Skills() {
  const [pinned, setPinned] = useState("");
  const [preview, setPreview] = useState("");
  const [selected, setSelected] = useState("");
  const active = preview || pinned;

  return (
    <section id="skills" className="og-sec">
      <div className="og-wrap">
        <div className="og-head">
          <h2 className="og-h2">Skills</h2>
          <span className="og-hint">Select a group to highlight its skills</span>
        </div>
        <div className="og-tabs" aria-label="Skill groups">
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
              className={`og-tab ${active === group ? "on" : ""}`}
            >
              {group}
            </button>
          ))}
        </div>
        <ul className="og-skills">
          {skills.map(([name, icon, color, groups]) => {
            const highlighted = Boolean(active) && groups.includes(active);
            return (
              <li key={name} className="min-w-0">
                <button
                  type="button"
                  aria-pressed={selected === name}
                  onClick={() => setSelected(selected === name ? "" : name)}
                  style={{ "--skill-color": color } as CSSProperties}
                  className={`og-skill group w-full text-left ${highlighted || selected === name ? "hl" : ""}`}
                >
                  <span className="ic">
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
