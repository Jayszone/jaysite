"use client";
import { useMemo, useState } from "react";
import Art from "./Art";
import { DURATION, MARKERS, PRESETS, QUESTIONS, SCENES, TIER, VARIANTS, fmt, interpret, type Archetype, type Scene } from "@/lib/btv/data";
import { DEFAULTS, calc, type Camp } from "@/lib/btv/econ";
import { GUARDRAILS, plan, type ExpInput } from "@/lib/btv/experiment";

const KIND: Record<string, string> = { fact: "Observed", interpretation: "Interpretation", hypothesis: "Hypothesis" };
const usd = (n: number) => (n < 0 ? "−$" : "$") + Math.abs(Math.round(n)).toLocaleString("en-US");
const num = (n: number) => Math.round(n).toLocaleString("en-US");

export function Findings({ scene, seek, sel, setSel }: { scene: Scene; seek: (t: number) => void; sel: string | null; setSel: (s: string | null) => void }) {
  return (
    <div className="btv-tab">
      <p className="btv-kick">Scene {scene.n} · {fmt(scene.start)} to {fmt(scene.end)}</p>
      <h3 className="btv-h3">{scene.title}</h3>
      <dl className="btv-facts">
        <div><dt>What is shown</dt><dd>{scene.description}</dd></div><div><dt>Narrative purpose</dt><dd>{scene.purpose}</dd></div>
        <div><dt>Emotion</dt><dd>{scene.emotion}</dd></div><div><dt>Product visibility</dt><dd>{scene.product === "none" ? "Not visible" : scene.product === "implied" ? "Implied" : "Visible"}</dd></div>
        <div><dt>Commercial relevance</dt><dd>{scene.relevance}</dd></div>
      </dl>
      <ul className="btv-obs">
        {scene.obs.map((o) => (
          <li key={o.id} className={sel === o.id ? "is-sel" : ""}>
            <button onClick={() => { setSel(sel === o.id ? null : o.id); seek(scene.start); }} aria-expanded={sel === o.id}>
              <span className={`btv-tag k-${o.kind}`}>{KIND[o.kind]}</span>{o.tier && <span className={`btv-tag t-${o.tier}`}>{TIER[o.tier].label}</span>}
              <span className="btv-obs-t">{o.text}</span>
            </button>
            {sel === o.id && <div className="btv-obs-d"><p><b>Evidence.</b> {o.evidence}</p><p><b>Uncertainty.</b> {o.uncertainty}</p>{o.tier && <p><b>What this means.</b> {TIER[o.tier].note}</p>}{o.next && <p><b>Suggested next step.</b> {o.next}</p>}</div>}
          </li>
        ))}
      </ul>
      <p className="btv-quiet">Observed means the author saw it. An interpretation is a reading of what was seen. A hypothesis needs data to test. There is no quality score, because a single number would hide which of these it rests on.</p>
    </div>
  );
}

export function Attention({ seek }: { seek: (t: number) => void }) {
  const rows: [string, number][] = [["First product appearance", MARKERS.firstProduct], ["First brand appearance", MARKERS.firstBrand], ["First understandable value proposition", MARKERS.firstValueProp], ["First call to action", MARKERS.firstCta]];
  const before = SCENES.filter((s) => s.start < MARKERS.firstProduct);
  return (
    <div className="btv-tab">
      <h3 className="btv-h3">{Math.round((MARKERS.firstProduct / DURATION) * 100)}% of the creative passes before the viewer learns what is for sale.</h3>
      <p className="btv-quiet" style={{ marginTop: 6 }}>Approximate, from the author’s recollection.</p>
      <div className="btv-bar" role="img" aria-label={`Timeline of ${fmt(DURATION)}: ${fmt(MARKERS.firstProduct)} with no product, then the product and message`}>
        <div className="pre" style={{ width: `${(MARKERS.firstProduct / DURATION) * 100}%` }}><span>No product on screen · {fmt(MARKERS.firstProduct)}</span></div>
        <div className="post"><span>Product and message · {fmt(DURATION - MARKERS.firstProduct)}</span></div>
      </div>
      <ul className="btv-times">{rows.map(([l, t]) => <li key={l}><button onClick={() => seek(t)}><span>{l}</span><b>{fmt(t)}</b></button></li>)}</ul>
      <p className="btv-lab">Narrative elements that may compete with the commercial message</p>
      <ul className="btv-list">{before.map((s) => <li key={s.id}><button onClick={() => seek(s.start)}><b>{fmt(s.start)}</b> {s.title}. <span>{s.emotion}.</span></button></li>)}</ul>
      <p className="btv-hyp">Commercial performance hypothesis — requires campaign validation. No retention curve or conversion estimate is shown, because none was measured.</p>
    </div>
  );
}

