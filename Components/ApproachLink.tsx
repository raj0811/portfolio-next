import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";

export default function ApproachLink({ id, title, color, children }: {
  id: string;
  title: string;
  color: string;
  children: ReactNode;
}) {
  return (
    <Link id={id} href={`/${id}`} aria-labelledby={`${id}-link-title`} aria-describedby={`${id}-link-description`} className="approach-link">
      <div className="approach-flip">
        <div className="row approach-front">{children}</div>
        <div className="approach-back" aria-hidden="true" style={{ "--approach-color": color } as CSSProperties}>
          <p>{title}</p>
          <span>Read my approach <span>↗</span></span>
        </div>
      </div>
    </Link>
  );
}
