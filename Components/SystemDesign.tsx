"use client";

import { useId, useState } from "react";
import type { Flow, Schema } from "@/app/portfolio-data";

const nodeWidth = 156;
const nodeHeight = 48;
const columnWidth = 190;
const rowHeight = 92;

function Flowchart({ flow }: { flow: Flow }) {
  const arrow = useId();
  const [selected, setSelected] = useState("");
  const nodes = flow.n.map(([id, label, column, row, kind, description]) => ({
    id, label, column, row, kind, description,
    x: column * columnWidth + 16,
    y: row * rowHeight + 14,
  }));
  const nodeLookup = new Map(nodes.map((node) => [node.id, node]));
  const active = nodeLookup.get(selected);
  const width = (Math.max(...nodes.map(({ column }) => column)) + 1) * columnWidth;
  const height = (Math.max(...nodes.map(({ row }) => row)) + 1) * rowHeight;

  return (
    <>
      <div className="diagram-scroll" tabIndex={0} role="region" aria-label="Scrollable system flowchart">
        <svg viewBox={`0 0 ${width} ${height}`} style={{ minWidth: width }} className="block w-full" role="group" aria-label="System design flowchart">
          <defs>
            <marker id={arrow} markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
              <path className="fill-muted" d="M0 0L8 4L0 8Z" />
            </marker>
          </defs>
          {flow.e.map(([from, to, label]) => {
            const start = nodeLookup.get(from)!;
            const end = nodeLookup.get(to)!;
            let path: string;
            let labelX: number;
            let labelY: number;

            if (start.row === end.row) {
              const right = end.column > start.column;
              const x1 = start.x + (right ? nodeWidth : 0);
              const x2 = end.x + (right ? 0 : nodeWidth);
              const y = start.y + nodeHeight / 2;
              path = `M${x1} ${y}H${x2}`;
              labelX = (x1 + x2) / 2;
              labelY = y - 6;
            } else {
              const down = end.row > start.row;
              const y1 = start.y + (down ? nodeHeight : 0);
              const y2 = end.y + (down ? 0 : nodeHeight);
              const x1 = start.x + nodeWidth / 2;
              const x2 = end.x + nodeWidth / 2;
              const middle = (y1 + y2) / 2;
              path = `M${x1} ${y1}V${middle}H${x2}V${y2}`;
              labelX = (x1 + x2) / 2;
              labelY = middle - 5;
            }

            return (
              <g key={`${from}-${to}`} aria-hidden="true">
                <path d={path} markerEnd={`url(#${arrow})`} strokeDasharray="5 4" className="fill-none stroke-muted stroke-[1.3]" />
                {label && <text x={labelX} y={labelY} textAnchor="middle" className="fill-muted text-[10px]">{label}</text>}
              </g>
            );
          })}
          {nodes.map(({ id, label, kind, x, y }) => (
            <g
              key={id}
              role="button"
              aria-label={label}
              aria-pressed={selected === id}
              tabIndex={0}
              className="group cursor-pointer outline-none"
              onClick={() => setSelected(id)}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  setSelected(id);
                }
              }}
            >
              <rect x={x} y={y} width={nodeWidth} height={nodeHeight} rx="10" strokeDasharray={kind === "ext" ? "4 3" : undefined} className={`stroke-[1.2] group-hover:fill-raised group-hover:stroke-accent group-focus-visible:stroke-accent group-focus-visible:stroke-2 ${selected === id ? "fill-raised stroke-accent" : kind === "core" ? "fill-surface stroke-accent" : "fill-surface stroke-line"}`} />
              <text x={x + nodeWidth / 2} y={y + nodeHeight / 2 + 4} textAnchor="middle" className="fill-ink text-xs font-medium">{label}</text>
            </g>
          ))}
        </svg>
      </div>
      <p aria-live="polite" className="mt-3 min-h-12 rounded-xl bg-raised px-4 py-3 text-sm text-muted">
        {active ? <><strong className="text-ink">{active.label}.</strong> {active.description}</> : "Select a node to see what it does."}
      </p>
    </>
  );
}

