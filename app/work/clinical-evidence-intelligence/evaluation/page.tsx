import type { Metadata } from "next";
import "@/components/ce/ce.css";
import CeNav from "@/components/ce/Nav";
import Metrics from "@/components/ce/Metrics";
import latest from "@/evals/ce/results/latest.json";
export const metadata: Metadata = { title: "Evaluation · Clinical Evidence Intelligence", description: "What was checked, what was not run, and the planned test matrix." };
type R = { numerator: number; denominator: number; value: number | null };
const pct = (r: R) => (r.value === null ? "n/a" : Math.round(r.value * 1000) / 10 + "%");
const MATRIX: [string, number][] = [["Strong supporting evidence", 25], ["Insufficient evidence", 20], ["Missing documentation", 20], ["Contradictory", 15], ["Evolving across snapshots", 15], ["Unavailable or wrong policy", 5]];
const GATES: [string, string][] = [["Citation provenance", "98%"], ["Evidence recall", "95%"], ["Criterion accuracy", "95%"], ["Contradiction recall", "90%"], ["Abstention recall", "95%"], ["Critical failures observed on the test set", "0"]];
export default function Page() {
  const ps = latest.per_status as Record<string, { precision: R; recall: R }>, sc = latest.by_scenario as Record<string, R>;
  return (
    <div className="ce"><div className="ce-sheet"><CeNav current="evaluation" />
      <div className="ce-pad">
        <p className="ce-lab">Experiment report · {latest.run_id} · {latest.mode_label}</p>
        <h1 className="ce-h2" style={{ marginTop: 10 }}>Evaluation</h1>
        <p className="ce-p">Read this as a status report. The only numbers below come from the exported file <code>evals/ce/results/latest.json</code>. Everything else is marked not run.</p>
        <Metrics />
        <h2 className="ce-h2" style={{ fontSize: "1.6rem", marginTop: 56 }}>By status</h2>
        <div className="ce-tablewrap"><table className="ce-table"><thead><tr><th>Status</th><th>Precision</th><th>Recall</th></tr></thead><tbody>
          {Object.entries(ps).map(([k, v]) => <tr key={k}><td>{k}</td><td className="num">{pct(v.precision)} ({v.precision.numerator}/{v.precision.denominator})</td><td className="num">{pct(v.recall)} ({v.recall.numerator}/{v.recall.denominator})</td></tr>)}</tbody></table></div>
        <h2 className="ce-h2" style={{ fontSize: "1.6rem", marginTop: 40 }}>By scenario</h2>
        <div className="ce-tablewrap"><table className="ce-table"><thead><tr><th>Scenario slice</th><th>Criterion exact match</th></tr></thead><tbody>
          {Object.entries(sc).map(([k, v]) => <tr key={k}><td>{k}</td><td className="num">{pct(v)} ({v.numerator}/{v.denominator})</td></tr>)}</tbody></table></div>
        <h2 className="ce-h2" style={{ fontSize: "1.6rem", marginTop: 56 }}>Planned test matrix · not run</h2>
        <p className="ce-p">A deterministic benchmark of 100 synthetic cases from documented templates, with held-out template families, multiple snapshots where it applies, and adversarial cases (embedded instructions, invalid citations, wrong-patient references, corrections, future data). Gold labels would be set independently of model output, and marked synthetic and not clinician-validated.</p>
        <div className="ce-tablewrap"><table className="ce-table"><thead><tr><th>Case family</th><th>Planned cases</th><th>Status</th></tr></thead><tbody>{MATRIX.map(([k, n]) => <tr key={k}><td>{k}</td><td className="num">{n}</td><td>Not run</td></tr>)}</tbody></table></div>
        <h2 className="ce-h2" style={{ fontSize: "1.6rem", marginTop: 56 }}>Provisional engineering gates</h2>
        <p className="ce-p">Targets to design against, not achieved values and not clinical launch criteria.</p>
        <div className="ce-tablewrap"><table className="ce-table"><thead><tr><th>Measure</th><th>Target</th><th>Observed</th></tr></thead><tbody>{GATES.map(([k, v]) => <tr key={k}><td>{k}</td><td className="num">{v}</td><td>Not run</td></tr>)}</tbody></table></div>
        <h2 className="ce-h2" style={{ fontSize: "1.6rem", marginTop: 56 }}>Architectures to compare</h2>
        <ol className="ce-ol"><li>Full-context prompt.</li><li>Retrieval only.</li><li>Structured temporal store, deterministic checks and retrieval.</li><li>The proposed approach: frontier-model reasoning with verification.</li></ol>
        <p className="ce-p">Model, evidence, case splits and token budget would be held constant. Each run would record the model, prompt, corpus hash, latency, tokens and errors. Vendor outcome claims are claims, not comparative evidence, and nothing here compares against any competitor. Citation entailment needs clinician adjudication before it means anything.</p>
      </div></div></div>
  );
}
