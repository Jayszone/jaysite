"use client";
import { useEffect, useRef, useState } from "react";
import Art from "./Art";
import { Avatar } from "./Rooms";
import { DURATION, MARKERS, PRESETS, SCENES, SCENE_QS, TIER, VARIANTS, fmt, sceneAnswers, sceneAt } from "@/lib/btv/data";
import { GUARDRAILS, plan } from "@/lib/btv/experiment";

export const reduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
export const STAGES = [["understand", "Understand"], ["research", "Research"], ["improve", "Improve"], ["experiment", "Experiment"]] as const;
export type StageKey = (typeof STAGES)[number][0];
export const RECON = "Illustrative reconstruction · stand-in photographs, not frames from the original ad";
const KIND = { fact: ["f", "Observed"], interpretation: ["i", "Interpretation"], hypothesis: ["h", "Hypothesis"] } as const;

const HEAD: Record<string, [string, string]> = {
  S1: ["The story captures attention before communicating product value.", "The opening focuses on family conflict. The product category remains unclear until approximately 3:00."],
  S2: ["Sympathy builds, and so does the wait.", "Still no product about 75 seconds in. Depicting exclusion is a judgment item for a person, not a violation in itself."],
  S3: ["Every scene so far asks for attention without saying why.", "Fear and sadness are reasons to keep watching. They are not evidence of interest in buying."],
  S4: ["A serious health event comes before any product.", "That order could prime viewers to read what follows as a remedy. A reviewer should check."],
  S5: ["The product finally appears, about three minutes in.", "Placed right after a hospital storyline, it could imply a health benefit. The link is implied, not stated."],
  S6: ["The story resolves into the sale.", "Pairing the product with the reconciliation could suggest it caused the outcome. Flagged for review."],
};

/* ---------- shared player frame ---------- */
export function Frame({ si, t, children }: { si: number; t?: number; children?: React.ReactNode }) {
  const s = SCENES[si];
  return (
    <div className="g-stage g-grain" role="img" aria-label={`Scene ${s.n}, ${s.title}. ${RECON}.`}>
      <Art kind={s.art} />
      <span className="g-tag">{RECON.split(" · ")[0]}</span>
      {t !== undefined && <span className="g-tag r">{fmt(t)} / {fmt(DURATION)}</span>}
      {children}
    </div>
  );
}