function SchemaDiagram({ schema }: { schema: Schema }) {
  const tableWidth = 186;
  const headerHeight = 30;
  const fieldHeight = 22;
  const tables = schema.t.map(({ n: name, x, y, f: fields }) => ({
    name, x, y, fields, height: headerHeight + fields.length * fieldHeight,
  }));
  const lookup = new Map(tables.map((table) => [table.name, table]));
  const width = Math.max(...tables.map(({ x }) => x + tableWidth + 10));
  const height = Math.max(...tables.map(({ y, height }) => y + height + 10));

  return (
    <div className="diagram-scroll" role="region" aria-label="Scrollable schema diagram" tabIndex={0}>
      <svg viewBox={`0 0 ${width} ${height}`} style={{ minWidth: width }} className="block w-full" role="img" aria-label="Database tables and relationships">
        {schema.r.map(([from, to, cardinality]) => {
          const start = lookup.get(from)!;
          const end = lookup.get(to)!;
          let x1: number;
          let y1: number;
          let x2: number;
          let y2: number;

          if (Math.abs(start.x - end.x) > tableWidth) {
            const right = end.x > start.x;
            x1 = start.x + (right ? tableWidth : 0);
            x2 = end.x + (right ? 0 : tableWidth);
            y1 = start.y + start.height / 2;
            y2 = end.y + end.height / 2;
          } else {
            const down = end.y > start.y;
            x1 = start.x + tableWidth / 2;
            x2 = end.x + tableWidth / 2;
            y1 = start.y + (down ? start.height : 0);
            y2 = end.y + (down ? 0 : end.height);
          }

          return <line key={`${from}-${to}`} x1={x1} y1={y1} x2={x2} y2={y2} className="stroke-violet/80" aria-label={`${from} to ${to}, ${cardinality}`} />;
        })}
        {tables.map(({ name, x, y, height, fields }) => (
          <g key={name}>
            <rect x={x} y={y} width={tableWidth} height={height} rx="9" className="fill-surface stroke-line" />
            <rect x={x} y={y} width={tableWidth} height={headerHeight} rx="9" className="fill-raised" />
            <text x={x + 12} y={y + 20} className="fill-accent font-display text-xs font-semibold">{name}</text>
            {fields.map((field, index) => {
              const [name, key] = field.split("|");
              const baseline = y + headerHeight + index * fieldHeight + 15;
              return (
                <g key={field} className="font-mono text-[11px]">
                  <text x={x + 12} y={baseline} className="fill-ink">{name}</text>
                  {key && <text x={x + tableWidth - 10} y={baseline} textAnchor="end" className="fill-violet">{key}</text>}
                </g>
              );
            })}
          </g>
        ))}
      </svg>
      <ul className="flex flex-wrap gap-2 px-3 pb-3 pt-1.5 text-xs text-muted" aria-label="Table relationships">
        {schema.r.map(([from, to, cardinality]) => (
          <li key={`${from}-${to}`} className="rounded-full border border-line px-2.5 py-1 font-mono">{from} to {to} · {cardinality}</li>
        ))}
      </ul>
    </div>
  );
}

export default function SystemDesign({ flow, schema, note }: { flow: Flow; schema?: Schema; note?: string }) {
  const [showSchema, setShowSchema] = useState(false);
  return (
    <section aria-labelledby="system-design" className="mt-9">
      <h2 id="system-design" className="mb-3.5 text-[1.375rem]">System design</h2>
      <div className="rounded-2xl border border-line bg-surface p-3 sm:p-[18px]">
        {schema && (
          <div className="mb-3.5 flex flex-wrap gap-2" role="group" aria-label="Diagram view">
            {[false, true].map((option) => (
              <button key={String(option)} type="button" aria-pressed={option === showSchema} onClick={() => setShowSchema(option)} className="min-h-11 rounded-full border border-line px-3.5 text-sm font-medium text-muted aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-page">
                {option ? "Schema relations" : "Flowchart"}
              </button>
            ))}
          </div>
        )}
        <div hidden={showSchema}><Flowchart flow={flow} /></div>
        {schema && showSchema && <SchemaDiagram schema={schema} />}
        {note && <p className="mt-3 text-sm text-muted">{note}</p>}
      </div>
    </section>
  );
}
