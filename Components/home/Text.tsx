import { Fragment } from "react";
import type { Segment } from "@/app/portfolio-data";

/** Renders styled text runs from content data (no HTML strings in data). */
export default function Text({ segments, serifTag = "span" }: { segments: Segment[]; serifTag?: "span" | "em" }) {
  return segments.map(([text, style], index) => {
    if (style === "bold") return <b key={index}>{text}</b>;
    if (style === "outline") return <span key={index} className="outline">{text}</span>;
    if (style === "serif") return serifTag === "em" ? <em key={index}>{text}</em> : <span key={index} className="serif">{text}</span>;
    return <Fragment key={index}>{text}</Fragment>;
  });
}

/**
 * Word-split heading text for the masked rise-in: every word sits in an overflow-hidden
 * wrapper, staggered 50 ms apart across the whole title.
 */
export function SplitText({ segments }: { segments: Segment[] }) {
  let word = 0;
  const words = (text: string) => text.split(/(\s+)/).map((token, index) => {
    if (!token) return null;
    if (token.includes("\n")) return <br key={index} />;
    if (/^\s+$/.test(token)) return <Fragment key={index}>{token}</Fragment>;
    const delay = `${(word++ * 0.05).toFixed(2)}s`;
    return <span key={index} className="w"><span style={{ transitionDelay: delay }}>{token}</span></span>;
  });
  return segments.map(([text, style], index) =>
    style ? <span key={index} className={style === "bold" ? undefined : style}>{words(text)}</span> : <Fragment key={index}>{words(text)}</Fragment>,
  );
}
