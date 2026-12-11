"use client";
import "./story.css";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { answer, assess, buildSnapshot, delta, getCase, STATUS_LABEL } from "@/lib/ce/engine";
import { POLICIES, SOURCES } from "@/lib/ce/data";
import type { EvidenceRef, Status } from "@/lib/ce/types";

// Section 4: one synthetic patient, three stages. Timeline, evidence and assistant. Everything shown is computed by the
// scripted engine from the synthetic record. The stages play once on their own, and stop as soon as the visitor takes over.
const STAGES = ["Admission", "Concurrent review", "Physician advisor review"] as const;
const SNAP = ["S1", "S2", "S3"];
const NOW = ["Admitted with pneumonia. One requirement has no evidence yet.", "New notes arrived. Two findings changed since the last review.", "The evidence has changed over three days. The advisor decides."];
const ASK: string[][] = [["What remains undocumented?", "Is this policy applicable at the selected time?"], ["What changed since the previous review?", "Show conflicting findings", "What remains undocumented?"], ["Show conflicting findings", "Which source supports this finding?", "Is this policy applicable at the selected time?"]];
const MARK: Record<Status, string> = { supported: "✓", insufficient: "○", conflicting: "⇄", not_supported: "✕", not_applicable: "–", unavailable: "?" };
const when = (s: string) => new Date(s).toLocaleString("en-US", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit", hour12: false, timeZone: "UTC" });
const reduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
type Note = { kind: "challenged" | "amended"; text: string };

export default function Experience() {
  const c = getCase("SYN-001")!;
  const [stage, setStage] = useState(0);
  const [open, setOpen] = useState<string | null>(null);
  const [src, setSrc] = useState<EvidenceRef | null>(null);
  const [notes, setNotes] = useState<Record<string, Note>>({});
  const [compose, setCompose] = useState<{ id: string; kind: Note["kind"] } | null>(null);
  const [draft, setDraft] = useState("");
  const [done, setDone] = useState(false);
  const [chat, setChat] = useState<{ q: string; text: string; scope: string }[]>([]);
  const [free, setFree] = useState("");
  const root = useRef<HTMLDivElement>(null), auto = useRef(true), started = useRef(false), timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  const snaps = useMemo(() => SNAP.map((id) => { const s = c.snapshots.find((x) => x.snapshot_id === id)!; return { s, a: assess(c, s), b: buildSnapshot(c, s) }; }), [c]);
  const cur = snaps[stage], prev = stage ? snaps[stage - 1] : null;
  const d = useMemo(() => delta(prev?.a ?? null, cur.a, c), [prev, cur, c]);
  const changedIds = new Set(d.changes.map((x) => x.criterion_id));
  const rows = stage === 1 ? cur.a.findings.filter((f) => changedIds.has(f.criterion_id)) : cur.a.findings;
  const unchanged = stage === 1 ? cur.a.findings.filter((f) => !changedIds.has(f.criterion_id)) : [];
  const timeline = cur.b.current.slice().sort((a, b) => a.event_at.localeCompare(b.event_at));
  const prevIds = new Set(prev?.a.visible_event_ids ?? []);
  const policy = POLICIES.find((p) => p.policy_id === cur.a.policy_id && p.version === cur.a.policy_version);

  const clear = () => { timers.current.forEach(clearTimeout); timers.current = []; };
  const go = (n: number) => { setStage(n); setOpen(null); setSrc(null); setCompose(null); setChat([]); setDone(false); };
  const take = (n?: number) => { auto.current = false; clear(); if (n !== undefined) go(n); };
  const outer = useRef<HTMLDivElement>(null), stageRef = useRef(0), [scr, setScr] = useState(false);
  stageRef.current = stage;
  useEffect(() => {
    if (reduced()) { go(1); return; }
    const can = () => window.innerWidth >= 900 && window.innerHeight >= 600;
    setScr(can());
    let raf = 0;
    const tick = () => {
      raf = 0;
      if (!auto.current || !outer.current || !root.current || !can()) return;
      const r = outer.current.getBoundingClientRect();
      const span = Math.max(1, outer.current.offsetHeight - root.current.offsetHeight);
      const p = Math.max(0, Math.min(1, (72 - r.top) / span));
      const n = p < 0.34 ? 0 : p < 0.67 ? 1 : 2;
      if (n !== stageRef.current) go(n);
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(tick); };
    window.addEventListener("scroll", on, { passive: true }); window.addEventListener("resize", () => { setScr(can()); on(); });
    on();
    return () => { window.removeEventListener("scroll", on); if (raf) cancelAnimationFrame(raf); clear(); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const ask = (q: string) => { if (!q.trim()) return; take(); const r = answer(q, cur.a, prev?.a ?? null, c, open); setChat((m) => [...m, { q, text: r.text, scope: r.scope }]); setFree(""); };
  const save = () => { if (!compose || !draft.trim()) return; setNotes((n) => ({ ...n, [compose.id]: { kind: compose.kind, text: draft.trim() } })); setCompose(null); setDraft(""); };

  const Row = ({ f }: { f: (typeof rows)[number] }) => {
    const isOpen = open === f.criterion_id, note = notes[f.criterion_id];
    return (
      <li className={changedIds.has(f.criterion_id) ? "is-chg" : ""}>
        <button aria-expanded={isOpen} onClick={() => { take(); setOpen(isOpen ? null : f.criterion_id); setSrc(null); }}>
          <span>{f.criterion_text}{note && <em style={{ display: "block", fontStyle: "normal", fontSize: 12, color: "var(--ort)" }}>Reviewer {note.kind}: {note.text}</em>}</span>
          <span className={`cs-st ${f.status}`}><i aria-hidden="true" style={{ fontStyle: "normal" }}>{MARK[f.status]}</i>{STATUS_LABEL[f.status]}</span>
        </button>
        {isOpen && (
          <div className="cs-ev">
            <p>{f.concise_rationale}{f.uncertainty_reason ? ` ${f.uncertainty_reason}` : ""}</p>
            {[...f.supporting_refs.map((r) => ({ r, con: false })), ...f.contrary_refs.map((r) => ({ r, con: true }))].map(({ r, con }, i) => (
              <button key={i} className={`cs-cite${con ? " con" : ""}`} onClick={() => { take(); setSrc(src?.event_id === r.event_id && src.start_offset === r.start_offset ? null : r); }}>
                <b>{con ? "Contradicts" : "Supports"} · {SOURCES[r.source_id].title}, v{r.version}</b><span>“{r.exact_quote}”</span>
              </button>
            ))}
            {src && [...f.supporting_refs, ...f.contrary_refs].includes(src) && (() => { const ev = c.events.find((e) => e.event_id === src.event_id)!; return <p className="cs-src"><small>Original source · {SOURCES[src.source_id].author_role} · recorded {when(ev.recorded_at)}</small>{ev.text.slice(0, src.start_offset)}<mark>{ev.text.slice(src.start_offset, src.end_offset)}</mark>{ev.text.slice(src.end_offset)}</p>; })()}
            {stage === 2 && !done && (compose?.id === f.criterion_id ? (
              <div><label className="sr-only" htmlFor="cs-why">Rationale</label><textarea id="cs-why" rows={2} value={draft} onChange={(e) => setDraft(e.target.value)} placeholder={`Why do you ${compose.kind === "challenged" ? "challenge" : "amend"} this finding?`} style={{ width: "100%", border: "1px solid var(--bd)", borderRadius: 8, padding: 8, font: "inherit" }} />
                <div className="cs-actions"><button className="pri" onClick={save} disabled={!draft.trim()}>Save {compose.kind === "challenged" ? "challenge" : "amendment"}</button><button onClick={() => { setCompose(null); setDraft(""); }}>Cancel</button></div></div>
            ) : <div className="cs-actions"><button onClick={() => { setCompose({ id: f.criterion_id, kind: "challenged" }); setDraft(""); }}>Challenge this finding</button><button onClick={() => { setCompose({ id: f.criterion_id, kind: "amended" }); setDraft(""); }}>Amend with rationale</button></div>)}
          </div>
        )}
      </li>
    );
  };

  return (
    <div ref={outer} className={`cs-scr${scr ? " is-on" : ""}`}>
    <div ref={root} className="cs-xp">
      <div className="cs-xp-top">
        <div className="cs-seg" role="group" aria-label="Stage of the patient journey">{STAGES.map((s, i) => <button key={s} aria-pressed={stage === i} onClick={() => take(i)}>{s}</button>)}</div>
        <span className="cs-sim">Scripted simulation · synthetic patient · no model call</span>
      </div>
      <div className="cs-prog" aria-hidden="true">{STAGES.map((_, i) => <i key={i} className={i <= stage ? "on" : ""} />)}</div>
      <div className="cs-ov" aria-label="Object view header"><b>Object view</b><span>Patient {c.case_id}</span><span>Encounter: {c.label}</span><span>Policy {cur.a.policy_id} {cur.a.policy_version}</span><span>Snapshot {cur.s.snapshot_id}, as of {when(cur.s.as_of)} UTC</span><span>{timeline.length} linked documents</span></div>
      <div className="cs-xp-grid">
        <div className="cs-tl"><h3>Linked documents</h3>
          <ol>{timeline.map((e) => <li key={e.event_id + e.version} className={`${prevIds.has(e.event_id) || (e.supersedes_id && prevIds.has(e.supersedes_id)) ? "" : "is-new"}${e.supersedes_id ? " is-amend" : ""}`}>{SOURCES[e.source_id].title}{!(prevIds.has(e.event_id)) && prev && !e.supersedes_id && <span className="nw">new</span>}{e.supersedes_id && <span className="nw">amended</span>}<small>{when(e.event_at)}</small></li>)}</ol>
        </div>
        <div className="cs-main"><h3>Findings</h3>
          <p className="cs-now">{NOW[stage]}</p>
          {stage === 0 && cur.a.missing_information.length > 0 && <div className="cs-chg"><b>Clarification suggested</b><ul><li>Ask the attending whether the expected duration of hospital care is documented. Nothing received so far says.</li></ul></div>}
          {stage === 1 && <div className="cs-chg"><b>What changed since the first review</b><ul><li>New: {d.newEvents.map((e) => SOURCES[e.source_id].document_type.toLowerCase() + (e.supersedes_id ? " (amended, earlier version kept)" : "")).join(", ")}</li>{d.changes.map((x) => <li key={x.criterion_id}>{x.text}: {STATUS_LABEL[x.from].toLowerCase()} → {STATUS_LABEL[x.to].toLowerCase()}</li>)}</ul></div>}
          <ul className="cs-crit">{rows.map((f) => <Row key={f.criterion_id} f={f} />)}</ul>
          {unchanged.length > 0 && <details className="cs-quiet"><summary>{unchanged.length} findings unchanged</summary><ul className="cs-crit" style={{ marginTop: 8 }}>{unchanged.map((f) => <Row key={f.criterion_id} f={f} />)}</ul></details>}
          {stage === 2 && (done ? <div className="cs-done" role="status"><b>Human-reviewed assessment recorded (simulated).</b> {cur.a.findings.length} findings reviewed, {Object.keys(notes).length} with reviewer notes. The oxygen records remain flagged as conflicting for the record. Nothing was sent to any system.</div> : <div className="cs-actions"><button className="pri" onClick={() => { take(); setDone(true); }}>Complete review</button><span className="cs-quiet" style={{ margin: 0, alignSelf: "center" }}>Open a finding to inspect its sources, challenge it or amend it.</span></div>)}
          {stage < 2 && <p className="cs-quiet">Select a finding to see exactly which passages it rests on.</p>}
        </div>
        <div className="cs-ask"><h3>Actions on this object</h3>
          <ul className="cs-acts"><li>Acknowledge finding<em>nurse</em></li><li>Request clarification<em>nurse → attending</em></li><li>Challenge or amend<em>physician advisor</em></li><li>Escalate to advisor<em>proposed</em></li></ul>
          <h3 style={{ marginTop: 18 }}>Ask about this record</h3>
          <div className="cs-q">{ASK[stage].map((q) => <button key={q} onClick={() => ask(q)}>{q}</button>)}</div>
          {chat.length > 0 && <div aria-live="polite" style={{ display: "grid", gap: 8 }}>{chat.slice(-2).map((m, i) => <div className="cs-a" key={i}><p>{m.q}</p><p>{m.text}</p><small>{m.scope}</small></div>)}</div>}
          <form onSubmit={(e) => { e.preventDefault(); ask(free); }} style={{ display: "flex", gap: 6 }}><label style={{ flex: 1 }}><span className="sr-only">Ask a question</span><input value={free} onChange={(e) => setFree(e.target.value)} placeholder="Ask about this snapshot" style={{ width: "100%", border: "1px solid var(--bd)", borderRadius: 8, padding: "8px 10px", font: "inherit", background: "#fff" }} /></label><button style={{ background: "var(--ink)", color: "#fff", borderRadius: 8, padding: "0 14px", fontWeight: 600 }}>Ask</button></form>
          <details className="cs-pol"><summary>Applicable policy</summary><p>{policy ? `${policy.policy_id} ${policy.version}, effective ${policy.effective_from}, matched to the admission date. A synthetic fixture with simplified criteria. Public Medicare inpatient admission requirements are context only, not encoded.` : "No policy resolved."}</p></details>
        </div>
      </div>
    </div>
    </div>
  );
}
