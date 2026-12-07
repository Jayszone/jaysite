"use client";
import { useState } from "react";

const PH = [
  { n: "Phase 1", t: "Understand", d: "Integrate multimodal narrative analysis into existing advertiser workflows. Validate findings against expert human assessments.", s: "Success: analysis agrees with expert reviewers." },
  { n: "Phase 2", t: "Validate", d: "Introduce exploratory audience research, assisted creative improvement and controlled experimentation.", s: "Success: recommendations lead to measurable test lifts." },
  { n: "Phase 3", t: "Learn", d: "Connect creative recommendations to actual campaign outcomes and viewer satisfaction.", s: "Success: findings hold up against real outcomes." },
] as const;
const ARCH: [string, string][] = [
  ["Creative ingestion", "Upload an ad or pull it from Asset Studio."], ["Gemini multimodal intelligence", "Reads video, audio and text with timestamps."], ["Narrative understanding", "Scenes, product visibility, messaging and claim risks."], ["Audience research", "Synthetic archetypes generate hypotheses."], ["Creative optimization", "Alternative directions, checked against policy."], ["Experimentation", "Controlled tests against a cleared baseline."], ["Performance feedback", "Real outcomes flow back and calibrate the rest."],
];
export default function Roadmap() {
  const [p, setP] = useState(0), [a, setA] = useState(1);
  return (
    <div>
      <div className="g-road" role="group" aria-label="Implementation phases">
        {PH.map((x, i) => <button key={x.t} aria-pressed={p === i} onClick={() => setP(i)}><small>{x.n}</small><b>{x.t}</b></button>)}
      </div>
      <p className="g-phase g-fade" key={p}>{PH[p].d} <span className="g-quiet">{PH[p].s}</span></p>
      <h3 className="g-h3" style={{ marginTop: 32 }}>Simplified architecture</h3>
      <ol className="g-arch" aria-label="Architecture">{ARCH.map(([n], i) => <li key={n}><button aria-pressed={a === i} onClick={() => setA(i)}>{n}</button></li>)}</ol>
      <p className="g-quiet g-fade" key={a} role="status">{ARCH[a][0]}: {ARCH[a][1]}</p>
    </div>
  );
}
