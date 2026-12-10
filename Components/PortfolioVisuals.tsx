import type { Flow } from "@/app/portfolio-data";

export function Tags({ items, label = "Technologies" }: { items: string[]; label?: string }) {
  return (
    <ul className="tags flex flex-wrap gap-1.5" aria-label={label}>
      {items.map((item) => <li key={item} className="mtag rounded-full border border-line px-2.5 py-0.5 font-mono text-xs text-muted">{item}</li>)}
    </ul>
  );
}

export function DiagramCover({ flow, large = false, className }: { flow: Flow; large?: boolean; className?: string }) {
  const columnWidth = 300 / (Math.max(...flow.n.map((node) => node[2])) + 1);
  const rowHeight = 120 / (Math.max(...flow.n.map((node) => node[3])) + 1);
  const height = Math.min(34, rowHeight * 0.9) * 0.44;
  const positions = new Map(flow.n.map(([id, , column, row]) => [id, {
    x: (column + 0.5) * columnWidth,
    y: (row + 0.5) * rowHeight,
  }]));

  return (
    <div className={className ?? `cover ${large ? "h-36 sm:h-[200px]" : "h-[120px]"}`}>
      <svg viewBox="0 0 300 120" aria-hidden="true" className="block size-full">
        {flow.e.map(([from, to]) => {
          const start = positions.get(from)!;
          const end = positions.get(to)!;
          return <line key={`${from}-${to}`} x1={start.x} y1={start.y} x2={end.x} y2={end.y} className="stroke-muted/70 stroke-[0.6]" />;
        })}
        {flow.n.map(([id, , , , kind]) => {
          const position = positions.get(id)!;
          return <rect key={id} x={position.x - columnWidth * 0.3} y={position.y - height / 2} width={columnWidth * 0.6} height={height} rx="4" className={kind === "core" ? "fill-glow stroke-accent stroke-[0.8]" : "fill-surface stroke-line stroke-[0.8]"} />;
        })}
      </svg>
    </div>
  );
}
