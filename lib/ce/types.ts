// Domain types for the Clinical Evidence Intelligence experiment. Everything here is synthetic.
export type Status = "supported" | "insufficient" | "conflicting" | "not_supported" | "not_applicable" | "unavailable";

export type Source = { source_id: string; title: string; document_type: string; author_role: string; text: string };
/** One version of a source document. `supersedes_id` links an amendment to the version it corrects. */
export type ClinicalEvent = {
  event_id: string; source_id: string; version: number; supersedes_id?: string;
  event_at: string;     // when the clinical thing happened
  recorded_at: string;  // when it was documented
  ingested_at: string;  // when this system received it
  type: string; text: string;
};
export type Policy = { policy_id: string; version: string; effective_from: string; effective_to?: string; coverage_type: string; verified_scope: string; criteria: Criterion[] };
export type Criterion = { criterion_id: string; text: string; support: string[]; contrary?: string[] }; // regex sources, matched per sentence
export type Case = { case_id: string; label: string; scenario: string; coverage_type: string; admit_at: string; synthetic: true; events: ClinicalEvent[]; snapshots: Snapshot[] };
export type Snapshot = { snapshot_id: string; case_id: string; label: string; as_of: string; note: string };

export type EvidenceRef = { source_id: string; version: number; event_id: string; exact_quote: string; start_offset: number; end_offset: number; event_at: string };
export type Finding = { criterion_id: string; criterion_text: string; status: Status; supporting_refs: EvidenceRef[]; contrary_refs: EvidenceRef[]; concise_rationale: string; uncertainty_reason?: string };
export type Conflict = { kind: "contradiction" | "amendment"; description: string; refs: EvidenceRef[] };
export type Assessment = {
  assessment_id: string; snapshot_id: string; case_id: string; as_of: string;
  policy_id?: string; policy_version?: string; model_id: string; prompt_version: string; mode: "scripted-simulation";
  findings: Finding[]; missing_information: string[]; conflicts: Conflict[]; abstain_reason?: string;
  visible_event_ids: string[]; generated_at: string;
};
export type ValidationIssue = { level: "error" | "warning"; code: string; message: string };
export type ReviewAction = { action_id: string; assessment_id: string; reviewer_role: string; action: "acknowledge" | "request_clarification" | "amend" | "mark_reviewed"; rationale: string; timestamp: string };
export type AuditEvent = { event_id: string; correlation_id: string; actor: string; action: string; object_id: string; timestamp: string };
