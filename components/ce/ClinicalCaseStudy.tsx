import Link from "next/link";
import "./story.css";
import CeNav from "./Nav";
import Model from "./Model";
import Shift from "./Shift";
import Experience from "./Experience";
import Ontology from "./Ontology";
import latest from "@/evals/ce/results/latest.json";

const BASE = "/work/clinical-evidence-intelligence";
const STEPS: [string, string[], boolean?][] = [
  ["Patient admission", ["ED note", "Admission order"]],
  ["Clinical documentation", ["Progress notes", "Nursing records", "Amendments"]],
  ["Utilization review", ["Nurse checks the record", "against the policy"]],
  ["Physician advisor", ["Rebuilds the clinical", "context from scratch"], true],
  ["Payer determination", ["Insurer decides", "from what was sent"]],
];
const STATS: [string, string, string, string][] = [
  ["$25.7B", "What claims adjudication cost U.S. hospitals, health systems and post-acute providers in 2023.", "Premier national survey, published February 2025.", "Self-reported, and across all claim types. It isn’t specific to inpatient claims or to utilization review, and it counts cost after an initial denial."],
  ["~15%", "Share of claims initially denied in the same survey, with some cases as high as 49%.", "Premier national survey, 2023 data.", "All claims. Prior authorization denials are a different measure and are left out here."],
  ["~70%", "Share of denials the survey says were overturned and paid, after an average of three rounds of review of 45 to 60 days each.", "Premier national survey, 2023 data.", "It shows the effort of recovering payment. It doesn’t say how many denials involved inpatient medical necessity."],
];
const OPTIONS: [string, string, boolean?][] = [
  ["Prior authorization", "Happens before care, with different inputs and timing. The record that keeps changing matters less here."],
  ["Concurrent utilization review", "Happens during the stay, while the record keeps changing and the review has to be repeated. This is where continuity of evidence matters most.", true],
  ["Documentation gap detection", "Useful and already well served. Here, a gap is an output of evidence review, not a separate product."],
  ["Denials and appeals", "Works after the fact, on a record that is already fixed. It can later reuse the same evidence trace."],
];
const OUTCOMES: [string, string, string, string][] = [
  ["Efficiency", "Less repeated review effort and administrative burden.", "Would measure", "review duration, throughput, and time spent finding the relevant evidence."],
  ["Reliability", "Correct evidence extraction, criterion-level reasoning, valid citations, contradiction detection, and knowing when not to answer.", "Would measure", "the metrics in the deep dive. So far only a fixture check has run."],
  ["Clinical trust", "A person keeps the judgment. The evidence is visible, every review action is accountable, and patient privacy is designed in.", "Would measure", "how often reviewers accept, challenge or amend a finding, and why."],
  ["Enterprise scale", "Fits the workflow a hospital already has. The reusable parts carry over to the next organization.", "Reusable", "event processing, evidence references, the evaluation harness and the workspace. Configured per hospital: EHR mapping, policies, workflow and permissions."],
];
const JOURNEY: [string, string, string?][] = [["Prototype", "This experiment, on synthetic data.", "Here now"], ["Retrospective validation", "Authorized past cases, judged by clinicians."], ["Shadow deployment", "Runs alongside reviewers and influences no decision."], ["Controlled clinical pilot", "A limited launch, after sign-off."], ["Expansion", "Phased, only after safety, quality, adoption and economics gates."]];
const m = latest.metrics.criterion_exact_match;

