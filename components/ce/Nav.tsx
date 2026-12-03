import Link from "next/link";
const BASE = "/work/clinical-evidence-intelligence";
const ITEMS: [string, string][] = [["overview", "Overview"], ["workspace", "Live demo"], ["evaluation", "Evaluation"], ["methodology", "Methodology"]];
export default function CeNav({ current }: { current: string }) {
  return (
    <header className="ce-nav">
      <Link href="/" className="ce-lab" style={{ textDecoration: "none" }}>← Work</Link>
      <nav aria-label="Case study"><ul>{ITEMS.map(([k, l]) => <li key={k}><Link href={k === "overview" ? BASE : `${BASE}/${k}`} aria-current={current === k ? "page" : undefined}>{l}</Link></li>)}</ul></nav>
      <span className="ce-chip">Independent concept · Synthetic data</span>
    </header>
  );
}
