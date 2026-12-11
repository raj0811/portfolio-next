"use client";

import { useEffect, useState } from "react";

// Intro greeting, as in the reference: "Hello" → greetings in other languages → slides up.
const words: [word: string, lang: string][] = [
  ["Hello", "en"],
  ["नमस्ते", "hi"],
  ["Bonjour", "fr"],
  ["Hola", "es"],
  ["Ciao", "it"],
  ["Olá", "pt"],
  ["こんにちは", "ja"],
  ["Hallå", "sv"],
  ["Guten Tag", "de"],
];

// Plays once per full page load (refresh / first visit), not on client-side navigation back home.
let played = false;

/** True once the greeting has played in this page load (it is skipped on client-side returns). */
export const helloPlayed = () => played;

/** `onReveal` fires as the greeting starts sliding away, so the page underneath can animate in. */
export default function HelloLoader({ onReveal }: { onReveal?: () => void }) {
  const [visible, setVisible] = useState(() => !played);
  const [index, setIndex] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!visible || done) return;
    played = true;
    let current = index;
    let timer = window.setTimeout(function tick() {
      current++;
      if (current < words.length) {
        setIndex(current);
        timer = window.setTimeout(tick, current === 1 ? 500 : 140);
      } else {
        setDone(true);
      }
    }, current === 0 ? 700 : 140);
    return () => window.clearTimeout(timer);
    // `index` only seeds a resumed sequence (e.g. route hidden/shown mid-intro)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visible, done]);

  // Unmount after the slide-up. A timer rather than `transitionend`: if the page is hidden
  // mid-slide (route preserved by <Activity>) the transition never ends; the timer restarts on show.
  useEffect(() => {
    if (!done) return;
    onReveal?.();
    const timer = window.setTimeout(() => setVisible(false), 950);
    return () => window.clearTimeout(timer);
  }, [done, onReveal]);

  if (!visible) return null;
  const [word, lang] = words[index];

  return (
    <div className={`hello-loader${done ? " done" : ""}`} aria-hidden="true">
      <p lang={lang}>{word}</p>
    </div>
  );
}