/* ---------- 1. Understand ---------- */
export function Understand({ t, seek, go }: { t: number; seek: (t: number) => void; go: (k: StageKey) => void }) {
  const [adv, setAdv] = useState(false), [ev, setEv] = useState(false), [lens, setLens] = useState<"timing" | "claims" | "rep">("timing");
  const scene = sceneAt(t), si = scene.n - 1;
  const [h0, sub0] = HEAD[scene.id];
  const [h, sub] = lens === "timing" ? [h0, sub0] : lens === "claims" ? ["Some scenes imply a health benefit.", "Scenes 4 and 5 put a medical event next to the product. A reviewer should check substantiation. This is not a policy finding."] : ["The story leans on exclusion and a cultural setting.", "These are interpretations for human review. Depicting them is not itself a problem. How they are used is the question."];
  const pct = (x: number) => `${(x / DURATION) * 100}%`;
  const dots = SCENES.flatMap((s) => s.obs.filter((o) => o.kind !== "fact" || o.tier).map((o) => ({ o, s })));
  return (
    <div className="g-ws">
      <div className="g-ws-top"><b>Understand</b><span>SCENE {scene.n} OF 6 · {scene.title.toUpperCase()}</span></div>
      <div className="g-ws-body">
        <div>
          <Frame si={si} t={t}><div className="g-cap"><b>{fmt(t)}</b>{scene.narration}</div>{scene.product !== "none" && <span className="g-tag red" style={{ top: 38 }}>Product on screen</span>}</Frame>
          <div className="g-scrub"><input type="range" min={0} max={DURATION} step={1} value={Math.floor(t)} onChange={(e) => seek(+e.target.value)} aria-label="Position in the reconstructed advertisement" aria-valuetext={`${fmt(t)} of ${fmt(DURATION)}, scene ${scene.n}`} /></div>
          <div className="g-tl" style={{ ["--p" as string]: t / DURATION } as React.CSSProperties}>
            <div className="g-lyr"><span>Narrative</span><div className="g-trk">{SCENES.map((s) => <button key={s.id} className={s.id === scene.id ? "on" : ""} style={{ left: pct(s.start), width: pct(s.end - s.start) }} onClick={() => seek(s.start)} aria-label={`Scene ${s.n}, ${s.title}, ${fmt(s.start)}`}>{s.n}</button>)}</div></div>
            <div className="g-lyr"><span>Product</span><div className="g-trk"><i className={`pv${t >= MARKERS.firstProduct ? " on" : ""}`} style={{ left: pct(MARKERS.firstProduct), width: pct(DURATION - MARKERS.firstProduct) }} /></div></div>
            <div className="g-lyr"><span>Findings</span><div className="g-trk">{dots.map(({ o, s }) => <button key={o.id} className={`g-dot${o.tier === "review" ? " rv" : ""}${s.id === scene.id ? " on" : ""}`} style={{ left: pct(s.start + 4 + (s.obs.indexOf(o) * (s.end - s.start - 8)) / Math.max(1, s.obs.length)) }} onClick={() => seek(s.start)} aria-label={`Finding at ${fmt(s.start)}: ${o.text.slice(0, 60)}`} />)}</div></div>
            {adv && <div className="g-lyr"><span>Emotion</span><div className="g-trk">{SCENES.map((s) => <i key={s.id} style={{ left: pct(s.start), width: pct(s.end - s.start), font: "10px var(--sans)", color: "#bdc1c6", textAlign: "center", lineHeight: "20px" }}>{s.emotion}</i>)}</div></div>}
            <div className="g-head" />
            <button className="g-quiet" style={{ color: "#bdc1c6", justifySelf: "end", textDecoration: "underline" }} onClick={() => setAdv(!adv)} aria-pressed={adv}>{adv ? "Hide" : "Show"} emotion layer</button>
          </div>
          <div className="g-films" role="group" aria-label="Scenes">{SCENES.map((s) => <button key={s.id} className={s.id === scene.id ? "on" : ""} onClick={() => seek(s.start)} aria-label={`Scene ${s.n}: ${s.title}, ${fmt(s.start)}`}><Art kind={s.art} /><span>{fmt(s.start)} · {s.n}</span></button>)}</div>
        </div>
        <div className="g-ai">
          <h4>Creative intelligence</h4>
          <div className="g-more" role="group" aria-label="Finding type"><button aria-pressed={lens === "timing"} onClick={() => setLens("timing")}>Product timing</button><button aria-pressed={lens === "claims"} onClick={() => setLens("claims")}>Claim risks</button><button aria-pressed={lens === "rep"} onClick={() => setLens("rep")}>Representation</button></div>
          <div className="g-find g-fade" key={scene.id + lens}><b>{h}</b><p>{sub}</p></div>
          <div className="g-act"><button className="pri" onClick={() => go("research")}>Explore audience interpretation</button><button aria-pressed={ev} onClick={() => setEv(!ev)}>View supporting evidence</button></div>
          {ev && (
            <ul className="g-drawer g-fade" aria-label={`Evidence for scene ${scene.n}`}>
              {scene.obs.map((o) => (
                <li key={o.id}><span className={`g-pill ${KIND[o.kind][0]}`}>{KIND[o.kind][1]}</span>{o.tier && <span className={`g-pill ${o.tier === "review" ? "rv" : o.tier === "optional" ? "op" : "cx"}`}>{TIER[o.tier].label}</span>}{o.text}
                  <small>Evidence: {o.evidence} · Uncertainty: {o.uncertainty}{o.next ? ` · Next: ${o.next}` : ""}</small></li>
              ))}
            </ul>
          )}
          <figure className="g-srcthumb"><img src="/btv-real-screenshot.webp" alt="The author’s real YouTube screenshot of the ad, used here as the source case" width={800} height={367} loading="lazy" /><figcaption>Source case: the author’s screenshot</figcaption></figure>
          <p className="g-quiet" style={{ marginTop: "auto" }}>Findings are prepared interpretations of a reconstruction, not live model output.</p>
        </div>
      </div>
    </div>
  );
}

