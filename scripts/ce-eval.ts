import { createHash } from "node:crypto";
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { CASES, assess, validate, MODE_LABEL } from "../lib/ce/engine";
import { GOLD } from "../evals/ce/gold";

// Runs the rule engine over the hand-authored fixtures and compares to gold labels. This is a fixture check of the
// pipeline mechanics. It is not model performance and not clinical validation. Live model mode: not run.
const ratio = (n: number, d: number) => ({ numerator: n, denominator: d, value: d ? n / d : null });
let critCorrect = 0, critTotal = 0, goldRefs = 0, foundRefs = 0, prod = 0, prodValid = 0, goldConf = 0, foundConf = 0, needAbst = 0, gotAbst = 0, falseAbst = 0, ctxTotal = 0, valErrors = 0;
const per: Record<string, { tp: number; fp: number; fn: number }> = {};
const bump = (s: string, k: "tp" | "fp" | "fn") => { (per[s] ||= { tp: 0, fp: 0, fn: 0 })[k]++; };
const slices: Record<string, { correct: number; total: number }> = {};
for (const g of GOLD) {
  const c = CASES.find((x) => x.case_id === g.case_id)!; const s = c.snapshots.find((x) => x.snapshot_id === g.snapshot_id)!;
  const a = assess(c, s); valErrors += validate(a, c, s).filter((i) => i.level === "error").length;
  if (g.abstain) { needAbst++; if (a.abstain_reason) gotAbst++; continue; }
  ctxTotal++; if (a.abstain_reason) falseAbst++;
  for (const [cid, exp] of Object.entries(g.criteria!)) {
    const f = a.findings.find((x) => x.criterion_id === cid); critTotal++;
    const ok = f?.status === exp.status; if (ok) critCorrect++;
    (slices[c.scenario] ||= { correct: 0, total: 0 }).total++; if (ok) slices[c.scenario].correct++;
    for (const st of new Set([exp.status, f?.status])) { if (!st) continue; if (exp.status === st && f?.status === st) bump(st, "tp"); else if (f?.status === st) bump(st, "fp"); else bump(st, "fn"); }
    const got = new Set([...(f?.supporting_refs ?? []), ...(f?.contrary_refs ?? [])].map((r) => r.source_id));
    for (const sid of exp.sources) { goldRefs++; if (got.has(sid)) foundRefs++; }
    for (const r of [...(f?.supporting_refs ?? []), ...(f?.contrary_refs ?? [])]) { prod++; const ev = c.events.find((e) => e.event_id === r.event_id); if (ev && ev.text.slice(r.start_offset, r.end_offset) === r.exact_quote) prodValid++; }
    if (exp.status === "conflicting") { goldConf++; if (f?.status === "conflicting") foundConf++; }
  }
}
const text = readFileSync("lib/ce/data.ts", "utf8") + readFileSync("evals/ce/gold.ts", "utf8");
const result = {
  run_id: `fixture-${new Date().toISOString().slice(0, 10)}`, generated_at: new Date().toISOString(), mode: "rule-based simulation (no model call)", mode_label: MODE_LABEL,
  corpus_hash: createHash("sha256").update(text).digest("hex").slice(0, 16),
  scope: `${GOLD.length} snapshots across ${new Set(GOLD.map((g) => g.case_id)).size} hand-authored synthetic cases`,
  caveats: ["Fixture check of pipeline mechanics, not model performance.", "Labels are synthetic and not clinician-validated.", "The engine and the gold labels were written by the same author, so high scores here are expected and prove little.", "The 100-case benchmark and live model runs have not been run."],
  metrics: {
    criterion_exact_match: ratio(critCorrect, critTotal),
    evidence_recall: ratio(foundRefs, goldRefs),
    citation_provenance: ratio(prodValid, prod),
    contradiction_recall: ratio(foundConf, goldConf),
    abstention_recall: ratio(gotAbst, needAbst),
    false_abstention_rate: ratio(falseAbst, ctxTotal),
    validator_errors: valErrors,
  },
  per_status: Object.fromEntries(Object.entries(per).map(([k, v]) => [k, { precision: ratio(v.tp, v.tp + v.fp), recall: ratio(v.tp, v.tp + v.fn) }])),
  by_scenario: Object.fromEntries(Object.entries(slices).map(([k, v]) => [k, ratio(v.correct, v.total)])),
  not_run: ["Live model assessment", "100-case synthetic benchmark", "Citation entailment (needs human adjudication)", "Critical omission and unsupported-statement audit", "Latency, tokens and cost"],
};
mkdirSync("evals/ce/results", { recursive: true });
writeFileSync("evals/ce/results/latest.json", JSON.stringify(result, null, 2) + "\n");
console.log(JSON.stringify(result.metrics, null, 2));
