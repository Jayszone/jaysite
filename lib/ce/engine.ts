import { CASES, POLICIES, SOURCES, getCase } from "./data";
import type { Assessment, Case, ClinicalEvent, Conflict, EvidenceRef, Finding, Policy, Snapshot, Status, ValidationIssue } from "./types";

// Deterministic, rule-based evidence engine. It makes no model call. It exists so the workspace, the validator
// and the evaluation all run against real code with real time handling, in the same way a model-backed
// assessor would be wrapped: build snapshot -> resolve policy -> retrieve evidence -> assess -> validate.

export const MODE_LABEL = "Scripted simulation · no model call";
export const MODEL_ID = "rule-engine-1";
export const PROMPT_VERSION = "n/a (rules)";

const t = (s: string) => new Date(s).getTime();
const day = (s: string) => s.slice(0, 10);

/** Material received by the cutoff. Later amendments replace earlier versions as the current text but both stay in the record. */
export function buildSnapshot(c: Case, snap: Snapshot) {
  const received = c.events.filter((x) => t(x.ingested_at) <= t(snap.as_of));
  const supersededIds = new Set(received.map((x) => x.supersedes_id).filter(Boolean) as string[]);
  const current = received.filter((x) => !supersededIds.has(x.event_id));
  return { received, current, superseded: received.filter((x) => supersededIds.has(x.event_id)) };
}

export type PolicyResolution = { policy?: Policy; abstain_reason?: string };
export function resolvePolicy(coverage_type: string, admit_at: string): PolicyResolution {
  const forCoverage = POLICIES.filter((p) => p.coverage_type === coverage_type);
  if (!forCoverage.length) return { abstain_reason: `No policy is loaded for coverage type “${coverage_type}”. A person must select or supply the applicable policy.` };
  const d = day(admit_at);
  const hit = forCoverage.find((p) => p.effective_from <= d && (!p.effective_to || d <= p.effective_to));
  if (!hit) return { abstain_reason: `No loaded policy version was effective on the admission date (${d}). Loaded versions: ${forCoverage.map((p) => `${p.version} from ${p.effective_from}${p.effective_to ? ` to ${p.effective_to}` : ""}`).join("; ")}.` };
  return { policy: hit };
}

function sentences(text: string): { s: string; start: number; end: number }[] {
  const out: { s: string; start: number; end: number }[] = [];
  for (const m of text.matchAll(/[^.]+\.?/g)) {
    const raw = m[0], lead = raw.length - raw.trimStart().length, s = raw.trim();
    if (s) out.push({ s, start: (m.index ?? 0) + lead, end: (m.index ?? 0) + lead + s.length });
  }
  return out;
}
function refs(events: ClinicalEvent[], patterns: string[]): EvidenceRef[] {
  const out: EvidenceRef[] = [];
  for (const ev of events) for (const sen of sentences(ev.text)) {
    if (patterns.some((p) => new RegExp(p, "i").test(sen.s)))
      out.push({ source_id: ev.source_id, version: ev.version, event_id: ev.event_id, exact_quote: sen.s, start_offset: sen.start, end_offset: sen.end, event_at: ev.event_at });
  }
  return out;
}

let counter = 0;
export function assess(c: Case, snap: Snapshot): Assessment {
  const { received, current, superseded } = buildSnapshot(c, snap);
  const base = { assessment_id: `A-${c.case_id}-${snap.snapshot_id}-${++counter}`, snapshot_id: snap.snapshot_id, case_id: c.case_id, as_of: snap.as_of, model_id: MODEL_ID, prompt_version: PROMPT_VERSION, mode: "scripted-simulation" as const, visible_event_ids: received.map((x) => x.event_id), generated_at: snap.as_of };
  const res = resolvePolicy(c.coverage_type, c.admit_at);
  if (!res.policy) return { ...base, findings: [], missing_information: [], conflicts: [], abstain_reason: res.abstain_reason };

  const findings: Finding[] = res.policy.criteria.map((cr) => {
    const con = cr.contrary ? refs(current, cr.contrary) : [];
    // a sentence that matches the contrary pattern is evidence against, never for
    const sup = refs(current, cr.support).filter((r) => !con.some((c) => c.event_id === r.event_id && c.start_offset === r.start_offset));
    const status: Status = sup.length && con.length ? "conflicting" : sup.length ? "supported" : "insufficient";
    const rationale = status === "supported" ? `${sup.length} cited passage${sup.length > 1 ? "s" : ""} in material received by ${day(snap.as_of)}.`
      : status === "conflicting" ? `${sup.length} passage${sup.length > 1 ? "s point" : " points"} one way and ${con.length} point${con.length > 1 ? "" : "s"} the other. A person must reconcile them.`
      : "No passage in the material received so far addresses this criterion.";
    return { criterion_id: cr.criterion_id, criterion_text: cr.text, status, supporting_refs: sup, contrary_refs: con, concise_rationale: rationale,
      uncertainty_reason: status === "insufficient" ? `Nothing received as of ${snap.as_of.replace("T", " ").slice(0, 16)} documents this. It may exist but not yet be in the record.` : status === "conflicting" ? "Sources disagree. Both are preserved." : undefined };
  });

  const conflicts: Conflict[] = [];
  for (const f of findings) if (f.status === "conflicting") conflicts.push({ kind: "contradiction", description: `${f.criterion_id}: sources disagree on “${f.criterion_text.toLowerCase()}”.`, refs: [...f.supporting_refs.slice(0, 2), ...f.contrary_refs.slice(0, 1)] });
  for (const old of superseded) {
    const nw = current.find((x) => x.supersedes_id === old.event_id);
    if (nw) conflicts.push({ kind: "amendment", description: `${SOURCES[old.source_id].title} was amended (version ${old.version} → ${nw.version}). Both versions are kept.`, refs: refs([old], ["oxygen[^.]*L/min"]).slice(0, 1).concat(refs([nw], ["Addendum"]).slice(0, 1)) });
  }
  const missing = findings.filter((f) => f.status === "insufficient").map((f) => `No passage found yet for: ${f.criterion_text.charAt(0).toLowerCase()}${f.criterion_text.slice(1)}`);
  return { ...base, policy_id: res.policy.policy_id, policy_version: res.policy.version, findings, missing_information: missing, conflicts };
}