/* ---------- 2. Research ---------- */
export function Research({ t, seek }: { t: number; seek: (t: number) => void }) {
  const [sel, setSel] = useState("shopper"), [cmp, setCmp] = useState(false), [pair, setPair] = useState<string[]>(["shopper", "low"]);
  const scene = sceneAt(t), si = scene.n - 1;
  const click = (id: string) => { if (!cmp) { setSel(id); return; } setPair((p) => p.includes(id) ? (p.length > 1 ? p.filter((x) => x !== id) : p) : p.length >= 2 ? [p[1], id] : [...p, id]); };
  const col = (id: string) => { const a = PRESETS.find((p) => p.id === id)!; const ans = sceneAnswers(id, scene.start)!; return (
    <div key={id + scene.id}><h5 style={{ display: "flex", gap: 8, alignItems: "center" }}><Avatar id={id} size={28} />{a.name}</h5>
      <div className="g-q">{SCENE_QS.map((q, i) => <div key={q} style={{ animationDelay: `${i * 110}ms` }}><span className="k">{q}</span><p>{ans[q]}</p></div>)}</div></div>
  ); };
  return (
    <div className="g-lt">
      <div className="g-stagehead"><span className="g-pill h">Exploratory synthetic research</span><h3>See the creative through another perspective.</h3></div>
      <div className="g-body">
        <p className="g-note">Synthetic perspectives generate hypotheses. They are templates, not real viewers, and must be validated with real audiences. No scores or probabilities are shown on purpose.</p>
        <div className="g-people" role="group" aria-label="Research participants">
          {PRESETS.map((a) => { const inPair = cmp && pair.includes(a.id); return (
            <button key={a.id} className={`g-person${inPair ? " cmp" : ""}`} aria-pressed={cmp ? inPair : sel === a.id} onClick={() => click(a.id)}>
              <Avatar id={a.id} /><b>{a.name}</b><span>{a.blurb}</span><span><i style={{ fontStyle: "normal", fontWeight: 600 }}>Context:</i> {a.context}</span></button>
          ); })}
        </div>
        <div className="g-chips" role="group" aria-label="Mode"><button aria-pressed={!cmp} onClick={() => setCmp(false)}>One perspective</button><button aria-pressed={cmp} onClick={() => setCmp(true)}>Compare two</button>
          <label className="g-quiet" style={{ marginLeft: "auto", display: "flex", gap: 8, alignItems: "center" }}>Scene <select value={si} onChange={(e) => seek(SCENES[+e.target.value].start)} style={{ border: "1px solid var(--bd)", borderRadius: 8, padding: "6px 8px", font: "inherit" }}>{SCENES.map((s, i) => <option key={s.id} value={i}>{s.n} · {s.title}</option>)}</select></label></div>
        <div className="g-res">
          <div><Frame si={si}><div className="g-cap"><b>{fmt(scene.start)}</b>{scene.narration}</div></Frame><p className="g-quiet" style={{ marginTop: 8 }}>{t >= MARKERS.firstProduct ? "The product has appeared, so answers change." : "Before the product appears, answers are about the story."}</p></div>
          {cmp ? <div className="g-cmpgrid">{pair.map(col)}</div> : col(sel)}
        </div>
      </div>
    </div>
  );
}

