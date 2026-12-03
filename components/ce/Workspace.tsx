"use client";
import "./ce.css";
import { useEffect, useMemo, useRef, useState } from "react";
import { CASES, MODE_LABEL, STATUS_LABEL, SUGGESTED, answer, assess, briefMarkdown, delta, getCase, validate } from "@/lib/ce/engine";
import { SOURCES, POLICIES } from "@/lib/ce/data";
import type { AuditEvent, EvidenceRef, ReviewAction, Status } from "@/lib/ce/types";

const ICON: Record<Status, string> = { supported: "✓", insufficient: "○", conflicting: "⇄", not_supported: "✕", not_applicable: "–", unavailable: "?" };
const ROLES = ["Utilization review nurse", "Physician advisor", "Attending clinician"] as const;
const ACTIONS: { id: ReviewAction["action"]; label: string }[] = [{ id: "acknowledge", label: "Acknowledge" }, { id: "request_clarification", label: "Request clarification" }, { id: "amend", label: "Amend with rationale" }, { id: "mark_reviewed", label: "Mark reviewed" }];
const reduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const fmt = (s: string) => s.replace("T", " ").slice(0, 16);
type Msg = { q: string; text: string; refs: EvidenceRef[]; scope: string };

export default function Workspace({ embedded = false }: { embedded?: boolean }) {
  const [caseId, setCaseId] = useState("SYN-001");
  const [snapId, setSnapId] = useState("S1");
  const [filter, setFilter] = useState<"all" | "unresolved" | "reviewed">("all");
  const [search, setSearch] = useState("");
  const [sel, setSel] = useState<string | null>(null);
  const [ref, setRef] = useState<EvidenceRef | null>(null);
  const [tab, setTab] = useState<"queue" | "review" | "inspect">("review");
  const [side, setSide] = useState<"source" | "assistant" | "audit">("source");
  const [busy, setBusy] = useState(false);
  const [role, setRole] = useState<(typeof ROLES)[number]>(ROLES[0]);
  const [act, setAct] = useState<ReviewAction["action"]>("acknowledge");
  const [why, setWhy] = useState("");
  const [actions, setActions] = useState<ReviewAction[]>([]);
  const [audit, setAudit] = useState<AuditEvent[]>([]);
  const [chat, setChat] = useState<Msg[]>([]);
  const [free, setFree] = useState("");
  const [toast, setToast] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const c = getCase(caseId)!;
  const snap = c.snapshots.find((s) => s.snapshot_id === snapId) ?? c.snapshots[0];
  const a = useMemo(() => assess(c, snap), [c, snap]);
  const prev = useMemo(() => { const i = c.snapshots.indexOf(snap); return i > 0 ? assess(c, c.snapshots[i - 1]) : null; }, [c, snap]);
  const issues = useMemo(() => validate(a, c, snap), [a, c, snap]);
  const d = useMemo(() => delta(prev, a, c), [prev, a, c]);
  const caseActions = actions.filter((x) => a.case_id === c.case_id && x.assessment_id.startsWith(`A-${c.case_id}`));
  const finding = a.findings.find((f) => f.criterion_id === sel) ?? null;

  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    const cs = p.get("case"), sn = p.get("snap");
    if (cs && getCase(cs)) { setCaseId(cs); if (sn && getCase(cs)!.snapshots.some((s) => s.snapshot_id === sn)) setSnapId(sn); }
    try { const saved = JSON.parse(sessionStorage.getItem("ce-state") || "null"); if (saved) { setActions(saved.actions ?? []); setAudit(saved.audit ?? []); } } catch {}
  }, []);
  useEffect(() => { try { sessionStorage.setItem("ce-state", JSON.stringify({ actions, audit })); } catch {} }, [actions, audit]);
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);

  const log = (action: string, object_id: string) => setAudit((x) => [{ event_id: `AU-${x.length + 1}`, correlation_id: `REQ-${Date.now().toString(36)}`, actor: role, action, object_id, timestamp: new Date().toISOString() }, ...x]);
  const pickCase = (id: string) => { setCaseId(id); setSnapId(getCase(id)!.snapshots[0].snapshot_id); setSel(null); setRef(null); setChat([]); setTab("review"); run(); log("open_case", id); };
  const run = () => { if (timer.current) clearTimeout(timer.current); if (reduced()) { setBusy(false); return; } setBusy(true); timer.current = setTimeout(() => setBusy(false), 450); };
  const pickSnap = (id: string) => { setSnapId(id); setSel(null); setRef(null); setChat([]); run(); log("select_snapshot", `${caseId}/${id}`); };
  const open = (r: EvidenceRef) => { setRef(r); setSide("source"); setTab("inspect"); log("open_source", `${r.source_id} v${r.version}`); };
  const ask = (q: string) => { if (!q.trim()) return; const r = answer(q, a, prev, c, sel); setChat((m) => [...m, { q, ...r }]); setSide("assistant"); setFree(""); log("assistant_question", q.slice(0, 60)); };
  const submit = () => {
    if ((act === "amend" || act === "request_clarification") && !why.trim()) { setToast("A rationale is required for this action."); return; }
    const r: ReviewAction = { action_id: `RV-${actions.length + 1}`, assessment_id: a.assessment_id, reviewer_role: role, action: act, rationale: why.trim(), timestamp: new Date().toISOString() };
    setActions((x) => [r, ...x]); log(`review_${act}`, `${c.case_id}/${snap.snapshot_id}`); setWhy(""); setToast(`${ACTIONS.find((x) => x.id === act)!.label} saved to the audit log. Nothing was sent to any system.`);
  };
  const reset = () => { setActions([]); setAudit([]); setChat([]); setSel(null); setRef(null); setCaseId("SYN-001"); setSnapId("S1"); setToast("Demo reset."); try { sessionStorage.removeItem("ce-state"); } catch {} };
  const download = () => { const blob = new Blob([briefMarkdown(a, c, caseActions)], { type: "text/markdown" }); const u = URL.createObjectURL(blob); const l = document.createElement("a"); l.href = u; l.download = `review-brief-${c.case_id}-${snap.snapshot_id}.md`; l.click(); URL.revokeObjectURL(u); };

  const reviewed = (id: string) => actions.some((x) => x.assessment_id.startsWith(`A-${id}-`) && x.action === "mark_reviewed");
  const list = CASES.filter((x) => (!search || (x.case_id + x.label).toLowerCase().includes(search.toLowerCase())) && (filter === "all" || (filter === "reviewed") === reviewed(x.case_id)));
  const policy = POLICIES.find((p) => p.policy_id === a.policy_id && p.version === a.policy_version);
  const received = c.events.filter((e) => a.visible_event_ids.includes(e.event_id));
  const refSrc = ref ? c.events.find((e) => e.event_id === ref.event_id) : null;

  const chip = (r: EvidenceRef, k: string, tone: "pro" | "con") => (
    <button key={k} className={`ce-cite is-${tone}`} onClick={() => open(r)} aria-label={`Open ${tone === "pro" ? "supporting" : "contrary"} source ${SOURCES[r.source_id].title} version ${r.version}`}>
      <b>{tone === "pro" ? "Supports" : "Contrary"}</b> {SOURCES[r.source_id].title} · v{r.version}<span>“{r.exact_quote.length > 90 ? r.exact_quote.slice(0, 90) + "…" : r.exact_quote}”</span>
    </button>
  );

  return (
    <div className={`ce-ws${embedded ? " is-embedded" : ""}`} data-tab={tab}>
      <header className="ce-ws-top">
        <div className="ce-ws-id"><b>{c.case_id}</b><span>Encounter ENC-{c.case_id.slice(-3)} · {c.coverage_type}</span></div>
        <div className="ce-ws-meta"><span>Policy: <b>{a.policy_version ? `${a.policy_id} ${a.policy_version}` : "none resolved"}</b></span><span className="ce-mode">{MODE_LABEL}</span><span aria-live="polite">{busy ? "Analyzing…" : `Analysis ready · as of ${fmt(snap.as_of)}`}</span></div>
        <div className="ce-snaps" role="group" aria-label="Snapshot, as-of date">
          {c.snapshots.map((s) => <button key={s.snapshot_id} aria-pressed={snap.snapshot_id === s.snapshot_id} onClick={() => pickSnap(s.snapshot_id)}>{s.label}</button>)}
        </div>
      </header>
      <div className="ce-tabs" role="tablist" aria-label="Workspace panels">
        {(["queue", "review", "inspect"] as const).map((t) => <button key={t} role="tab" aria-selected={tab === t} onClick={() => setTab(t)}>{t === "queue" ? "Cases" : t === "review" ? "Review" : "Source & assistant"}</button>)}
      </div>

      <div className="ce-ws-grid">
        <nav className="ce-q" aria-label="Review queue">
          <div className="ce-q-ctl">
            <label><span className="sr-only">Search synthetic case ID</span><input type="search" placeholder="Search case ID" value={search} onChange={(e) => setSearch(e.target.value)} /></label>
            <div role="group" aria-label="Filter">{(["all", "unresolved", "reviewed"] as const).map((f) => <button key={f} aria-pressed={filter === f} onClick={() => setFilter(f)}>{f}</button>)}</div>
          </div>
          <ul>{list.map((x) => (
            <li key={x.case_id}><button aria-current={x.case_id === caseId} onClick={() => pickCase(x.case_id)}><b>{x.case_id}</b><span>{x.label}</span><em>{x.scenario}{reviewed(x.case_id) ? " · reviewed" : ""}</em></button></li>
          ))}{!list.length && <li className="ce-empty">No cases match.</li>}</ul>
          <button className="ce-ghost" onClick={reset}>Reset demo</button>
        </nav>

        <section className="ce-rv" aria-label="Evidence review" aria-busy={busy}>
          {busy ? <div className="ce-skel" role="status">Building snapshot and assessing evidence…</div> : <>
            <div className="ce-sum">
              <p className="ce-lab">Case summary · from cited sources only</p>
              <p>{c.label}. Admitted {fmt(c.admit_at)}. {received.length} source version{received.length === 1 ? "" : "s"} received as of {fmt(snap.as_of)}. {snap.note}</p>
            </div>
            {a.abstain_reason && <div className="ce-abstain" role="alert"><b>No assessment produced</b><p>{a.abstain_reason}</p><p>The record below is shown as received. A person decides what to do next.</p></div>}
            {issues.length > 0 && <div className="ce-abstain" role="alert"><b>Validation failed</b><ul>{issues.map((i, k) => <li key={k}>{i.code}: {i.message}</li>)}</ul></div>}
            {prev && <div className="ce-chg"><p className="ce-lab">What changed since {prev.snapshot_id}</p>
              <ul>{d.newEvents.map((x) => <li key={x.event_id}>New: {SOURCES[x.source_id].title}{x.supersedes_id ? " (amendment, earlier version kept)" : ""}</li>)}
                {d.changes.map((x) => <li key={x.criterion_id}>{x.criterion_id} changed from {STATUS_LABEL[x.from].toLowerCase()} to {STATUS_LABEL[x.to].toLowerCase()}</li>)}
                {!d.newEvents.length && !d.changes.length && <li>Nothing new.</li>}</ul></div>}
            {!a.abstain_reason && <>
              <table className="ce-tbl"><caption className="sr-only">Criteria and evidence status</caption>
                <thead><tr><th scope="col">Criterion (synthetic label)</th><th scope="col">Status</th><th scope="col">Evidence</th></tr></thead>
                <tbody>{a.findings.map((f) => (
                  <tr key={f.criterion_id} className={f.criterion_id === sel ? "is-sel" : ""}>
                    <td><button onClick={() => { setSel(f.criterion_id === sel ? null : f.criterion_id); log("select_criterion", f.criterion_id); }} aria-expanded={f.criterion_id === sel}><b>{f.criterion_id}</b> {f.criterion_text}</button></td>
                    <td><span className={`ce-st st-${f.status}`}><i aria-hidden="true">{ICON[f.status]}</i>{STATUS_LABEL[f.status]}</span></td>
                    <td>{f.supporting_refs.length} for{f.contrary_refs.length ? `, ${f.contrary_refs.length} against` : ""}</td>
                  </tr>))}</tbody></table>
              {finding && <div className="ce-find"><p><b>{finding.criterion_id}.</b> {finding.concise_rationale}</p>
                {finding.uncertainty_reason && <p className="ce-unres"><b>Unresolved:</b> {finding.uncertainty_reason}</p>}
                <div className="ce-cites">{finding.supporting_refs.map((r, i) => chip(r, `s${i}`, "pro"))}{finding.contrary_refs.map((r, i) => chip(r, `c${i}`, "con"))}</div></div>}
              {!finding && <p className="ce-hint">Select a criterion to see its citations. Statuses describe documentation, not a coverage decision.</p>}
              {a.conflicts.length > 0 && <div className="ce-conf"><p className="ce-lab">Conflicts and amendments</p><ul>{a.conflicts.map((x, i) => <li key={i}><span className="ce-tag">{x.kind}</span> {x.description}<div className="ce-cites">{x.refs.map((r, k) => chip(r, `x${i}${k}`, x.kind === "amendment" ? "pro" : k === x.refs.length - 1 ? "con" : "pro"))}</div></li>)}</ul></div>}
              {a.missing_information.length > 0 && <div className="ce-miss"><p className="ce-lab">Not documented yet</p><ul>{a.missing_information.map((m) => <li key={m}>{m}</li>)}</ul></div>}
            </>}
            <div className="ce-time"><p className="ce-lab">Timeline · event, recorded and received times</p>
              <ol>{received.map((e) => (
                <li key={e.event_id} className={e.supersedes_id ? "is-amend" : ""}>
                  <b>{e.type}</b> <span>v{e.version}</span>{received.some((x) => x.supersedes_id === e.event_id) && <em> superseded, kept</em>}
                  <small>event {fmt(e.event_at)} · recorded {fmt(e.recorded_at)} · received {fmt(e.ingested_at)}</small>
                </li>))}
                {c.events.length > received.length && <li className="ce-later">{c.events.length - received.length} later item{c.events.length - received.length > 1 ? "s" : ""} not yet received at this snapshot</li>}
              </ol></div>
            <form className="ce-act" onSubmit={(e) => { e.preventDefault(); submit(); }}>
              <p className="ce-lab">Reviewer action · saved to the audit log only</p>
              <label>Role<select value={role} onChange={(e) => setRole(e.target.value as typeof role)}>{ROLES.map((r) => <option key={r}>{r}</option>)}</select></label>
              <div role="radiogroup" aria-label="Action">{ACTIONS.map((x) => <label key={x.id} className="ce-radio"><input type="radio" name="act" checked={act === x.id} onChange={() => setAct(x.id)} />{x.label}</label>)}</div>
              <label>Rationale<textarea rows={2} value={why} onChange={(e) => setWhy(e.target.value)} placeholder="Why? Required to amend or request clarification." /></label>
              <div className="ce-btns"><button type="submit">Save action</button><button type="button" className="ce-ghost" onClick={download}>Download draft brief (.md)</button></div>
              <p className="ce-toast" role="status">{toast}</p>
            </form>
          </>}
        </section>

        <aside className="ce-side" aria-label="Source inspector and assistant">
          <div role="tablist" aria-label="Inspector" className="ce-sidetabs">{(["source", "assistant", "audit"] as const).map((s) => <button key={s} role="tab" aria-selected={side === s} onClick={() => setSide(s)}>{s === "source" ? "Source" : s === "assistant" ? "Assistant" : `Audit (${audit.length})`}</button>)}</div>
          {side === "source" && (ref && refSrc ? (
            <div className="ce-src"><p className="ce-lab">{SOURCES[ref.source_id].document_type} · {SOURCES[ref.source_id].author_role}</p><h3>{SOURCES[ref.source_id].title} <span>v{ref.version}</span></h3>
              <dl><div><dt>Event</dt><dd>{fmt(refSrc.event_at)}</dd></div><div><dt>Recorded</dt><dd>{fmt(refSrc.recorded_at)}</dd></div><div><dt>Received</dt><dd>{fmt(refSrc.ingested_at)}</dd></div></dl>
              <p className="ce-paper" tabIndex={0} aria-label="Source text">{refSrc.text.slice(0, ref.start_offset)}<mark>{refSrc.text.slice(ref.start_offset, ref.end_offset)}</mark>{refSrc.text.slice(ref.end_offset)}</p>
              <p className="ce-hint">The highlighted passage is the exact quote. A matching quote proves where text came from, not that it clinically supports the criterion.</p></div>
          ) : <p className="ce-hint">Open a citation to see the original passage, its version and its times.</p>)}
          {side === "assistant" && (
            <div className="ce-chat"><p className="ce-hint">Answers use only the selected snapshot. No model is called. It will not diagnose, suggest treatment, decide coverage or add to the record.</p>
              <div className="ce-sugg">{SUGGESTED.map((q) => <button key={q} onClick={() => ask(q)}>{q}</button>)}</div>
              <ul className="ce-msgs" aria-live="polite">{chat.map((m, i) => <li key={i}><p className="ce-q-text">{m.q}</p><p>{m.text}</p>{m.refs.length > 0 && <div className="ce-cites">{m.refs.slice(0, 4).map((r, k) => chip(r, `m${i}${k}`, "pro"))}</div>}<small>{m.scope}</small></li>)}</ul>
              <form onSubmit={(e) => { e.preventDefault(); ask(free); }}><label><span className="sr-only">Ask a question</span><input value={free} onChange={(e) => setFree(e.target.value)} placeholder="Ask about this snapshot" /></label><button>Ask</button></form>
              <p className="ce-hint">Live model mode is not configured in this build.</p></div>)}
          {side === "audit" && (audit.length ? <ol className="ce-audit">{audit.slice(0, 40).map((x) => <li key={x.event_id}><b>{x.action}</b> {x.object_id}<small>{x.actor} · {x.timestamp.slice(11, 19)} · {x.correlation_id}</small></li>)}</ol> : <p className="ce-hint">Every open, selection and review action is logged here.</p>)}
        </aside>
      </div>
    </div>
  );
}
