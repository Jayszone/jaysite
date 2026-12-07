"use client";
import { useState } from "react";
import Link from "next/link";
import { Experiment, Improve, Research } from "./Stages";
import { draft, EMPTY, type Brief } from "@/lib/btv/create";
import { DURATION } from "@/lib/btv/data";

// Product URL to experiment design. Steps 2 and 3 follow the choices below through the same template drafting the studio uses (not a model).
// The three frames and the product thumbnail are curated demonstration images. Steps 4 to 6 reuse the research, improvement and experiment views.
const STEPS = ["Product URL", "Creative brief", "Script and storyboard", "Audience research", "Creative refinement", "Experiment design"] as const;
const FRAMES = [{ src: "/btv-sb-opening.webp", alt: "Frame: a woman in a cream blouse reads on a kitchen counter, with a block of text on the left" }, { src: "/btv-sb-context.webp", alt: "Frame: a woman prepares a fresh meal in a bright kitchen" }, { src: "/btv-sb-cta.webp", alt: "Frame: a green supplement bottle beside garlic cloves" }];
export default function Journey() {
  const [s, setS] = useState(0), [t, setT] = useState(210);
  const [b, setB] = useState<Brief>({ ...EMPTY, url: "https://example.com/products/aged-garlic", product: "Odorless aged garlic supplement", audience: "Adults building a daily wellness routine", duration: 30, tone: "warm" });
  const d = draft(b);
  return (
    <div>
      <ol className="g-journey" aria-label="Workflow">{STEPS.map((x, i) => <li key={x}><button aria-pressed={s === i} aria-current={s === i ? "step" : undefined} onClick={() => setS(i)}><i>{i + 1}</i>{x}</button></li>)}</ol>
      <div className="g-fade" key={s} style={{ marginTop: 14 }}>
        {s === 0 && (
          <div className="g-stlight g-jgrid">
            <div className="g-jthumb"><img src="/btv-product-thumb.webp" alt="Example product bottle" width={260} height={260} /><span>Example product (placeholder)</span></div>
            <div><h3 className="g-h3">Start with a product page.</h3>
              <label className="g-jf">Product URL<input value={b.url} onChange={(e) => setB({ ...b, url: e.target.value })} /></label>
              <p className="g-quiet">AdTube does not fetch the page here. You confirm the product details in the brief.</p>
              <div className="g-act"><button className="pri g-dk" onClick={() => setS(1)}>Create a brief →</button></div></div>
          </div>
        )}
        {s === 1 && (
          <div className="g-stlight">
            <h3 className="g-h3">{d.summary}</h3>
            <div className="g-two" style={{ marginTop: 12 }}>
              <label className="g-jf">Duration<select value={b.duration} onChange={(e) => setB({ ...b, duration: +e.target.value as Brief["duration"] })}><option value={15}>15 seconds</option><option value={30}>30 seconds</option><option value={60}>60 seconds</option></select></label>
              <label className="g-jf">Tone<select value={b.tone} onChange={(e) => setB({ ...b, tone: e.target.value as Brief["tone"] })}><option value="warm">Warm</option><option value="direct">Direct</option><option value="playful">Playful</option><option value="informative">Informative</option></select></label>
            </div>
            <p className="g-quiet" style={{ marginTop: 10 }}>{d.tone}</p>
            <div className="g-act"><button className="pri g-dk" onClick={() => setS(2)}>Create script and storyboard →</button></div>
          </div>
        )}
        {s === 2 && (
          <div className="g-stlight">
            <span className="g-pill h">Curated frames · template script</span>
            <ol className="g-board g3" aria-label="Storyboard">{FRAMES.map((f, i) => <li key={f.src} style={{ ["--i" as string]: i } as React.CSSProperties}><figure className="pd"><span className="g-fr"><img src={f.src} alt={f.alt} width={726} height={385} loading="lazy" /></span><figcaption><b>{d.beats[i].t} · product on screen</b>{d.beats[i].text}</figcaption></figure></li>)}</ol>
            <p className="g-quiet">Frames are curated demonstration images. The script follows your brief through templates, and every claim line says to verify it. No model runs on this page, and no video is generated.</p>
            <div className="g-act"><button className="pri g-dk" onClick={() => setS(3)}>Research the audience →</button><Link className="g-link" href="/work/beyond-the-view/studio" style={{ color: "#202124", alignSelf: "center" }}>Try the working workflow in the studio</Link></div>
          </div>
        )}
        {s === 3 && <><Research t={t} seek={(x) => setT(Math.max(0, Math.min(DURATION - 1, x)))} /><p className="g-quiet" style={{ marginTop: 8 }}>Shown on the original ad here. The same research runs on any creative.</p></>}
        {s === 4 && <Improve />}
        {s === 5 && <Experiment />}
      </div>
    </div>
  );
}
