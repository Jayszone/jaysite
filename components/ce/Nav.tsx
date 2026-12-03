import Link from "next/link";
const BASE = "/work/clinical-evidence-intelligence";
const ITEMS: [string, string, string][] = [["overview", "Overview", BASE], ["workspace", "Clinical workspace", `${BASE}/workspace`], ["deep-dive", "Research and technical deep dive", `${BASE}/deep-dive`]];
/** kind "story" is the editorial page header; "doc" is the document-style header used by the workspace and the deep dive. */
export default function CeNav({ current = "", kind = "story" }: { current?: string; kind?: "story" | "doc" }) {
  const doc = kind === "doc";
  return (
    <header className={doc ? "ce-nav" : "cs-nav"}>
      <Link href="/" className={doc ? "ce-lab" : "cs-note"} style={{ textDecoration: "none" }}>← Work</Link>
      <nav aria-label="Case study"><ul>{ITEMS.map(([k, l, h]) => <li key={k}><Link href={h} aria-current={current === k ? "page" : undefined}>{l}</Link></li>)}</ul></nav>
      {doc ? <span className="ce-chip">Independent concept · Synthetic data</span> : <span className="cs-note">Independent concept · synthetic data</span>}
    </header>
  );
}
