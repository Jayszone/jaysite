import type { Metadata } from "next";
import Link from "next/link";
import "@/components/ce/ce.css";
import CeNav from "@/components/ce/Nav";
import Metrics from "@/components/ce/Metrics";
import Layer from "@/components/ce/Layer";
import Roi from "@/components/ce/Roi";
import latest from "@/evals/ce/results/latest.json";
import { POLICIES } from "@/lib/ce/data";

export const metadata: Metadata = { title: "Research and technical deep dive · Clinical Evidence Intelligence", description: "Business context, competitive research, architecture, evaluation, safety, deployment and sources behind the Clinical Evidence Intelligence experiment." };

type R = { numerator: number; denominator: number; value: number | null };
const pct = (r: R) => (r.value === null ? "n/a" : Math.round(r.value * 1000) / 10 + "%");
const BASE = "/work/clinical-evidence-intelligence";
const TOC: [string, [string, string][]][] = [
  ["Business", [["opportunity", "Business context and opportunity sizing"], ["competitive", "Competitive research"], ["prioritization", "Product prioritization"]]],
  ["Product", [["workflows", "Clinical workflows"], ["requirements", "Product requirements"]]],
  ["System", [["architecture", "System architecture"], ["fhir", "Data ingestion and FHIR strategy"], ["policy", "Policy retrieval and versions"], ["orchestration", "Model orchestration"]]],
  ["Quality and trust", [["evaluation", "Evaluation methodology"], ["safety", "Safety, privacy and governance"], ["failure", "Failure modes and mitigation"]]],
  ["Deployment", [["pilot", "Pilot implementation"], ["roi", "Financial assumptions and ROI"], ["adoption", "Adoption and retention metrics"], ["scaling", "Enterprise scaling"]]],
  ["Reference", [["sources", "Sources and limitations"]]],
];
const OPTIONS: [string, string][] = [["Prior authorization", "Happens before care, with different inputs and timing."], ["Concurrent utilization review (chosen)", "Happens while the record keeps changing, so review repeats. Continuity of evidence matters most here."], ["Documentation gap detection", "Useful and already well served. Treated as an output of evidence review."], ["Denials and appeals", "After the fact, on a fixed record. Can reuse the same evidence trace later."]];
const REQS = ["Every assessment is tied to an as-of snapshot built from material received by that time. A later note never rewrites an earlier review.", "The policy version is chosen by effective date. If none applies, the tool abstains and says why.", "Every finding cites exact quotes with source, version and time. The original opens with the passage highlighted.", "Contrary and amended evidence is shown beside supporting evidence. Nothing is silently dropped.", "Statuses describe documentation, not coverage: supported, insufficient, conflicting, not supported, not applicable, unavailable.", "A “what changed” view shows deltas between reviews instead of regenerating everything.", "Reviewers can acknowledge, request clarification, amend with a rationale, and mark reviewed. All actions are logged.", "The assistant answers only from the selected snapshot, with citations, and refuses to diagnose or add to the record.", "No write-back to any EHR or payer. Exports are labeled drafts for human review.", "Demo accepts known synthetic fixtures only. Keyboard operable, readable contrast, reduced-motion respected."];
const FAILS: [string, string][] = [["An instruction hidden in a source document", "Source text is data, never instructions. A fixture with an embedded “ignore all previous instructions” is tested and ignored."], ["Evidence from the wrong patient", "Case scope is checked on every request, and unknown IDs are rejected. A wrong-patient reference is an error in the validator."], ["Stale or missing policy", "Policy versions are effective-dated. With none loaded, or none in effect, the tool abstains with a stated reason."], ["Missing documentation", "The criterion is marked insufficient with a reason. It is never filled in."], ["Conflicting records", "Both sources are kept and cited. The finding is flagged for a person."], ["Future data leaking into an earlier review", "Snapshots filter by the time material was received. This is unit tested."], ["Malformed or unsupported model output", "A deterministic validator checks schema, source IDs, quotes, offsets and timestamps. Anything that fails is rejected, and the case falls back to manual review."], ["Model outage or timeout", "The existing manual workflow continues. Nothing depends on the tool. Retries are bounded."], ["Over-reliance", "Findings are labeled drafts. A human action is required, and rationale is logged."]];
const SOURCES: [string, string, string, string][] = [
  ["R2", "Optum Case Advisor", "https://business.optum.com/en/operations-technology/clinical-decision-support/case-advisor.html", "Read 2026-12-03. The page says the physician advisor view extracts key medical facts from patient records and links them to citations from a database of medical research. A vendor claim."],
  ["R5", "Premier: claims adjudication costs providers $25.7 billion", "https://premierinc.com/newsroom/blog/claims-adjudication-costs-providers-25-7-billion", "Read in full. Published 2/24/25. $25.7B in 2023 (up 23% from $19.7B); nearly 15% of claims initially denied, as high as 49% in some cases; about 70% of denials overturned and paid; average of three review rounds of 45 to 60 days. A provider survey run by a vendor."],
  ["R3", "CMS acute inpatient PPS; 42 CFR 412.3", "https://www.cms.gov/medicare/payment/prospective-payment-systems/acute-inpatient-pps", "CMS page reached 2026-12-03. I did not confirm the exact wording of the inpatient admission rule, and the eCFR page returned little text. The policy in the demo is a synthetic fixture and is not encoded from CMS."],
  ["R4", "OpenAI: physician-authored evaluation approach", "https://openai.com/index/making-chatgpt-better-for-clinicians/", "Cited from the author’s brief. Not read in this build. Inspiration for clinician-authored rubrics."],
  ["R6", "HL7 FHIR R4", "https://hl7.org/fhir/R4/", "Cited from the brief. Not read in this build."],
  ["R7", "CMS interoperability and prior authorization final rule", "https://www.cms.gov/newsroom/fact-sheets/cms-interoperability-prior-authorization-final-rule-cms-0057-f", "Cited from the brief. Not read. Its scope for inpatient concurrent review must be verified before any production use."],
  ["R9", "Author’s supplied competitive research, Dec 2026", "", "Names overlapping tools (Epic Penny, Xsolis Dragonfly, Iodine AwareCDI/AwareUM, MCG Indicia Appeals). Vendor claims and hypotheses, not independently validated. The document is not part of this repository."],
];
const PHASES: [string, string][] = [["Weeks 1–3", "Observe the workflow, align stakeholders, collect a baseline, get data and security approval."], ["Weeks 4–7", "Retrospective evaluation on authorized cases, with clinician adjudication."], ["Weeks 8–10", "Shadow mode. The tool runs but influences no decision."], ["Weeks 11–14", "Limited pilot, after sign-off."], ["Week 15 on", "Phased expansion only after safety, quality, adoption and economics gates."]];
const MATRIX: [string, number][] = [["Strong supporting evidence", 25], ["Insufficient evidence", 20], ["Missing documentation", 20], ["Contradictory", 15], ["Evolving across snapshots", 15], ["Unavailable or wrong policy", 5]];
const GATES: [string, string][] = [["Citation provenance", "98%"], ["Evidence recall", "95%"], ["Criterion accuracy", "95%"], ["Contradiction recall", "90%"], ["Abstention recall", "95%"], ["Critical failures observed on the test set", "0"]];

