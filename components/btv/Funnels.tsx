"use client";
import { useState } from "react";
import { DEFAULTS, calc, breakEvenReach, type Camp } from "@/lib/btv/econ";

const money = (n: number) => Number.isFinite(n) ? `$${Math.round(n).toLocaleString()}` : "n/a";
const sq = (n: number, max: number) => `${Math.max(3, Math.sqrt(n / Math.max(max, 1e-9)) * 100)}%`;
// Everything here is hypothetical. Bar widths use a square-root scale so small stages stay visible.
export default function Funnels({ compact = false }: { compact?: boolean }) {
  const [a, setA] = useState<Camp>(DEFAULTS[0]), [b, setB] = useState<Camp>({ ...DEFAULTS[1], conversion: DEFAULTS[0].conversion }), [adv, setAdv] = useState(false);
  const set = (f: Partial<Camp>, which: "a" | "b" | "both") => { if (which !== "b") setA((x) => ({ ...x, ...f })); if (which !== "a") setB((x) => ({ ...x, ...f })); };
  const R = [calc(a), calc(b)], max = R[0].impressions;
  const C = [a, b];
  const Num = ({ label, v, k, w, step }: { label: string; v: number; k: keyof Camp; w: "a" | "b" | "both"; step: number }) => <label>{label}<input type="number" step={step} value={v} onChange={(e) => set({ [k]: Math.max(0, +e.target.value) } as Partial<Camp>, w)} /></label>;
  return (
    <div className="g-lt" style={{ padding: "clamp(16px,3vw,32px)" }}>
      <p className="g-note">Hypothetical model. Not results from any real campaign, and not Resilia outcomes. The mechanism is the point.</p>
      <div className="g-sliders">
        <label>Distribution budget: <b>{money(a.budget)}</b><input type="range" min={1000} max={50000} step={500} value={a.budget} onChange={(e) => set({ budget: +e.target.value }, "both")} /></label>
        <label>Campaign B product exposure rate: <b>{Math.round(b.reachProduct * 100)}%</b><input type="range" min={0.02} max={0.9} step={0.01} value={b.reachProduct} onChange={(e) => set({ reachProduct: +e.target.value }, "b")} /></label>
        {!compact && <label>Purchase conversion rate: <b>{(a.conversion * 100).toFixed(2)}%</b><input type="range" min={0.001} max={0.03} step={0.0005} value={a.conversion} onChange={(e) => set({ conversion: +e.target.value }, "both")} /></label>}
      </div>
      <div className="g-funs">
        {R.map((r, i) => (
          <section key={i} className="g-fun" aria-label={i ? "Campaign B funnel" : "Campaign A funnel"}>
            <h3 className="g-h3" style={{ fontSize: "1.3rem" }}>{i ? "Campaign B" : "Campaign A"}<small>{i ? "Higher revision cost · earlier product exposure" : "Low production cost · late product exposure"}</small></h3>
            {([["Impressions", r.impressions], ["Paid views", r.paidViews], ["Product exposure", r.exposure], ["Expected purchases", r.purchases]] as const).map(([l, n]) => (
              <div className="g-bf" key={l}><span>{l}</span><div><i style={{ width: sq(n, max), background: l === "Expected purchases" ? "var(--gn)" : l === "Product exposure" ? "var(--bl)" : "#bdc1c6" }} /></div><b>{Math.round(n).toLocaleString()}</b></div>
            ))}
            <dl className="g-kpis"><div><dt>Customer acquisition cost</dt><dd>{money(r.cac)}</dd></div><div><dt>Expected gross revenue</dt><dd>{money(r.revenue)}</dd></div><div><dt>Return on ad spend</dt><dd>{r.roas.toFixed(2)}×</dd></div><div><dt>Contribution after creative and media</dt><dd className={r.contribution < 0 ? "neg" : "pos"}>{r.contribution < 0 ? "−" : ""}{money(Math.abs(r.contribution))}</dd></div></dl>
          </section>
        ))}
      </div>
      {(() => { const d = R[1].contribution - R[0].contribution, be = breakEvenReach(b); return <p className="g-verdict" role="status">{d > 0 ? `Campaign B cuts the loss by ${money(d)}` : `Campaign B does ${money(-d)} worse`}{R[1].contribution < 0 ? `, and still loses ${money(-R[1].contribution)}.` : " and ends positive."}{R[1].contribution < 0 && be !== null && be <= 1 ? ` It would break even at about ${Math.round(be * 100)}% product exposure. Repeat purchases, lifetime value and a lower cost per view could also get it there. None of those are modeled here.` : ""}</p>; })()}
      <p className="g-quiet">Widths use a square-root scale so small stages stay visible. Contribution = revenue × margin − creative cost − media spend. CAC includes creative cost.</p>
      <button className="g-link" style={{ marginTop: 12 }} aria-expanded={adv} onClick={() => setAdv(!adv)}>{adv ? "Hide" : "Show"} advanced settings</button>
      {adv && <div className="g-adv g-fade">{compact && <label style={{ gridColumn: "1 / -1" }}>Purchase conversion rate: {(a.conversion * 100).toFixed(2)}%<input type="range" min={0.001} max={0.03} step={0.0005} value={a.conversion} onChange={(e) => set({ conversion: +e.target.value }, "both")} /></label>}{C.map((c, i) => { const w = i ? "b" : "a"; return (<fieldset key={i}><legend>Campaign {i ? "B" : "A"}</legend>
        <Num label="Creative cost ($)" v={c.creativeCost} k="creativeCost" w={w} step={100} /><Num label="Cost per paid view ($)" v={c.cpv} k="cpv" w={w} step={0.005} /><Num label="View rate (0–1)" v={c.viewRate} k="viewRate" w={w} step={0.01} />{!i && <Num label="Product exposure (0–1)" v={c.reachProduct} k="reachProduct" w="a" step={0.01} />}<Num label="Order value ($)" v={c.aov} k="aov" w={w} step={1} /><Num label="Margin (0–1)" v={c.margin} k="margin" w={w} step={0.05} /></fieldset>); })}</div>}
    </div>
  );
}
