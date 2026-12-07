"use client";
import Art from "./Art";
import { draft, healthFlags, type Brief } from "@/lib/btv/create";

export function BriefForm({ b, set, go }: { b: Brief; set: (b: Brief) => void; go: () => void }) {
  const f = healthFlags(`${b.product} ${b.audience}`);
  return (
    <div className="g-stlight">
      <h3 className="g-h3">Start with a brief.</h3>
      <p className="g-quiet">Product, goal and audience. AdTube turns them into a creative brief, a script outline and a storyboard.</p>
      <form className="g-form" style={{ marginTop: 14 }} onSubmit={(e) => { e.preventDefault(); go(); }}>
        <div className="g-two">
          <label>Product URL<input type="url" value={b.url} onChange={(e) => set({ ...b, url: e.target.value })} placeholder="https://example.com/product" /></label>
          <label>Product description<input value={b.product} onChange={(e) => set({ ...b, product: e.target.value })} placeholder="e.g. A reusable water bottle" /></label>
          <label>Campaign objective<select value={b.objective} onChange={(e) => set({ ...b, objective: e.target.value as Brief["objective"] })}><option value="conversions">Conversions</option><option value="awareness">Brand awareness</option></select></label>
          <label>Intended audience<input value={b.audience} onChange={(e) => set({ ...b, audience: e.target.value })} placeholder="e.g. Daily commuters" /></label>
          <label>Desired duration<select value={b.duration} onChange={(e) => set({ ...b, duration: +e.target.value as Brief["duration"] })}><option value={15}>15 seconds</option><option value={30}>30 seconds</option><option value={60}>60 seconds</option></select></label>
          <label>Creative tone<select value={b.tone} onChange={(e) => set({ ...b, tone: e.target.value as Brief["tone"] })}><option value="warm">Warm</option><option value="direct">Direct</option><option value="playful">Playful</option><option value="informative">Informative</option></select></label>
        </div>
        {f.length > 0 && <p className="g-note" role="status">Health-related wording ({f.join(", ")}). Any health statement will need substantiation and policy review before this could run.</p>}
        <div className="g-act"><button className="pri" type="submit" style={{ background: "#202124", color: "#fff", borderColor: "#202124" }}>Create brief, script and storyboard</button></div>
      </form>
    </div>
  );
}
export function CreateView({ b, back, next }: { b: Brief; back: () => void; next: () => void }) {
  const d = draft(b);
  return (
    <div className="g-stlight">
      <span className="g-pill h">Demonstration output · template, not a model</span>
      <h3 className="g-h3" style={{ marginTop: 8 }}>{d.summary}</h3>
      <p className="g-quiet">{d.source} Tone: {d.tone}</p>
      {d.blocked && <div className="g-block" role="alert"><b>Review needed before deployment</b><ul><li>Health-related wording was found: {d.flags.join(", ")}.</li><li>Any health statement needs substantiation and human policy review.</li></ul></div>}
      <ol className="g-board" aria-label="Storyboard">{d.beats.map((x, i) => <li key={i} style={{ ["--i" as string]: i } as React.CSSProperties}><figure className={x.product ? "pd" : ""}><Art kind={x.art} /><figcaption><b>{x.t}{x.product ? " · product on screen" : ""}</b>{x.text}</figcaption></figure></li>)}</ol>
      <h4 className="g-quiet" style={{ margin: "14px 0 4px", fontWeight: 700 }}>Script outline</h4>
      <ul className="g-script">{d.script.map(([t, x]) => <li key={t}><b>{t}</b><span>{x}</span></li>)}</ul>
      <p className="g-quiet" style={{ marginTop: 12 }}>{d.note} Frames are stand-in photographs.</p>
      <div className="g-act" style={{ marginTop: 12 }}><button onClick={back} style={{ color: "#202124", borderColor: "#DADCE0" }}>← Edit brief</button><button className="pri" onClick={next} style={{ background: "#202124", color: "#fff", borderColor: "#202124" }}>Analyze this creative →</button></div>
    </div>
  );
}