const SEAT: Record<string, [string, string]> = { shopper: ["#2f5a56", "#e8b27c"], curious: ["#6e8fb0", "#dde7f1"], price: ["#8a5a00", "#f6ecd2"], low: ["#7a756a", "#e9e5da"], custom: ["#1b1b1a", "#e9e5da"] };
const Seat = ({ id }: { id: string }) => <svg viewBox="0 0 44 44" aria-hidden="true"><circle cx="22" cy="22" r="22" fill={SEAT[id]?.[1] ?? "#e9e5da"} /><circle cx="22" cy="16" r="6.5" fill={SEAT[id]?.[0] ?? "#1b1b1a"} /><path d="M8 40 C 9 29, 35 29, 36 40 A22 22 0 0 1 8 40Z" fill={SEAT[id]?.[0] ?? "#1b1b1a"} /></svg>;

export function Audience() {
  const [a, setA] = useState<Archetype>(PRESETS[1]);
  const set = <K extends keyof Archetype>(k: K, v: Archetype[K]) => setA({ ...a, [k]: v, id: "custom", name: "Custom archetype" });
  const ans = useMemo(() => interpret(a), [a]);
  const sel = (k: keyof Archetype, opts: [string, string][]) => <select value={a[k] as string} onChange={(e) => set(k, e.target.value as never)}>{opts.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select>;
  return (
    <div className="btv-tab">
      <p className="btv-note">Synthetic audience research generates hypotheses. It is not consumer research and cannot establish purchase probabilities. These answers come from templates applied to the reconstructed timeline, not from a model.</p>
      <div className="btv-seats" role="group" aria-label="Research participants">{[...PRESETS, ...(a.id === "custom" ? [a] : [])].map((p) => <button key={p.id} aria-pressed={a.id === p.id} onClick={() => setA(p)}><Seat id={p.id} />{p.name}</button>)}</div>
      <details className="btv-shape"><summary>Shape this participant</summary>
        <div className="btv-form">
          <label>Product familiarity{sel("familiarity", [["none", "None"], ["some", "Some"], ["high", "High"]])}</label>
          <label>Shopping motivation{sel("motivation", [["routine", "Maintains a routine"], ["curious", "Curious"], ["bargain", "Looks for a deal"], ["none", "None"]])}</label>
          <label>Relevant interests{sel("interests", [["cardio", "Heart wellness"], ["wellness", "General wellness"], ["other", "Neither"]])}</label>
          <label>Price sensitivity{sel("price", [["low", "Low"], ["mid", "Medium"], ["high", "High"]])}</label>
          <label>Brand familiarity{sel("brand", [["unknown", "Unfamiliar"], ["known", "Familiar"]])}</label>
          <label>Purchase stage{sel("stage", [["unaware", "Unaware"], ["considering", "Considering"], ["ready", "Ready to buy"]])}</label>
        </div>
        <p className="btv-quiet">Illustrative archetypes. Nothing about health, race or religion is inferred from any real person.</p>
      </details>
      <div className="btv-talk" aria-label={`${a.name} answers`}>{QUESTIONS.map((q) => <div key={q}><p className="q">{q}</p><p className="a">{ans[q]}</p></div>)}</div>
    </div>
  );
}

export function Alternatives({ vid, setVid }: { vid: string; setVid: (v: string) => void }) {
  const v = VARIANTS.find((x) => x.id === vid) ?? VARIANTS[0];
  return (
    <div className="btv-tab">
      <p className="btv-note">Prepared creative directions for the demonstration. They are not model output. Bracketed items must be verified before use.</p>
      <div className="btv-chips" role="group" aria-label="Variant">{VARIANTS.map((x) => <button key={x.id} aria-pressed={vid === x.id} onClick={() => setVid(x.id)}>{x.label} · {x.name}</button>)}</div>
      <div className="btv-cmp">
        <div><p className="btv-lab">Original</p><div className="btv-strip">{SCENES.map((s) => <figure key={s.id}><Art kind={s.art} /><figcaption>{fmt(s.start)}</figcaption></figure>)}</div><p className="btv-quiet">Six scenes over about four minutes. Product from about 3:00.</p></div>
        <div><p className="btv-lab">Variant {v.label} · {v.name} · {v.duration}</p><div className="btv-strip">{v.board.map((b) => <figure key={b.t} className={b.product ? "has-p" : ""}><Art kind={b.art} /><figcaption>{b.t} · {b.text}</figcaption></figure>)}</div><p className="btv-quiet">{v.rationale}</p></div>
      </div>
      <dl className="btv-room">
        <div><dt>Intended audience</dt><dd>{v.audience}</dd></div><div><dt>Product placement</dt><dd>{v.placement}</dd></div><div><dt>Call to action</dt><dd>{v.cta}</dd></div>
        <div><dt>Script</dt><dd><ul className="btv-script">{v.script.map(([t, l]) => <li key={t}><b>{t}</b> {l}</li>)}</ul></dd></div>
        <div><dt>Claims requiring verification</dt><dd><ul className="btv-script">{v.claims.map((c) => <li key={c}>{c}</li>)}</ul></dd></div>
        <div><dt>Experiment hypothesis</dt><dd>{v.hypothesis}</dd></div>
      </dl>
    </div>
  );
}

export function Experiment() {
  const [i, setI] = useState<ExpInput>({ objective: "conversions", budget: 10000, variants: ["A", "C"], split: 50, metric: "Customer acquisition cost", guardrails: GUARDRAILS, originalCleared: false });
  const p = plan(i);
  const tog = (arr: string[], x: string) => (arr.includes(x) ? arr.filter((y) => y !== x) : [...arr, x]);
  return (
    <div className="btv-tab">
      <p className="btv-note">This produces a plan. It does not simulate results, and nothing here is causal evidence.</p>
      <div className="btv-form">
        <label>Campaign objective<select value={i.objective} onChange={(e) => setI({ ...i, objective: e.target.value as ExpInput["objective"] })}><option value="conversions">Conversions</option><option value="awareness">Brand awareness</option></select></label>
        <label>Experiment budget<input type="number" min={1000} step={500} value={i.budget} onChange={(e) => setI({ ...i, budget: Math.max(0, +e.target.value) })} /></label>
        <label>Supporting metric<select value={i.metric} onChange={(e) => setI({ ...i, metric: e.target.value })}><option>Customer acquisition cost</option><option>Incremental return on ad spend</option><option>Perceived relevance</option></select></label>
      </div>
      <fieldset className="btv-set"><legend>Creative variants</legend>{VARIANTS.map((v) => <label key={v.id}><input type="checkbox" checked={i.variants.includes(v.id)} onChange={() => setI({ ...i, variants: tog(i.variants, v.id) })} />Variant {v.label} · {v.name}</label>)}<label><input type="checkbox" checked={i.originalCleared} onChange={() => setI({ ...i, originalCleared: !i.originalCleared })} />Original creative has been reviewed and cleared</label></fieldset>
      <fieldset className="btv-set"><legend>Viewer experience guardrails</legend>{GUARDRAILS.map((g) => <label key={g}><input type="checkbox" checked={i.guardrails.includes(g)} onChange={() => setI({ ...i, guardrails: tog(i.guardrails, g) })} />{g}</label>)}</fieldset>
      {p.blockers.length > 0 && <div className="btv-block" role="alert"><b>Not ready to run</b><ul>{p.blockers.map((b) => <li key={b}>{b}</li>)}</ul></div>}
      <dl className="btv-room">
        <div><dt>Hypothesis</dt><dd>{p.hypothesis}</dd></div><div><dt>Primary metric</dt><dd>{p.primary}</dd></div><div><dt>Supporting metric</dt><dd>{p.supporting}</dd></div>
        <div><dt>Arms</dt><dd><ul className="btv-script">{p.arms.map((a) => <li key={a}>{a} · about {p.share}% of traffic, {usd(p.budgetPerArm)}</li>)}</ul></dd></div>
        <div><dt>Guardrails</dt><dd>{p.guardrails.join(", ") || "None selected"}</dd></div><div><dt>Keep comparable</dt><dd>{p.holdConstant.join(", ")}</dd></div>
        <div><dt>Policy gate</dt><dd>A suspected policy-violating creative is revised and cleared before any live experiment. Simulated performance never overrides a policy concern.</dd></div>
      </dl>
    </div>
  );
}

export function Economics({ compact = false }: { compact?: boolean }) {
  const [cs, setCs] = useState<[Camp, Camp]>(DEFAULTS);
  const r = [calc(cs[0]), calc(cs[1])];
  const upd = (i: 0 | 1, k: keyof Camp, v: number) => setCs((c) => { const n: [Camp, Camp] = [{ ...c[0] }, { ...c[1] }]; (n[i] as unknown as Record<string, number | string>)[k] = v; return n; });
  const F: { k: keyof Camp; l: string; min: number; max: number; step: number; f: (n: number) => string }[] = [
    { k: "creativeCost", l: "Creative production cost", min: 0, max: 20000, step: 250, f: usd }, { k: "budget", l: "Distribution budget", min: 1000, max: 50000, step: 500, f: usd },
    { k: "cpv", l: "Cost per view", min: 0.005, max: 0.15, step: 0.005, f: (n) => "$" + n.toFixed(3) }, { k: "viewRate", l: "View rate", min: 0.05, max: 0.6, step: 0.01, f: (n) => Math.round(n * 100) + "%" },
    { k: "reachProduct", l: "Share reaching the product introduction", min: 0.02, max: 1, step: 0.01, f: (n) => Math.round(n * 100) + "%" }, { k: "conversion", l: "Purchase rate among those who saw the product", min: 0.001, max: 0.03, step: 0.0005, f: (n) => (n * 100).toFixed(2) + "%" },
    { k: "aov", l: "Average order value", min: 10, max: 150, step: 1, f: usd }, { k: "margin", l: "Contribution margin", min: 0.1, max: 0.9, step: 0.01, f: (n) => Math.round(n * 100) + "%" },
  ];
  const rows: [string, (x: ReturnType<typeof calc>) => string][] = [["Paid views", (x) => num(x.paidViews)], ["Impressions", (x) => num(x.impressions)], ["Viewers who see the product", (x) => num(x.exposure)], ["Purchases", (x) => num(x.purchases)], ["Revenue", (x) => usd(x.revenue)], ["Customer acquisition cost", (x) => (isFinite(x.cac) ? usd(x.cac) : "No purchases")], ["Return on ad spend", (x) => x.roas.toFixed(2) + "×"], ["Contribution after ads and creative", (x) => usd(x.contribution)]];
  return (
    <div className="btv-tab">
      <p className="btv-note">Hypothetical numbers, all editable. This shows how the economics move, not how any real advertisement performed. Cheap creative is not the same as cheap customers.</p>
      <div className="btv-econ">
        {[0, 1].map((i) => (
          <div key={i} className="btv-camp"><h3 className="btv-h3 sm">{cs[i as 0 | 1].name}</h3>
            {(compact ? F.filter((f) => ["creativeCost", "reachProduct", "conversion"].includes(f.k)) : F).map((f) => <label key={f.k}><span>{f.l}<b>{f.f(cs[i as 0 | 1][f.k] as number)}</b></span><input type="range" min={f.min} max={f.max} step={f.step} value={cs[i as 0 | 1][f.k] as number} onChange={(e) => upd(i as 0 | 1, f.k, +e.target.value)} /></label>)}
          </div>
        ))}
      </div>
      <table className="btv-table"><caption className="sr-only">Results for the two hypothetical campaigns</caption><thead><tr><th scope="col">Result</th><th scope="col">Campaign A</th><th scope="col">Campaign B</th></tr></thead>
        <tbody>{rows.map(([l, fn]) => <tr key={l}><th scope="row">{l}</th><td>{fn(r[0])}</td><td>{fn(r[1])}</td></tr>)}</tbody></table>
      <p className="btv-quiet">Customer acquisition cost counts media plus creative spend. Return on ad spend counts media only. Contribution is revenue times margin, minus both.</p>
    </div>
  );
}
