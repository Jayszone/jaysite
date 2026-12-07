"use client";
import { useState } from "react";

const PH = [
  { n: "01", t: "Understand", d: "Integrate narrative-aware creative analysis into existing advertiser workflows." },
  { n: "02", t: "Improve", d: "Add exploratory audience research, creative restructuring and experiment design." },
  { n: "03", t: "Learn", d: "Connect recommendations to actual campaign outcomes and viewer experience." },
] as const;
export default function Roadmap() {
  const [p, setP] = useState(0);
  return (
    <div>
      <div className="g-road" role="group" aria-label="Implementation phases">
        {PH.map((x, i) => <button key={x.t} aria-pressed={p === i} onClick={() => setP(i)}><small>{x.n}</small><b>{x.t}</b></button>)}
      </div>
      <p className="g-phase g-fade" key={p}>{PH[p].d}</p>
      <p className="g-quiet">Start with a narrowly scoped pilot. Check model findings against human reviewers.</p>
    </div>
  );
}
