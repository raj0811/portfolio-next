"use client";

import { motion, useReducedMotion } from "motion/react";

// React Bits Blur Text, adapted to a brief, one-time word reveal.
export default function BlurText({ text, className }: { text: string; className?: string }) {
  const reduced = useReducedMotion();
  return (
    <p className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {text.split(" ").map((word, index) => (
          <motion.span
            key={word}
            className="inline-block"
            initial={false}
            whileInView={reduced === false ? { filter: ["blur(5px)", "blur(2px)", "blur(0px)"], y: [6, -1, 0] } : undefined}
            viewport={{ once: true }}
            transition={{ duration: .6, delay: index * .075, ease: "easeOut" }}
          >{index > 0 ? "\u00a0" : ""}{word}</motion.span>
        ))}
      </span>
    </p>
  );
}