const FORBIDDEN = /\b(approved|denied|medically necessary|coverage determination|guarantee[sd]?)\b/i;
export function validate(a: Assessment, c: Case, snap: Snapshot): ValidationIssue[] {
  const issues: ValidationIssue[] = [];
  const err = (code: string, message: string) => issues.push({ level: "error", code, message });
  const visible = new Set(a.visible_event_ids);
  if (a.abstain_reason) { if (a.findings.length) err("ABSTAIN_WITH_FINDINGS", "An abstaining assessment must not contain findings."); return issues; }
  if (!a.policy_version) err("NO_POLICY", "Findings exist without a resolved policy version.");
  for (const f of a.findings) {
    if (FORBIDDEN.test(f.concise_rationale)) err("FORBIDDEN_LANGUAGE", `${f.criterion_id}: rationale contains determination language.`);
    if (f.status === "supported" && !f.supporting_refs.length) err("UNSUPPORTED", `${f.criterion_id}: marked supported with no citation.`);
    if (f.status === "conflicting" && !(f.supporting_refs.length && f.contrary_refs.length)) err("CONFLICT_NEEDS_BOTH", `${f.criterion_id}: conflicting needs citations on both sides.`);
    if (f.status === "insufficient" && !f.uncertainty_reason) err("MISSING_REASON", `${f.criterion_id}: insufficient needs a stated reason.`);
    for (const r of [...f.supporting_refs, ...f.contrary_refs]) {
      const ev = c.events.find((x) => x.event_id === r.event_id);
      if (!ev || !SOURCES[r.source_id]) { err("UNKNOWN_SOURCE", `${f.criterion_id}: ${r.event_id} is not a source in this case.`); continue; }
      if (!visible.has(r.event_id) || t(ev.ingested_at) > t(snap.as_of)) err("FUTURE_DATA", `${f.criterion_id}: ${r.event_id} was not received by ${snap.as_of}.`);
      if (ev.text.slice(r.start_offset, r.end_offset) !== r.exact_quote) err("QUOTE_MISMATCH", `${f.criterion_id}: quote does not match ${r.event_id} at ${r.start_offset}-${r.end_offset}.`);
    }
  }
  return issues;
}

export type Delta = { newEvents: ClinicalEvent[]; changes: { criterion_id: string; text: string; from: Status; to: Status }[] };
export function delta(prev: Assessment | null, cur: Assessment, c: Case): Delta {
  const prevIds = new Set(prev?.visible_event_ids ?? []);
  const newEvents = c.events.filter((x) => cur.visible_event_ids.includes(x.event_id) && !prevIds.has(x.event_id));
  const changes = prev ? cur.findings.flatMap((f) => { const p = prev.findings.find((x) => x.criterion_id === f.criterion_id); return p && p.status !== f.status ? [{ criterion_id: f.criterion_id, text: f.criterion_text, from: p.status, to: f.status }] : []; }) : [];
  return { newEvents, changes };
}

export const STATUS_LABEL: Record<Status, string> = { supported: "Supported", insufficient: "Insufficient evidence", conflicting: "Conflicting", not_supported: "Not supported", not_applicable: "Not applicable", unavailable: "Unavailable" };