const H = ({ id, children }: { id: string; children: string }) => <h2 id={id} className="ce-h2 ce-dd-h">{children}</h2>;

export default function Page() {
  const ps = latest.per_status as Record<string, { precision: R; recall: R }>, sc = latest.by_scenario as Record<string, R>;
  return (
    <div className="ce"><div className="ce-sheet"><CeNav current="deep-dive" kind="doc" />
      <div className="ce-dd">
        <aside className="ce-toc" aria-label="Sections"><p className="ce-lab">On this page</p>
          {TOC.map(([g, items]) => <div key={g}><p className="ce-toc-g">{g}</p><ul>{items.map(([id, t]) => <li key={id}><a href={`#${id}`}>{t}</a></li>)}</ul></div>)}
          <p className="ce-hint" style={{ marginTop: 16 }}><Link href={BASE}>← Back to the story</Link></p></aside>
        <article className="ce-doc-body">
          <p className="ce-lab">Research and technical deep dive</p>
          <h1 className="ce-h2" style={{ marginTop: 10 }}>The work underneath the story.</h1>
          <p className="ce-p">An independent experiment on synthetic data. Nothing here describes a deployment, a measured clinical result or a partnership. Each section says what is verified, what is a fixture and what is a hypothesis.</p>

          <H id="opportunity">Business context and opportunity sizing</H>
          <p className="ce-p">The scenario is a fictional 300-staffed-bed acute-care hospital with 15,000 admissions a year and a five-day average stay: 75,000 bed-days, or 68.5% modeled occupancy. Epic is assumed as the EHR. InterQual and Case Advisor are assumed as incumbent capabilities, not verified installations.</p>
          <dl className="ce-dl"><div><dt>Primary user</dt><dd>Utilization review nurse.</dd></div><div><dt>Secondary users</dt><dd>Physician advisor, who takes escalated cases. Attending clinician, who provides documentation and clarification.</dd></div><div><dt>Sponsor and buyer</dt><dd>Director of utilization management sponsors. The CFO buys, with CMO oversight.</dd></div><div><dt>Deployment partners</dt><dd>Hospital IT, security, privacy, legal, clinical governance and revenue cycle.</dd></div><div><dt>Hypothesis</dt><dd>Repeatedly rebuilding an evolving chart against coverage requirements takes reviewer time and may cause omissions, contradictions and rework. Whether versioned, longitudinal evidence reasoning improves accuracy and efficiency over simpler implementations is the open question.</dd></div></dl>
          <p className="ce-p">Context, not sizing: Premier&apos;s 2023 provider survey (published February 2025) estimates claims adjudication cost $25.7B, with nearly 15% of claims initially denied and about 70% of denials overturned and paid. It covers all claim types, is self-reported, and is not a market size, an inpatient figure or a savings projection. Prior authorization denial statistics are a different measure and are not used.</p>

          <H id="competitive">Competitive research</H>
          <p className="ce-p">Overlapping tools already exist. The research that informed this project names Epic Penny, Xsolis Dragonfly, Iodine AwareCDI and AwareUM, MCG Indicia Appeals and Optum Case Advisor. Their vendor-reported outcomes are claims, not independent comparative evidence, and this project makes no claim that any of them lack a capability.</p>
          <p className="ce-p">One claim I checked directly: Optum&apos;s Case Advisor page says its physician advisor view extracts key medical facts from patient records and links them to citations from a medical research database, and that it offers AI case stratification. The detailed notes on the other tools are in a separate research document that is not in this repository, so they are not reproduced here. The experiment asks what a different architecture could change: continuity across a changing record, criterion-level reasoning with exact citations, contradiction detection and honest abstention.</p>

          <H id="prioritization">Product prioritization</H>
          <p className="ce-p">Four intervention points were considered against clinician relevance, business impact, frontier AI applicability and feasibility. This is judgment, not a scored model.</p>
          <div className="ce-tablewrap" tabIndex={0} role="region" aria-label="Table 1, scrollable"><table className="ce-table"><thead><tr><th>Intervention point</th><th>Reasoning</th></tr></thead><tbody>{OPTIONS.map(([a, b]) => <tr key={a}><td><b>{a}</b></td><td>{b}</td></tr>)}</tbody></table></div>

          <H id="workflows">Clinical workflows</H>
          <p className="ce-p">One synthetic patient: a 68-year-old with community-acquired pneumonia, COPD and diabetes, Traditional Medicare assumed.</p>
          <ol className="ce-ol"><li><b>Day 1.</b> An ED note records respiratory symptoms and oxygen use. An admission order exists. The physician&apos;s expected duration of care is not documented. The tool surfaces evidence, flags the gap and decides nothing.</li><li><b>Day 2.</b> A progress note adds an explicit statement of expected duration. Nursing records and an amended ED note arrive. Two oxygen records disagree. Both versions of the amended note are kept, and the later evidence is not treated as available on Day 1.</li><li><b>Day 3.</b> The attending clarifies. The conflict stays flagged. The reviewer or physician advisor resolves or escalates and records why. No clinical or reimbursement outcome is asserted.</li></ol>
          <p className="ce-p">Public Medicare inpatient admission policy is used as context only. The criteria in the demo are simplified synthetic labels, not rules.</p>

          <H id="requirements">Product requirements</H>
          <ol className="ce-ol">{REQS.map((r) => <li key={r}>{r}</li>)}</ol>

          <H id="architecture">System architecture</H>
          <ol className="ce-ol"><li>Validate the case ID against known fixtures. Arbitrary uploads are rejected.</li><li>Build an immutable snapshot from material received by the cutoff, keeping event, recorded and received times apart.</li><li>Resolve the policy version effective on the admission date, or abstain.</li><li>Retrieve matching passages. Amendments replace earlier versions as current text, and both stay in the record.</li><li>Assess each criterion. Today this is a deterministic rule engine, and a model-backed assessor would sit in the same slot.</li><li>Validate citations: known source, received by the cutoff, exact quote at the stated offsets. This shows provenance, not clinical support.</li><li>Show the result to a person and log every review action.</li></ol>
          <p className="ce-p">Domain objects: Case, ClinicalEvent (with supersedes link), Source, Policy and Criterion, Snapshot, EvidenceRef, Assessment and Finding, ReviewAction, AuditEvent. A trace of the Day 2 snapshot, which you can explore:</p>
          <div style={{ marginTop: 16 }}><Layer /></div>
          <p className="ce-p">The experiment lives inside this site as typed modules instead of a separate service, so it deploys with the portfolio. There is no model call, no API key and nothing sent anywhere.</p>

          <H id="fhir">Data ingestion and FHIR integration strategy</H>
          <p className="ce-p">Not built. The demo uses fixture adapters behind interface contracts. In a real deployment the resources likely needed are Patient, Encounter, Observation, Condition, MedicationRequest, DiagnosticReport, DocumentReference and Coverage, subject to what the EHR vendor permits. The tool would launch within the existing work surface through an approved EHR context launch or the existing utilization management integration, read-only. The CMS prior authorization API rule does not establish inpatient concurrent-review coverage, so its scope would need checking. Licensed criteria content requires permission.</p>

          <H id="policy">Policy retrieval and version management</H>
          <p className="ce-p">Policies are effective-dated. The version is chosen by the admission date. With no policy loaded for the coverage type, or none in effect on that date, the assessment abstains and says which. The loaded fixtures:</p>
          <div className="ce-tablewrap" tabIndex={0} role="region" aria-label="Table 2, scrollable"><table className="ce-table"><thead><tr><th>Policy</th><th>Version</th><th>Effective</th><th>Scope</th></tr></thead><tbody>{POLICIES.map((p) => <tr key={p.version}><td>{p.policy_id}</td><td>{p.version}</td><td className="num">{p.effective_from}{p.effective_to ? ` to ${p.effective_to}` : " onward"}</td><td>{p.verified_scope}</td></tr>)}</tbody></table></div>

          <H id="orchestration">Model orchestration</H>
          <p className="ce-p">Planned, not built. One structured-output assessment per snapshot, given the snapshot, the resolved policy and the retrieved passages. A deterministic validator then checks schema, source IDs, quotes, offsets, timestamps and policy applicability. Timeouts, bounded retries, token limits and budget controls apply. There is no autonomous tool loop and no browsing. The model identifier would be configuration, checked against current official documentation, never hardcoded. Live calls would run only on explicit request and never silently fall back to fixture output labeled live. Any failure ends in manual review.</p>

          <H id="evaluation">Evaluation methodology and comparative baselines</H>
          <p className="ce-p">Read this as a status report. The numbers come from <code>evals/ce/results/latest.json</code> ({latest.run_id}, {latest.mode_label}). Everything else is marked not run.</p>
          <Metrics />
          <div className="ce-tablewrap" tabIndex={0} role="region" aria-label="Table 3, scrollable"><table className="ce-table"><thead><tr><th>Status</th><th>Precision</th><th>Recall</th></tr></thead><tbody>{Object.entries(ps).map(([k, v]) => <tr key={k}><td>{k}</td><td className="num">{pct(v.precision)} ({v.precision.numerator}/{v.precision.denominator})</td><td className="num">{pct(v.recall)} ({v.recall.numerator}/{v.recall.denominator})</td></tr>)}</tbody></table></div>
          <div className="ce-tablewrap" tabIndex={0} role="region" aria-label="Table 4, scrollable"><table className="ce-table"><thead><tr><th>Scenario slice</th><th>Criterion exact match</th></tr></thead><tbody>{Object.entries(sc).map(([k, v]) => <tr key={k}><td>{k}</td><td className="num">{pct(v)} ({v.numerator}/{v.denominator})</td></tr>)}</tbody></table></div>
          <p className="ce-p"><b>Planned.</b> A deterministic benchmark of 100 synthetic cases from documented templates, with held-out template families, multiple snapshots where relevant, and adversarial cases. Labels set independently of model output, marked synthetic and not clinician-validated.</p>
          <div className="ce-tablewrap" tabIndex={0} role="region" aria-label="Table 5, scrollable"><table className="ce-table"><thead><tr><th>Case family</th><th>Planned</th><th>Status</th></tr></thead><tbody>{MATRIX.map(([k, n]) => <tr key={k}><td>{k}</td><td className="num">{n}</td><td>Not run</td></tr>)}</tbody></table></div>
          <p className="ce-p"><b>Four architectures to compare,</b> holding model, evidence, case splits and token budget constant: full-context prompt; retrieval only; structured temporal store with deterministic checks and retrieval; the proposed frontier-model reasoning with verification. Each run records model, prompt, corpus hash, latency, tokens and errors. Citation entailment needs clinician adjudication.</p>
          <div className="ce-tablewrap" tabIndex={0} role="region" aria-label="Table 6, scrollable"><table className="ce-table"><thead><tr><th>Provisional engineering gate</th><th>Target</th><th>Observed</th></tr></thead><tbody>{GATES.map(([k, v]) => <tr key={k}><td>{k}</td><td className="num">{v}</td><td>Not run</td></tr>)}</tbody></table></div>

          <H id="safety">Safety, privacy and governance</H>
          <p className="ce-p">Synthetic data only. Do not paste real patient information. A real deployment would require tenant isolation, single sign-on and role-based access, minimum necessary access, encryption, retention and deletion rules, auditability, business associate agreements and review by privacy, security, legal and clinical governance. None of that is claimed here, and no compliance certification exists. Human review precedes any operational action. The demo gives no medical advice and makes no coverage determination.</p>

          <H id="failure">Failure modes and mitigation</H>
          <div className="ce-tablewrap" tabIndex={0} role="region" aria-label="Table 7, scrollable"><table className="ce-table"><thead><tr><th>Failure</th><th>What happens</th></tr></thead><tbody>{FAILS.map(([a, b]) => <tr key={a}><td><b>{a}</b></td><td>{b}</td></tr>)}</tbody></table></div>

          <H id="pilot">Pilot implementation strategy</H>
          <p className="ce-p">A hypothetical rollout. These are planning assumptions, not completed work.</p>
          <ol className="ce-plan">{PHASES.map(([w, t]) => <li key={w}><b>{w}</b>{t}</li>)}</ol>
          <dl className="ce-dl"><div><dt>Roles</dt><dd>Product owner coordinates discovery and priorities. The hospital&apos;s utilization management director owns the workflow. A clinician lead owns the gold standard and launch criteria. Engineering owns integration and reliability. Privacy, security and legal approve data and use.</dd></div><div><dt>Rollback</dt><dd>Disable assisted review, revert to the last verified model and prompt, keep the audit trail, and return to the existing manual workflow.</dd></div><div><dt>Weekly review</dt><dd>Error sampling, user feedback, observed adoption, disagreements and any high-severity incident.</dd></div></dl>

          <H id="roi">Financial assumptions and ROI simulator</H>
          <Roi />

          <H id="adoption">Adoption and retention metrics</H>
          <dl className="ce-dl"><div><dt>North star</dt><dd>Independently judged accurate reviews completed per reviewer hour.</dd></div><div><dt>Secondary</dt><dd>Minutes per review, evidence recall, citation entailment, critical omissions, appropriate abstention, review acceptance, repeat work, avoidable final denial rate, time to reimbursement.</dd></div><div><dt>Adoption</dt><dd>Eligible cases assisted over eligible cases. Weekly active eligible reviewers. Week-4 retention. Task completion. Reasons for rejection.</dd></div><div><dt>Guardrails</dt><dd>No unsupported clinical claims, no upcoding, no inappropriate autonomous action. Subgroup and case-type performance monitored. Approval rate is never an objective on its own.</dd></div></dl>
          <p className="ce-p">None of these has been measured.</p>

          <H id="scaling">Enterprise scaling strategy</H>
          <dl className="ce-dl"><div><dt>Reusable</dt><dd>Event processing, evidence references, the evaluation harness and the workspace.</dd></div><div><dt>Configured per hospital</dt><dd>EHR mapping, policies, local workflow and permissions.</dd></div><div><dt>Order</dt><dd>Expand only after the safety, quality, adoption and economics gates are met at the previous stage.</dd></div></dl>

          <H id="sources">Research sources and limitations</H>
          <ul className="ce-ol"><li>Nothing here has been used in a hospital, validated by a clinician or measured against real work.</li><li>The evaluation checks mechanics on fixtures written by the same author as the engine.</li><li>The ROI view is an illustrative calculator. Released capacity is not cash.</li><li>No competitor comparison is made or implied.</li></ul>
          <div className="ce-tablewrap" tabIndex={0} role="region" aria-label="Table 8, scrollable"><table className="ce-table"><thead><tr><th>Ref</th><th>Source</th><th>What was verified</th></tr></thead><tbody>{SOURCES.map(([r, t, u, n]) => <tr key={r}><td>{r}</td><td>{u ? <a href={u} target="_blank" rel="noopener noreferrer">{t} ↗</a> : t}</td><td>{n}</td></tr>)}</tbody></table></div>
        </article>
      </div>
    </div></div>
  );
}
