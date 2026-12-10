"use client";

import { useId, useState, type ReactNode } from "react";

export default function StatFlipCard({ title, label, details, icon }: {
  title: string;
  label: string;
  details: string;
  icon: ReactNode;
}) {
  const [flipped, setFlipped] = useState(false);
  const descriptionId = useId();

  return (
    <li className="stat-item">
      <button type="button" className="stat-card" aria-label={`${title} ${label}`} aria-describedby={descriptionId}
        aria-pressed={flipped} onClick={() => setFlipped(!flipped)}>
        <span className="stat-flip">
          <span className="stat-front" aria-hidden="true">
            <b className="stat-value">{title}</b>
            <span className="stat-label">{label}</span>
          </span>
          <span className="stat-back">
            {icon}
            <span id={descriptionId}>{details}</span>
          </span>
        </span>
      </button>
    </li>
  );
}
