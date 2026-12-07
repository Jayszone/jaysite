"use client";
import { useState } from "react";

// A simple ecosystem of who is affected. A hypothesis that needs validation.
const W = [
  { k: "viewers", name: "Viewers", risk: "Reduced trust and relevance.", x: 20 },
  { k: "advertisers", name: "Advertisers", risk: "Wasted budgets and higher acquisition costs.", x: 50 },
  { k: "youtube", name: "YouTube", risk: "Reduced advertiser confidence and potential revenue risk.", x: 80 },
] as const;
export default function Consequences() {
  const [k, setK] = useState<string>("advertisers");
  const w = W.find((x) => x.k === k)!;
  return (
    <div className="g-cons">
      <div className="g-conrow" role="group" aria-label="Who is affected">
        {W.map((x, i) => <div key={x.k} className="g-conitem">{i > 0 && <span className="g-conar" aria-hidden="true" />}<button aria-pressed={k === x.k} onClick={() => setK(x.k)}><b>{x.name}</b><span>{x.risk}</span></button></div>)}
      </div>
      <p className="g-quiet" role="status">Selected: {w.name}. A potential chain that needs validation, not a proven one.</p>
    </div>
  );
}
