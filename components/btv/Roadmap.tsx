"use client";
import { useState } from "react";

const PH = [
  { n: "01", t: "Validate", d: "Pilot narrative intelligence with existing advertisers." },
  { n: "02", t: "Integrate", d: "Connect research and creative refinement to Asset Studio." },
  { n: "03", t: "Scale", d: "Learn from campaign experiments and explore premium production and creator workflows." },
] as const;
export default function Roadmap() {
  const [p, setP] = useState(0);
  return (
    <div>
      <div className="g-road" role="group" aria-label="Implementation stages">
        {PH.map((x, i) => <button key={x.t} aria-pressed={p === i} onClick={() => setP(i)}><small>{x.n}</small><b>{x.t}</b></button>)}
      </div>
      <p className="g-phase g-fade" key={p}>{PH[p].d}</p>
    </div>
  );
}