export default function ClinicalCaseStudy() {
  return (
    <div className="cs">
      <div className="cs-sheet">
        <CeNav current="overview" />

        {/* 1 · the opportunity */}
        <section className="cs-hero" aria-labelledby="cs-h1">
          <div>
            <h1 id="cs-h1" className="cs-h1">What if clinical intelligence followed the patient?</h1>
            <p className="cs-lede">An exploration of how frontier AI could transform hospital utilization management, helping clinicians move from fragmented medical records to continuous, evidence-grounded understanding.</p>
            <p className="cs-ctx">Independent enterprise AI product experiment, informed by prior experience building AI for UnitedHealth&apos;s claims and appeals workflows.</p>
            <div className="cs-cta"><a className="cs-btn" href="#decision">See the idea</a><Link className="cs-link" href={`${BASE}/workspace`}>Explore the clinical workspace</Link></div>
          </div>
          <Model />
        </section>

        {/* 2 · the enterprise problem */}
        <section className="cs-sec" aria-labelledby="cs-p">
          <h2 id="cs-p" className="cs-h2" style={{ maxWidth: "18ch" }}>One patient. Multiple systems. Repeated decisions.</h2>
          <p className="cs-lede" style={{ marginTop: 20 }}>A hospital produces a great deal of clinical information during a stay. Utilization review nurses and physician advisors have to interpret it, judge whether it supports the admission, and explain the evidence to insurers. Our working hypothesis is that scattered information, changing conditions and varying coverage requirements cause repeated review and leave room for documentation gaps.</p>
          <ol className="cs-flow" aria-label="Utilization management workflow">
            {STEPS.map(([t, l, key]) => <li key={t} className={`cs-step${key ? " is-key" : ""}`}><h3>{t}</h3><ul>{l.map((x) => <li key={x}>{x}</li>)}</ul></li>)}
          </ol>
          <div className="cs-rebuild"><svg viewBox="0 0 120 36" aria-hidden="true"><path d="M112 4 C 80 34, 40 34, 8 4" fill="none" stroke="#D95823" strokeWidth="2" strokeDasharray="4 4" /><path d="M8 4 l7 1 m-7 -1 l2 7" fill="none" stroke="#D95823" strokeWidth="2" /></svg><p>At the physician advisor step, someone who was not at the bedside has to rebuild days of context from separate notes.</p></div>

          <div className="cs-chain" aria-label="Context from one survey, attached to the objects it describes">
            <div className="cs-cn is-none"><small className="k">Encounter</small><b>The record</b><p>Where the evidence is created and keeps changing. The object this experiment models.</p></div>
            {([["Claim", 0], ["Denial", 1], ["Appeal", 2]] as const).map(([k, i]) => <div className="cs-cn" key={k}><small className="k">{k}</small><b>{STATS[i][0]}</b><p>{STATS[i][1]}</p><small className="s"><span style={{ fontWeight: 600 }}>{STATS[i][2]}</span> {STATS[i][3]}</small></div>)}
          </div>

          <div className="cs-pick">
            <div>
              <h3 className="cs-h3">Where to intervene</h3>
              <p className="cs-body" style={{ marginTop: 14 }}>Four places in the revenue cycle looked worth a closer look. We chose concurrent review. These are product judgments, not measured results.</p>
              <ul className="cs-why">
                <li><b>Clinician relevance.</b> Reviewer and advisor need the same thing: what the record shows now, and what changed.</li>
                <li><b>Business impact.</b> Repeated review is where time goes, and a gap found early is cheaper than an appeal later. A hypothesis to test.</li>
                <li><b>Frontier AI.</b> Reading long, messy, changing documents and tying every claim to its source suits long-context reasoning with verification.</li>
                <li><b>Feasibility.</b> Synthetic data lets us build and test the whole loop with a person in every decision.</li>
              </ul>
            </div>
            <div>
              <ul className="cs-opts">{OPTIONS.map(([t, d, pick]) => <li key={t} className={pick ? "is-pick" : ""}><b>{t}{pick && <em>Chosen</em>}</b><span>{d}</span></li>)}</ul>
              <p className="cs-body" style={{ marginTop: 20, fontSize: 14.5 }}>Optum Case Advisor, Epic Penny and Xsolis already address important parts of this workflow. The experiment asks something narrower: can a different architecture, one record that evolves through the stay, give better continuity, reasoning and reliability? <Link className="cs-link" href={`${BASE}/deep-dive#competitive`}>Competitive research</Link></p>
            </div>
          </div>
        </section>

        {/* 3 · the product decision */}
        <section className="cs-dark" id="decision" aria-labelledby="cs-d">
          <h2 id="cs-d" className="cs-h2" style={{ maxWidth: "18ch" }}>From fragmented records to continuous understanding.</h2>
          <p className="cs-lede cs-body" style={{ marginTop: 20, fontSize: "1.15rem" }}>Rather than reconstructing the patient&apos;s clinical context every time a review starts, keep a versioned clinical understanding that evolves through the stay.</p>
          <Shift />
        </section>

        {/* 3b · the model */}
        <section className="cs-sec" id="ontology" aria-labelledby="cs-o">
          <h2 id="cs-o" className="cs-h2" style={{ maxWidth: "24ch" }}>The model of the hospital.</h2>
          <p className="cs-lede" style={{ marginTop: 20 }}>One patient object with linked documents, findings and actions. Functions read it and suggest. Only a person&apos;s action writes to it. The model is the types in this prototype, on synthetic data. Real permissions and the payer determination are proposed.</p>
          <Ontology />
        </section>

        {/* 4 · the product experience */}
        <section className="cs-sec" id="experience" aria-labelledby="cs-x">
          <h2 id="cs-x" className="cs-h2" style={{ maxWidth: "26ch" }}>See what changed. Understand why it matters.</h2>
          <p className="cs-lede" style={{ marginTop: 20 }}>The patient object view: one synthetic patient, its linked documents, findings and actions. The object updates through the stay and is not rebuilt. Scroll to move through the stay, or pick a stage yourself.</p>
          <Experience />
          <p style={{ marginTop: 20 }}><Link className="cs-link" href={`${BASE}/workspace`}>Explore the clinical workspace →</Link></p>
        </section>

        {/* 5 · from prototype to enterprise deployment */}
        <section className="cs-sec is-last" aria-labelledby="cs-e">
          <h2 id="cs-e" className="cs-h2" style={{ maxWidth: "20ch" }}>Built for clinical trust. Designed for enterprise scale.</h2>
          <div className="cs-outs">{OUTCOMES.map(([t, d, k, m2]) => <div className="cs-out" key={t}><h3>{t}</h3><p>{d}</p><small><b>{k}:</b> {m2}</small></div>)}</div>
          <ol className="cs-jny" aria-label="Proposed deployment journey, a planning assumption">{JOURNEY.map(([t, d, now]) => <li key={t} className={`cs-jn${now ? " now" : ""}`}><h3>{t}</h3><p>{d}</p>{now && <small>{now}</small>}</li>)}</ol>
          <div className="cs-key" aria-label="What each kind of number means">
            <div><b><i style={{ background: "#176C65" }} />Measured</b><span>So far only a fixture check of the mechanics: {m.numerator} of {m.denominator} criteria matched on synthetic cases. It isn&apos;t model accuracy.</span></div>
            <div><b><i style={{ background: "#D95823" }} />Proposed targets</b><span>For example 98% citation provenance. Gates to design against, not results.</span></div>
            <div><b><i style={{ background: "#946100" }} />Illustrative</b><span>The return calculator uses invented inputs. Released time is not cash.</span></div>
            <div><b><i style={{ background: "#5b6a62" }} />Plans</b><span>The rollout is a planning sketch. None of it has happened.</span></div>
          </div>
          <div className="cs-end"><Link className="cs-btn" href={`${BASE}/deep-dive`}>Research and technical deep dive</Link><Link className="cs-link" href={`${BASE}/workspace`}>Explore the clinical workspace</Link><span className="cs-note">Designed and built by Jay Naik.</span></div>
        </section>
      </div>
    </div>
  );
}
