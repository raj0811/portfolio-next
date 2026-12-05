"use client";

export default function PrintResume() {
  return <button type="button" onClick={() => window.print()} className="action">Print or save as PDF</button>;
}
