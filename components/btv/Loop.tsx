"use client";
import { useEffect, useState } from "react";
import { reduced } from "./Stages";

// A potential causal mechanism that needs validation. Each stakeholder shows what is at stake for them.
const WHO = [
  { k: "viewers", name: "Viewers", risk: "Lower relevance, satisfaction and trust." },
  { k: "advertisers", name: "Advertisers", risk: "Wasted budgets and higher customer acquisition costs." },
  { k: "youtube", name: "YouTube", risk: "Reduced advertiser confidence and potential long-term revenue risk." },
] as const;
const LOOP = ["Cheaper production", "Ineffective creative", "Poor advertiser outcomes", "Reduced investment", "Platform revenue risk"];
export default function Loop() {
  const [who, setWho] = useState<string>("advertisers"), [i, setI] = useState(reduced() ? -1 : 0), [play, setPlay] = useState(true);
  useEffect(() => { if (!play || reduced()) return; const id = setInterval(() => setI((x) => (x + 1) % LOOP.length), 1400); return () => clearInterval(id); }, [play]);
  const w = WHO.find((x) => x.k === who)!;
  return (
    <div className="g-loopbox">
      <ol className="g-chain" aria-label="Potential feedback loop">{LOOP.map((s, n) => <li key={s} className={n === i ? "on" : ""}>{s}</li>)}</ol>
      <p className="g-quiet">A potential mechanism that requires validation. <button className="g-link" onClick={() => { setPlay(!play); }} aria-pressed={!play}>{play ? "Pause" : "Play"} loop</button></p>
      <div className="g-tri" role="group" aria-label="Who is affected">
        {WHO.map((x) => <button key={x.k} aria-pressed={who === x.k} onClick={() => setWho(x.k)}>{x.name}</button>)}
      </div>
      <p className="g-risk g-fade" key={who} role="status">{w.risk}</p>
    </div>
  );
}