/* ---------- 3. Improve ---------- */
// Example frames for the proposed directions. Curated, not generated for this ad. Text inside the pictures is placeholder only.
const IMG: Record<string, string> = { product: "/btv-sb-cta.webp", table: "/btv-sb-context.webp", time: "/btv-sb-opening.webp", reunion: "/btv-dir-story.webp", offer: "/btv-dir-product.webp" };
const Fr = ({ k, alt = "" }: { k: string; alt?: string }) => <span className="g-fr"><img src={IMG[k] ?? IMG.product} alt={alt} width={726} height={385} loading="lazy" decoding="async" /></span>;
const OPENINGS = ["table", "time", "product"] as const;
export function Improve() {
  const [vi, setVi] = useState(0), [fx, setFx] = useState({ short: false, early: false, open: 0, claims: false, gen: 0 });
  const [log, setLog] = useState("Introduce the product earlier while preserving the emotional elements that are relevant to the campaign objective.");
  const v = VARIANTS[vi];
  useEffect(() => { setFx((f) => ({ ...f, gen: 0 })); }, [vi]);
  const frames = (() => { let b = v.board.map((x) => ({ ...x })); if (fx.early) b[0] = { ...b[0], art: "product", product: true, text: "Product named in the first seconds" }; if (fx.open) b[0] = { ...b[0], art: OPENINGS[fx.open % 3], text: `Alternative opening ${fx.open % 3 + 1}` }; if (fx.short) b = b.filter((_, i) => i !== 1 || b.length < 3); return b; })();
  const shown = fx.gen === 0 ? frames : frames.slice(0, fx.gen);
  const act = (name: string) => {
    if (name === "short") { setFx((f) => ({ ...f, short: !f.short })); setLog(fx.short ? "Narrative restored." : "Narrative shortened: the middle story beat is removed. Target runtime moves toward 30 seconds."); }
    if (name === "early") { setFx((f) => ({ ...f, early: !f.early })); setLog(fx.early ? "Product introduction returned to its original position." : "Product now introduced in the opening frame, instead of about 3:00."); }
    if (name === "open") { setFx((f) => ({ ...f, open: f.open + 1 })); setLog("Trying a different opening frame. Cycle through three."); }
    if (name === "claims") { setFx((f) => ({ ...f, claims: !f.claims })); setLog(fx.claims ? "Claims list hidden." : "These statements need substantiation and policy review before any test."); }
    if (name === "gen") { setFx((f) => ({ ...f, gen: 1 })); setLog("Storyboard assembled from this direction’s template, frame by frame. It is a template, not model output."); }
  };
  useEffect(() => { if (fx.gen > 0 && fx.gen < frames.length) { const id = setTimeout(() => setFx((f) => ({ ...f, gen: f.gen + 1 })), reduced() ? 0 : 450); return () => clearTimeout(id); } }, [fx.gen, frames.length]);
  return (
    <div className="g-lt">
      <div className="g-stagehead"><h3>Turn insight into creative direction.</h3></div>
      <div className="g-body">
        <div className="g-chips" role="group" aria-label="Creative direction">{VARIANTS.map((x, i) => <button key={x.id} aria-pressed={vi === i} onClick={() => setVi(i)}>{x.name}</button>)}</div>
        <div className="g-vs">
          <figure><Frame si={0}><span className="g-tag red" style={{ top: 38 }}>Original</span></Frame><figcaption><b>Original · about four minutes</b><span>Late product introduction (about 3:00). Emotional narrative.</span></figcaption></figure>
          <figure className="alt"><div className="g-stage g-grain" role="img" aria-label={`Proposed alternative, ${v.name}, opening frame. ${RECON}.`}><Fr k={frames[0].art} /><span className="g-tag" style={{ background: "var(--blt)" }}>Proposed · untested</span></div><figcaption><b>Proposed · {v.name} · {v.duration}</b><span>{v.rationale}</span></figcaption></figure>
        </div>
        <div className="g-chips" role="group" aria-label="Creative assistant">
          {[["short", "Shorten the narrative"], ["early", "Introduce the product earlier"], ["open", "Explore a different opening"], ["claims", "Review claims"], ["gen", "Generate a storyboard"]].map(([k, l]) => <button key={k} className="act" aria-pressed={k === "short" ? fx.short : k === "early" ? fx.early : k === "claims" ? fx.claims : undefined} onClick={() => act(k)}>{l}</button>)}
        </div>
        <p className="g-p sm" role="status" style={{ marginTop: 0 }}>{log}</p>
        {fx.claims && <ul className="g-claims g-fade" aria-label="Claims to review">{v.claims.map((c) => <li key={c}>{c}</li>)}</ul>}
        <h4 className="g-quiet" style={{ margin: "14px 0 4px", fontWeight: 700 }}>Proposed script · {v.name}</h4>
        <ul className="g-script">{v.script.map(([tm, tx]) => <li key={tm}><b>{tm}</b><span>{tx}</span></li>)}</ul>
        <ol className="g-board g3" aria-label="Storyboard">{shown.map((f, i) => <li key={`${vi}-${f.t}-${f.art}-${i}`} style={{ ["--i" as string]: i } as React.CSSProperties}><figure className={f.product ? "pd" : ""}><Fr k={f.art} /><figcaption><b>{f.t}{f.product ? " · product on screen" : ""}</b>{f.text}</figcaption></figure></li>)}</ol>
        <p className="g-quiet" style={{ marginTop: 12 }}>Example frames, not generated for this ad. Proposed directions are hypotheses, not claims of better performance. Bracketed script text must be verified against the product label.</p>
      </div>
    </div>
  );
}

