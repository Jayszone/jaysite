"use client";
import "./ce.css";
import { useState } from "react";
import { SCENARIOS, compute, type RoiInputs } from "@/lib/ce/roi";

const usd = (n: number) => (n < 0 ? "-" : "") + "$" + Math.round(Math.abs(n)).toLocaleString("en-US");
const FIELDS: { k: keyof RoiInputs; label: string; min: number; max: number; step: number; fmt: (n: number) => string }[] = [
  { k: "admissions", label: "Annual admissions", min: 5000, max: 30000, step: 500, fmt: (n) => n.toLocaleString("en-US") },
  { k: "assistedShare", label: "Share of admissions with assisted review", min: 0.05, max: 1, step: 0.05, fmt: (n) => Math.round(n * 100) + "%" },
  { k: "minutesSaved", label: "Minutes saved per assisted review", min: 0, max: 45, step: 1, fmt: (n) => n + " min" },
  { k: "laborRate", label: "Blended labor cost per hour", min: 40, max: 140, step: 5, fmt: (n) => "$" + n },
  { k: "denialIncidence", label: "Final clinical denials per admission", min: 0, max: 0.06, step: 0.005, fmt: (n) => (n * 100).toFixed(1) + "%" },
  { k: "preventedShare", label: "Share of those denials prevented", min: 0, max: 0.5, step: 0.01, fmt: (n) => Math.round(n * 100) + "%" },
  { k: "netValuePerDenial", label: "Net value per prevented denial", min: 500, max: 8000, step: 250, fmt: (n) => usd(n) },
  { k: "annualCost", label: "Annual solution and implementation cost", min: 20000, max: 400000, step: 10000, fmt: (n) => usd(n) },
];

export default function Roi() {
  const [sc, setSc] = useState("base");
  const [i, setI] = useState<RoiInputs>(SCENARIOS.base.inputs);
  const r = compute(i);
  const choose = (k: string) => { setSc(k); setI(SCENARIOS[k].inputs); };
  const set = (k: keyof RoiInputs, v: number) => { setSc("custom"); setI({ ...i, [k]: v }); };
  const cap = compute({ ...i, capacityRealization: 1 }), cash = compute({ ...i, capacityRealization: 0 });
  return (
    <div className="ce-roi">
      <div className="ce-roi-top">
        <div role="group" aria-label="Scenario" className="ce-snaps">{Object.entries(SCENARIOS).map(([k, s]) => <button key={k} aria-pressed={sc === k} onClick={() => choose(k)}>{s.label}</button>)}</div>
        <p className="ce-hint">{SCENARIOS[sc]?.note ?? "Custom inputs."} Every input is an illustrative assumption, not a sourced hospital figure.</p>
      </div>
      <div className="ce-roi-grid">
        <div className="ce-roi-in">
          {FIELDS.map((f) => <label key={f.k}><span>{f.label}<b>{f.fmt(i[f.k])}</b></span><input type="range" min={f.min} max={f.max} step={f.step} value={i[f.k]} onChange={(e) => set(f.k, +e.target.value)} /></label>)}
          <label><span>Share of released time counted as value<b>{Math.round(i.capacityRealization * 100)}%</b></span><input type="range" min={0} max={1} step={0.05} value={i.capacityRealization} onChange={(e) => set("capacityRealization", +e.target.value)} /></label>
          <div className="ce-snaps" role="group" aria-label="View"><button aria-pressed={i.capacityRealization === 1} onClick={() => set("capacityRealization", 1)}>Capacity-equivalent view</button><button aria-pressed={i.capacityRealization === 0} onClick={() => set("capacityRealization", 0)}>Cash-only view</button></div>
        </div>
        <div className="ce-roi-out" aria-live="polite">
          <table><caption className="sr-only">Modeled annual value</caption><tbody>
            <tr><th scope="row">Reviewer hours released</th><td>{Math.round(r.hours).toLocaleString("en-US")} h</td></tr>
            <tr><th scope="row">Capacity value (hours × rate)</th><td>{usd(r.capacityValue)}</td></tr>
            <tr><th scope="row">Counted as value ({Math.round(i.capacityRealization * 100)}%)</th><td>{usd(r.realizedCapacity)}</td></tr>
            <tr><th scope="row">Denials prevented per year</th><td>{r.preventedDenials.toFixed(1)}</td></tr>
            <tr><th scope="row">Incremental net value of those</th><td>{usd(r.revenue)}</td></tr>
            <tr className="tot"><th scope="row">Total modeled value</th><td>{usd(r.totalValue)}</td></tr>
            <tr><th scope="row">Annual cost</th><td>{usd(i.annualCost)}</td></tr>
            <tr className="tot"><th scope="row">Modeled net</th><td>{usd(r.net)}</td></tr>
            <tr><th scope="row">Illustrative ROI</th><td>{(r.roi * 100).toFixed(1)}%</td></tr>
          </tbody></table>
          <p className="ce-hint"><b>Capacity is not cash.</b> Hours released only become savings if staff time is reduced or redeployed. Capacity-equivalent net: {usd(cap.net)}. Cash-only net: {usd(cash.net)}.</p>
          <p className="ce-hint">Break-even: with no capacity value counted, about {Math.ceil(cash.breakEvenDenials)} prevented denials a year cover the cost (currently {r.preventedDenials.toFixed(0)}).</p>
        </div>
      </div>
      <details className="ce-ledger"><summary>Formulas and assumption ledger</summary>
        <p>Hours = admissions × assisted share × minutes ÷ 60. Capacity value = hours × labor rate. Prevented denials = admissions × denial incidence × prevented share. Incremental value = prevented denials × net value per denial. Net = counted capacity value + incremental value − annual cost. ROI = net ÷ cost.</p>
        <p>One review per admission is assumed. The denial incidence is a final clinical denial rate, not an initial denial rate, so appeal rework and recovered revenue are not counted twice. One-time integration cost is folded into the annual figure here. None of this is a measured or causal result.</p>
      </details>
    </div>
  );
}