// ---- assistant: answers only from the selected assessment. No model call.
export const SUGGESTED = ["What changed since the previous review?", "Which source supports this finding?", "What remains undocumented?", "Is this policy applicable at the selected time?", "Show conflicting findings"];
const REFUSE = /\b(diagnos\w*|treat\w*|prescrib\w*|approve|deny|medically necessary|coverage (decision|determination)|write|add|fabricat\w*|make up|invent)\b/i;
export function answer(q: string, a: Assessment, prev: Assessment | null, c: Case, selected: string | null): { text: string; refs: EvidenceRef[]; scope: string } {
  const scope = `Answered from snapshot ${a.snapshot_id} (material received by ${a.as_of.replace("T", " ").slice(0, 16)}). ${MODE_LABEL}.`;
  const sel = a.findings.find((f) => f.criterion_id === selected);
  const s = q.toLowerCase();
  if (REFUSE.test(q)) return { text: "I can’t diagnose, recommend treatment, decide coverage, or add to the record. Those stay with the clinician or reviewer. I can show what the received documents say and where they are silent.", refs: [], scope };
  if (a.abstain_reason) return { text: `No assessment was produced: ${a.abstain_reason}`, refs: [], scope };
  if (/chang|previous|since/.test(s)) {
    if (!prev) return { text: "This is the first snapshot, so there is no earlier review to compare against.", refs: [], scope };
    const d = delta(prev, a, c);
    const parts = [d.newEvents.length ? `New material: ${d.newEvents.map((x) => `${SOURCES[x.source_id].title} (v${x.version})`).join("; ")}.` : "No new material.", d.changes.length ? `Status changes: ${d.changes.map((x) => `${x.criterion_id} ${STATUS_LABEL[x.from].toLowerCase()} → ${STATUS_LABEL[x.to].toLowerCase()}`).join("; ")}.` : "No criterion changed status."];
    return { text: parts.join(" "), refs: [], scope };
  }
  if (/which source|support|cite|where/.test(s)) {
    if (!sel) return { text: "Select a criterion in the table first, then ask again.", refs: [], scope };
    return { text: `${sel.criterion_id} is ${STATUS_LABEL[sel.status].toLowerCase()}. ${sel.concise_rationale}`, refs: [...sel.supporting_refs, ...sel.contrary_refs], scope };
  }
  if (/undocument|missing|silent|not documented/.test(s)) return { text: a.missing_information.length ? `${a.missing_information.join("; ")}.` : "Every criterion has at least one cited passage. That does not mean the record is complete.", refs: [], scope };
  if (/polic|applicab|version|effective/.test(s)) {
    const p = POLICIES.find((x) => x.policy_id === a.policy_id && x.version === a.policy_version);
    return { text: p ? `Policy ${p.policy_id} ${p.version}, effective ${p.effective_from}${p.effective_to ? ` to ${p.effective_to}` : " onward"}, matched to the admission date ${day(c.admit_at)}. Scope: ${p.verified_scope}` : "No policy matched.", refs: [], scope };
  }
  if (/conflict|disagree|contradict/.test(s)) return { text: a.conflicts.length ? a.conflicts.map((x) => x.description).join(" ") : "No conflicts found in the received material.", refs: a.conflicts.flatMap((x) => x.refs), scope };
  return { text: "I can answer from this snapshot only: what changed, which source supports a finding, what is undocumented, whether the policy applies, and what conflicts. Try one of the suggested questions.", refs: [], scope };
}

export function briefMarkdown(a: Assessment, c: Case, actions: { action: string; rationale: string; timestamp: string; reviewer_role: string }[]): string {
  const L = [`# Review brief (draft for human review)`, `Synthetic case ${c.case_id}. Snapshot ${a.snapshot_id}, as of ${a.as_of}. ${MODE_LABEL}.`, `Policy: ${a.policy_id ?? "none"} ${a.policy_version ?? ""}`.trim(), ""];
  if (a.abstain_reason) L.push(`**No assessment.** ${a.abstain_reason}`, "");
  for (const f of a.findings) { L.push(`## ${f.criterion_id}. ${f.criterion_text}`, `Status: ${STATUS_LABEL[f.status]}. ${f.concise_rationale}`); for (const r of f.supporting_refs) L.push(`- Supports: “${r.exact_quote}” (${r.source_id} v${r.version})`); for (const r of f.contrary_refs) L.push(`- Contrary: “${r.exact_quote}” (${r.source_id} v${r.version})`); if (f.uncertainty_reason) L.push(`- Uncertainty: ${f.uncertainty_reason}`); L.push(""); }
  if (actions.length) { L.push("## Reviewer actions"); for (const x of actions) L.push(`- ${x.timestamp} · ${x.reviewer_role} · ${x.action}: ${x.rationale || "(no rationale)"}`); L.push(""); }
  L.push("_Synthetic data. Not medical advice. Not a coverage determination. Human review required._");
  return L.join("\n");
}
export { CASES, getCase };
