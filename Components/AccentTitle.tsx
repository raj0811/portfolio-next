/** Renders a title with its last word set in the italic accent face, e.g. "Sprint <em>Board</em>". */
export default function AccentTitle({ text }: { text: string }) {
  const cut = text.lastIndexOf(" ");
  if (cut < 0) return <em className="accent-word">{text}</em>;
  return <>{text.slice(0, cut + 1)}<em className="accent-word">{text.slice(cut + 1)}</em></>;
}
