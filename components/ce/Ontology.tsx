import { assess, delta, getCase, STATUS_LABEL } from "@/lib/ce/engine";
import type { Status } from "@/lib/ce/types";

// The model behind the experiment. Objects and fields below are the types in lib/ce/types.ts. "Built" means it exists in this prototype, on synthetic data.
// "Proposed" means a design for a real deployment that is not implemented here.
type Row = [string, string, string, "Built" | "Proposed"];
const OBJECTS: Row[] = [
  ["Patient", "patient_id (synthetic)", "HAS Encounter", "Built"],
  ["Encounter", "case_id · coverage_type · admit_at", "HAS Clinical document · HAS Assessment", "Built"],
  ["Clinical document", "source_id · document_type · author_role", "HAS Clinical event (versions)", "Built"],
  ["Clinical event", "event_id · version · supersedes_id · event_at · recorded_at · ingested_at", "SUPERSEDES earlier version", "Built"],
  ["Coverage policy", "policy_id · version · effective_from · effective_to · verified_scope", "CONTAINS Criterion", "Built"],
  ["Criterion", "criterion_id · text", "SATISFIED BY Finding", "Built"],
  ["Assessment", "assessment_id · as_of · policy_version · model_id · mode", "EVALUATES Encounter · CONTAINS Finding", "Built"],
  ["Finding", "status · rationale · uncertainty_reason", "SATISFIES Criterion · CITES Evidence reference", "Built"],
  ["Evidence reference", "source_id · version · exact_quote · start_offset · end_offset", "SUPPORTS or CONTRADICTS Finding", "Built"],
  ["Review action", "action · reviewer_role · rationale · timestamp", "ACTS ON Assessment", "Built"],
  ["Audit event", "correlation_id · actor · action · object_id · timestamp", "RECORDS Review action", "Built"],
  ["Determination", "payer decision · date", "FOLLOWS Review action", "Proposed"],
];
const ACTIONS: [string, string, string, "Built" | "Proposed"][] = [
  ["Acknowledge finding", "Utilization review nurse", "Review action", "Built"],
  ["Request clarification", "Nurse, to the attending clinician. Rationale required", "Review action", "Built"],
  ["Amend or challenge finding", "Physician advisor. Rationale required", "Review action", "Built"],
  ["Mark reviewed", "Reviewer of record", "Review action", "Built"],
  ["Escalate to physician advisor", "Nurse, when evidence conflicts", "Review action + routing", "Proposed"],
  ["Submit determination", "Payer-facing role, outside this prototype", "Determination", "Proposed"],
];
const FUNCS: [string, string, string][] = [
  ["Evaluate criterion", "Criterion + visible events → Finding with cited evidence", "assess()"],
  ["Detect contradiction", "Events → Conflict (contradiction or amendment)", "assess()"],
  ["Summarize change since last review", "Two Assessments → what is new and what changed", "delta()"],
  ["Validate citations", "Finding → blocks any quote not found in the source", "validate()"],
];
const AUDIT: [string, string, string, string][] = [
  ["AU-1", "Utilization review nurse", "Request clarification", "Finding C3"],
  ["AU-2", "Physician advisor", "Amend finding", "Finding C4"],
  ["AU-3", "Physician advisor", "Mark reviewed", "Assessment A-SYN-001-S3"],
];
const B = ({ s }: { s: "Built" | "Proposed" }) => <span className={`on-b ${s === "Built" ? "b" : "p"}`}>{s === "Built" ? "In prototype" : "Proposed"}</span>;

export default function Ontology() {
  const c = getCase("SYN-001")!;
  const snaps = ["S1", "S2", "S3"].map((id) => { const s = c.snapshots.find((x) => x.snapshot_id === id)!; return { s, a: assess(c, s) }; });
  const count = (a: (typeof snaps)[number]["a"], st: Status) => a.findings.filter((f) => f.status === st).length;
  return (
    <div className="on">
      <div className="on-scroll" role="region" aria-label="Object types and links" tabIndex={0}>
        <table className="on-t"><caption>Object types, properties and link types. Fields are the types in the prototype.</caption>
          <thead><tr><th scope="col">Object type</th><th scope="col">Key properties</th><th scope="col">Link types</th><th scope="col">Status</th></tr></thead>
          <tbody>{OBJECTS.map(([o, p, l, s]) => <tr key={o}><th scope="row">{o}</th><td className="m">{p}</td><td className="m">{l}</td><td><B s={s} /></td></tr>)}</tbody></table>
      </div>
      <div className="on-two">
        <div className="on-scroll" role="region" aria-label="Actions" tabIndex={0}>
          <table className="on-t"><caption>Action types. Who can do what, and what it writes.</caption>
            <thead><tr><th scope="col">Action type</th><th scope="col">Role</th><th scope="col">Writes</th><th scope="col">Status</th></tr></thead>
            <tbody>{ACTIONS.map(([a, r, w, s]) => <tr key={a}><th scope="row">{a}</th><td>{r}</td><td className="m">{w}</td><td><B s={s} /></td></tr>)}</tbody></table>
          <p className="on-n">Roles are recorded in the audit log. Who may do what is a per-hospital permission to configure, and is not enforced in this demo.</p>
        </div>
        <div className="on-scroll" role="region" aria-label="Functions" tabIndex={0}>
          <table className="on-t"><caption>Functions. They read objects and suggest. Only an action writes.</caption>
            <thead><tr><th scope="col">Function</th><th scope="col">In → out</th><th scope="col">Code</th></tr></thead>
            <tbody>{FUNCS.map(([f, io, fn]) => <tr key={f}><th scope="row">{f}</th><td>{io}</td><td className="m">{fn}</td></tr>)}</tbody></table>
        </div>
      </div>
      <div className="on-two">
        <div className="on-scroll" role="region" aria-label="Decision log" tabIndex={0}>
          <table className="on-t"><caption>Decision log, one synthetic patient. Computed from the record by the prototype.</caption>
            <thead><tr><th scope="col">Assessment</th><th scope="col">As of (UTC)</th><th scope="col">Policy</th><th scope="col">Supported</th><th scope="col">Other</th><th scope="col">Changed</th></tr></thead>
            <tbody>{snaps.map(({ s, a }, i) => { const d = delta(i ? snaps[i - 1].a : null, a, c); return <tr key={s.snapshot_id}><th scope="row" className="m">{a.assessment_id}</th><td className="m">{a.as_of.replace("T", " ").slice(0, 16)}</td><td className="m">{a.policy_id} {a.policy_version}</td><td>{count(a, "supported")} of {a.findings.length}</td><td>{a.findings.filter((f) => f.status !== "supported").map((f) => `${f.criterion_id} ${STATUS_LABEL[f.status].toLowerCase()}`).join(", ") || "none"}</td><td>{i ? d.changes.map((x) => `${x.criterion_id}: ${x.from} → ${x.to}`).join("; ") || "none" : "first review"}</td></tr>; })}</tbody></table>
        </div>
        <div className="on-scroll" role="region" aria-label="Audit trail" tabIndex={0}>
          <table className="on-t"><caption>Audit trail. Illustrative entries in the shape the workspace writes.</caption>
            <thead><tr><th scope="col">Event</th><th scope="col">Actor</th><th scope="col">Action</th><th scope="col">Object</th></tr></thead>
            <tbody>{AUDIT.map(([e, a, ac, o]) => <tr key={e}><th scope="row" className="m">{e}</th><td>{a}</td><td>{ac}</td><td className="m">{o}</td></tr>)}</tbody></table>
        </div>
      </div>
    </div>
  );
}