/* ---------- 4. Experiment ---------- */
export function Experiment() {
  const [objective, setObjective] = useState<"conversions" | "awareness">("conversions"), [budget, setBudget] = useState(10000), [metric, setMetric] = useState("Incremental conversions per dollar");
  const [split, setSplit] = useState(50), [guard, setGuard] = useState<string[]>(GUARDRAILS), [vars, setVars] = useState<string[]>(["A"]), [cleared, setCleared] = useState(false);
  const p = plan({ objective, budget, variants: vars, split, metric, guardrails: guard, originalCleared: cleared });
  const tog = (arr: string[], x: string, set: (a: string[]) => void) => set(arr.includes(x) ? arr.filter((y) => y !== x) : [...arr, x]);
  const alt = VARIANTS.find((x) => x.id === vars[0]) ?? VARIANTS[0];
  return (
    <div className="g-lt">
      <div className="g-stagehead"><h3>Don’t guess which creative works. Test it.</h3></div>
      <div className="g-body g-exp">
        <div>
          <div className="g-thumbs">
            <figure><Frame si={0} /><figcaption><b>Original</b>{cleared ? "Cleared by review" : "Needs review"}</figcaption></figure>
            <figure><div className="g-stage g-grain"><Art kind={alt.board[0].art} /></div><figcaption><b>{alt.name}</b>Alternative</figcaption></figure>
          </div>
          <div className="g-form">
            <label>Campaign objective<select value={objective} onChange={(e) => setObjective(e.target.value as "conversions" | "awareness")}><option value="conversions">Conversions</option><option value="awareness">Brand awareness</option></select></label>
            <label>Primary success metric<select value={metric} onChange={(e) => setMetric(e.target.value)}><option>Incremental conversions per dollar</option><option>Incremental brand lift</option><option>Cost per incremental conversion</option></select></label>
            <label>Available media budget (hypothetical, $)<input type="number" min={1000} step={500} value={budget} onChange={(e) => setBudget(Math.max(0, +e.target.value))} /></label>
            <label>Audience allocation: {split}% original, {100 - split}% alternatives<input type="range" min={10} max={90} step={5} value={split} onChange={(e) => setSplit(+e.target.value)} /></label>
            <fieldset><legend>Alternatives to test</legend>{VARIANTS.map((x) => <label key={x.id}><input type="checkbox" checked={vars.includes(x.id)} onChange={() => tog(vars, x.id, setVars)} />{x.name}</label>)}</fieldset>
            <fieldset><legend>Viewer experience guardrails</legend>{GUARDRAILS.map((x) => <label key={x}><input type="checkbox" checked={guard.includes(x)} onChange={() => tog(guard, x, setGuard)} />{x}</label>)}</fieldset>
            <label style={{ flexDirection: "row", display: "flex", gap: 8, alignItems: "center", color: "var(--tx)", fontSize: 13.5 }}><input type="checkbox" checked={cleared} onChange={(e) => setCleared(e.target.checked)} />A reviewer has cleared the original for policy</label>
          </div>
        </div>
        <div>
          <div className="g-plan" aria-live="polite">
            <p className="hyp">We want to test whether introducing the product earlier improves {objective === "awareness" ? "brand lift" : "incremental conversions"} without reducing viewer satisfaction.</p>
            <dl><div><dt>Primary metric</dt><dd>{p.primary}</dd></div><div><dt>Arms</dt><dd>{p.arms.length ? p.arms.join(" · ") : "None yet"}</dd></div><div><dt>Budget per arm</dt><dd>${p.budgetPerArm.toLocaleString()} (hypothetical)</dd></div><div><dt>Guardrails</dt><dd>{p.guardrails.join(", ") || "None selected"}</dd></div><div><dt>Hold constant</dt><dd>{p.holdConstant.join(", ")}</dd></div></dl>
          </div>
          <ol className="g-flow" aria-label="Experiment flow"><li>Original and alternative</li><li>Comparable audience allocation</li><li>Observe outcomes</li><li>Evaluate incremental impact</li></ol>
          {p.blockers.length > 0 && <div className="g-block" role="alert"><b>Review needed before this could run</b><ul>{p.blockers.map((b) => <li key={b}>{b}</li>)}</ul></div>}
          <span className="g-wait">{p.ready ? "Plan ready · awaiting validation. No results exist." : "Awaiting review and validation. No results exist."}</span>
          <p className="g-quiet" style={{ marginTop: 10 }}>{p.note}</p>
        </div>
      </div>
    </div>
  );
}
