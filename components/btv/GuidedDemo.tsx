"use client";
import "./btv.css";
import Link from "next/link";
import { useState } from "react";
import Art from "./Art";
import { DURATION, MARKERS, SCENES, VARIANTS, fmt, sceneAt } from "@/lib/btv/data";

// One guided interaction. Drag the timeline. The insight changes at the moment the product finally appears.
export default function GuidedDemo() {
  const [t, setT] = useState(150);
  const [view, setView] = useState<"alt" | "analysis" | null>(null);
  const s = sceneAt(t), late = t >= MARKERS.firstProduct;
  const obs = s.obs.slice(0, 3);
  return (
    <div className="btv-gd">
      <div className="btv-gd-top"><span style={{ font: "600 1.05rem var(--serif)", color: "#f1ece1" }}>Creative Intelligence Lab</span><span>Curated demonstration · prepared observations</span></div>
      <div className="btv-stage"><Art kind={s.art} label={`Stand-in photograph, scene ${s.n}: ${s.title}`} /><div className="btv-cap"><b>{fmt(t)}</b> {s.narration}</div>{s.product !== "none" && <span className="btv-prod">Product on screen</span>}</div>
      <div className="btv-gd-ctl">
        <input type="range" min={0} max={DURATION} step={1} value={t} onChange={(e) => setT(+e.target.value)} aria-label="Scrub the advertisement" aria-valuetext={`${fmt(t)} of ${fmt(DURATION)}, scene ${s.n}`} />
        <div className="btv-gd-lab"><span>0:00</span><span>{late ? <b>Product on screen</b> : `Product reveal at ${fmt(MARKERS.firstProduct)}`}</span><span>{fmt(DURATION)}</span></div>
      </div>
      <div className="btv-insight" aria-live="polite">
        <p className="k">Your creative insight</p>
        <h3>{late ? "The product appears too late in the story." : "Still no sign of what is being sold."}</h3>
        <p>{late ? `It first appears at ${fmt(MARKERS.firstProduct)}, ${Math.round((MARKERS.firstProduct / DURATION) * 100)}% of the way through. Test whether introducing the value proposition earlier improves commercial outcomes.` : `${fmt(t)} in, no product or brand has appeared. Drag the timeline forward to see when one does.`}</p>
        <div className="btv-actions"><button aria-pressed={view === "alt"} onClick={() => setView(view === "alt" ? null : "alt")}>Explore alternatives</button><button aria-pressed={view === "analysis"} onClick={() => setView(view === "analysis" ? null : "analysis")}>View analysis</button><Link href="/work/beyond-the-view/lab" className="pri">Open the full studio</Link></div>
        {view === "alt" && <div className="btv-gd-panel">{VARIANTS.map((v) => <div key={v.id}><Art kind={v.board[0].art} /><b>{v.label} · {v.name}</b>{v.duration}. {v.rationale.split(". ")[0]}.</div>)}</div>}
        {view === "analysis" && <ul className="btv-gd-obs">{obs.map((o) => <li key={o.id}><span className={`btv-tag k-${o.kind}`}>{o.kind === "fact" ? "Observed" : o.kind === "interpretation" ? "Interpretation" : "Hypothesis"}</span> {o.text}</li>)}<li style={{ color: "#a8a294" }}>Scene {s.n}, {fmt(s.start)} to {fmt(s.end)}. Each finding carries its evidence and uncertainty in the full studio.</li></ul>}
      </div>
    </div>
  );
}
