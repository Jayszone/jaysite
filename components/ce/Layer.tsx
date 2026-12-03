"use client";
import "./ce.css";
import { useMemo, useState } from "react";
import { assess, getCase, STATUS_LABEL } from "@/lib/ce/engine";
import { SOURCES } from "@/lib/ce/data";

const ICON = { supported: "✓", insufficient: "○", conflicting: "⇄", not_supported: "✕", not_applicable: "–", unavailable: "?" } as const;
// Click a criterion to see which received documents it cites. Shows the factual trace, not model reasoning.
export default function Layer() {
  const c = getCase("SYN-001")!, snap = c.snapshots[1];
  const a = useMemo(() => assess(c, snap), [c, snap]);
  const [sel, setSel] = useState<string | null>("C4");
  const f = a.findings.find((x) => x.criterion_id === sel);
  const pro = new Set(f?.supporting_refs.map((r) => r.event_id)), con = new Set(f?.contrary_refs.map((r) => r.event_id));
  const cur = c.events.filter((e) => a.visible_event_ids.includes(e.event_id) && !c.events.some((x) => x.supersedes_id === e.event_id));
  return (
    <div>
      <p className="ce-flow" aria-label="Pipeline">{["Chart evidence", "Versioned time record", "Applicable policy version", "Cited findings", "Human review"].map((s) => <span key={s}>{s}</span>)}</p>
      <div className={`ce-lyr${sel ? " has-sel" : ""}`}>
        <div><p className="ce-lab" style={{ marginBottom: 8 }}>Received by Day 2 · {cur.length} source versions</p>
          <ul className="ce-srcs">{cur.map((e) => <li key={e.event_id} className={pro.has(e.event_id) ? "pro" : con.has(e.event_id) ? "con" : ""}><b>{SOURCES[e.source_id].title}{pro.has(e.event_id) ? " · supports" : con.has(e.event_id) ? " · contrary" : ""}</b><small>{e.supersedes_id ? "amended version · original kept" : `version ${e.version}`} · {SOURCES[e.source_id].author_role}</small></li>)}</ul></div>
        <div><p className="ce-lab" style={{ marginBottom: 8 }}>Criteria · select one</p>
          <ul className="ce-crit">{a.findings.map((x) => <li key={x.criterion_id}><button aria-pressed={sel === x.criterion_id} onClick={() => setSel(sel === x.criterion_id ? null : x.criterion_id)}><span><b>{x.criterion_id}</b> {x.criterion_text}</span><span className={`ce-st st-${x.status}`}><i aria-hidden="true">{ICON[x.status]}</i>{STATUS_LABEL[x.status]}</span></button></li>)}</ul>
          <p className="ce-hint" style={{ marginTop: 10 }} aria-live="polite">{f ? f.concise_rationale : "Select a criterion to highlight the documents behind it."}</p></div>
      </div>
    </div>
  );
}
