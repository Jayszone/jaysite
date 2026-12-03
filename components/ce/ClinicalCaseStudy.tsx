import Link from "next/link";
import "./ce.css";
import CeNav from "./Nav";
import Cutaway from "./Cutaway";
import Layer from "./Layer";
import Workspace from "./Workspace";
import Metrics from "./Metrics";
import Roi from "./Roi";

const BASE = "/work/clinical-evidence-intelligence";
const DOCS: [string, string, boolean?][] = [["ED note", "Day 1 · 06:55"], ["Admission order", "Day 1 · 08:35"], ["Progress note", "Day 2 · 09:20"], ["Nursing flowsheet", "Day 2 · 10:02"], ["Nursing note", "Day 2 · 11:40"], ["ED note, amended", "Day 2 · 14:20", true]];
const PHASES: [string, string][] = [["Weeks 1–3", "Observe the workflow, align stakeholders, collect a baseline, and get data and security approval."], ["Weeks 4–7", "Evaluate retrospectively on authorized cases with clinician adjudication."], ["Weeks 8–10", "Shadow mode. The tool runs but influences no decision."], ["Weeks 11–14", "Limited pilot, after sign-off."], ["Week 15 on", "Phased expansion only after safety, quality, adoption and economics gates are met."]];

export default function ClinicalCaseStudy() {
  return (
    <div className="ce">
      <div className="ce-sheet">
        <CeNav current="overview" />

        <section className="ce-hero" aria-labelledby="ce-h1">
          <div>
            <p className="ce-lab">Independent product experiment · December 2026</p>
            <h1 id="ce-h1" className="ce-h1" style={{ marginTop: 18 }}>Every clinical decision deserves a coherent record.</h1>
            <p className="ce-p">An independent experiment in longitudinal evidence reasoning for hospital utilization management.</p>
            <div className="ce-cta"><a className="ce-btn pri" href="#journey">Explore the patient journey</a><Link className="ce-btn sec" href={`${BASE}/workspace`}>Open the clinical workspace</Link></div>
            <p className="ce-fine">Imagined for a hospital customer environment of the kind Optum serves. Not affiliated with, endorsed by or built with Optum or OpenAI. Synthetic data only. No impact has been measured.</p>
          </div>
          <Cutaway interactive={false} />
        </section>

        <section className="ce-sec" aria-labelledby="ce-prob">
          <p className="ce-lab">The problem</p>
          <h2 id="ce-prob" className="ce-h2" style={{ marginTop: 14 }}>A chart is not one document. It keeps changing.</h2>
          <p className="ce-p">A utilization reviewer checks whether the record supports a hospital stay. Notes, orders and measurements arrive over days, some contradict each other, and some are amended after the fact. Each review rebuilds that picture from the start.</p>
          <ul className="ce-tiles" aria-label="Example record, synthetic">{DOCS.map(([t, w, am]) => <li key={t} className={`ce-doc${am ? " amend" : ""}`}><b>{t}</b><span>{w}</span><i aria-hidden="true" /></li>)}</ul>
          <div className="ce-cols">
            <div><h3>Care and coverage are different jobs</h3><p>Clinical care decides what a patient needs. Coverage review checks whether the documentation supports a stay under a given policy. This experiment touches only the second, and only to organize evidence for a person.</p></div>
            <div><h3>The hypothesis, and what exists already</h3><p>Tools already stratify cases, summarize charts, improve documentation and map criteria. Optum&apos;s Case Advisor, for one, says it pulls key medical facts and links them to cited research for physician advisors. The open question is narrower: does keeping evidence versioned over time improve accuracy and speed compared with simpler approaches? That is untested.</p></div>
          </div>
          <div className="ce-stat"><b>$25.7B</b><p>Premier&apos;s headline estimate of what claims adjudication costs providers. This is context, not a market size or a savings projection, and it is a survey estimate.</p></div>
        </section>

        <section className="ce-sec" id="journey" aria-labelledby="ce-j">
          <p className="ce-lab">The hospital</p>
          <h2 id="ce-j" className="ce-h2" style={{ marginTop: 14 }}>One patient, one record, three days.</h2>
          <p className="ce-p">A synthetic 68-year-old admitted with pneumonia. Step through four moments. Each opens the real workspace in that state.</p>
          <div style={{ marginTop: 32 }}><Cutaway /></div>
        </section>

        <section className="ce-sec" aria-labelledby="ce-l">
          <p className="ce-lab">The intelligence layer</p>
          <h2 id="ce-l" className="ce-h2" style={{ marginTop: 14 }}>From scattered notes to cited findings.</h2>
          <p className="ce-p">Every finding points at exact quotes in the documents that had arrived. Select a criterion to see which ones, including the sources that disagree. This is a factual trace, not the model&apos;s private reasoning.</p>
          <div style={{ marginTop: 28 }}><Layer /></div>
        </section>

        <section className="ce-sec" aria-labelledby="ce-w">
          <p className="ce-lab">The product</p>
          <h2 id="ce-w" className="ce-h2" style={{ marginTop: 14 }}>A review workspace, not a chatbot.</h2>
          <p className="ce-p">This is the working application, scripted. Switch snapshots to see the record as it stood on each day. A new note never rewrites an earlier review.</p>
          <div style={{ marginTop: 28 }}><Workspace embedded /></div>
          <p style={{ marginTop: 16 }}><Link className="ce-link" href={`${BASE}/workspace`}>Open the full workspace →</Link></p>
        </section>

        <section className="ce-sec" aria-labelledby="ce-e">
          <p className="ce-lab">The evaluation</p>
          <h2 id="ce-e" className="ce-h2" style={{ marginTop: 14 }}>What has been checked, and what has not.</h2>
          <Metrics compact />
          <p style={{ marginTop: 16 }}><Link className="ce-link" href={`${BASE}/evaluation`}>See the full report and planned test matrix →</Link></p>
        </section>

        <section className="ce-sec" aria-labelledby="ce-d">
          <p className="ce-lab">Deployment and economics</p>
          <h2 id="ce-d" className="ce-h2" style={{ marginTop: 14 }}>How it could roll out, and what it might be worth.</h2>
          <p className="ce-p">A planning sketch for a fictional 300-bed hospital: 15,000 admissions a year. None of this is completed work.</p>
          <ol className="ce-plan" aria-label="Rollout plan, planning assumptions">{PHASES.map(([w, t]) => <li key={w}><b>{w}</b>{t}</li>)}</ol>
          <Roi />
        </section>

        <section className="ce-sec ce-close" aria-labelledby="ce-c">
          <h2 id="ce-c" className="ce-h2">Designed to support clinical judgment, not replace it.</h2>
          <p className="ce-p">It organizes evidence, shows its sources and says when it does not know. A person reviews, decides and is accountable.</p>
          <p className="ce-p" style={{ fontSize: 15 }}><Link className="ce-link" href={`${BASE}/methodology`}>Methods, sources and limitations</Link> · Designed and built by Jay Naik as an independent product experiment.</p>
        </section>
      </div>
    </div>
  );
}
