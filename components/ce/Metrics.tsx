import latest from "@/evals/ce/results/latest.json";
type R = { numerator: number; denominator: number; value: number | null };
const pct = (r: R) => (r.value === null ? "n/a" : Math.round(r.value * 1000) / 10 + "%");
const M = latest.metrics as unknown as Record<string, R>;
export const ROWS: [string, string, R][] = [
  ["Criterion exact match", "criterion_exact_match", M.criterion_exact_match],
  ["Evidence recall", "evidence_recall", M.evidence_recall],
  ["Citation provenance", "citation_provenance", M.citation_provenance],
  ["Contradiction recall", "contradiction_recall", M.contradiction_recall],
  ["Abstention recall", "abstention_recall", M.abstention_recall],
  ["False abstention rate", "false_abstention_rate", M.false_abstention_rate],
];
export default function Metrics({ compact = false }: { compact?: boolean }) {
  return (
    <>
      <div className="ce-met">{(compact ? ROWS.slice(0, 4) : ROWS).map(([l, , r]) => <div key={l}><b>{pct(r)}</b><span>{l}</span><em>{r.numerator} of {r.denominator}</em></div>)}</div>
      <p className="ce-note"><b>What this is.</b> {latest.scope}, run by a rule-based engine with no model call ({latest.run_id}). It checks the pipeline mechanics: time handling, policy versions, exact quotes and abstention. It is not model accuracy and not clinical validation. The same author wrote the engine and the labels, so perfect scores here are expected and prove little.</p>
      <div className="ce-notrun" aria-label="Not run">{latest.not_run.map((x) => <span key={x}>Not run: {x}</span>)}</div>
    </>
  );
}
