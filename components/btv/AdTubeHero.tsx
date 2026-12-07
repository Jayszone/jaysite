"use client";
import { useState } from "react";
import Link from "next/link";
import Art from "./Art";
import AdTube from "./Brand";

// A concept interface for AdTube. Not a working product here. Examples are placeholders. The studio route has the working workflow.
const ACTS = [
  { k: "create", t: "Create an ad", d: "Generate an advertisement from a product, objective and brief.", ph: "Describe the advertisement you want to create...", sug: ["A 30-second ad for a reusable water bottle", "A friendly product demo for a new coffee grinder", "A launch teaser for a neighborhood bakery"], c: "#4285F4" },
  { k: "analyze", t: "Analyze an ad", d: "Understand narrative, messaging, product visibility and risks.", ph: "Paste a video link or attach the ad to analyze...", sug: ["When does the product first appear?", "Which scenes may need policy review?", "What does the story promise?"], c: "#188038" },
  { k: "research", t: "Research your audience", d: "See how audience archetypes might interpret the creative.", ph: "Which audience should look at this ad?", sug: ["A shopper who already buys this category", "Someone new to the brand", "A price-conscious viewer"], c: "#E37400" },
  { k: "test", t: "Test your creative", d: "Build alternative versions and design controlled experiments.", ph: "What do you want to test?", sug: ["Introduce the product earlier", "Compare a shorter cut", "Try a different opening"], c: "#FF0033" },
] as const;
const EX: [string, string][] = [["table", "Morning routine · 30 s"], ["product", "Product-led · 15 s"], ["time", "Storyboard · 6 frames"], ["offer", "Offer card · A/B"]];
export default function AdTubeHero() {
  const [k, setK] = useState<(typeof ACTS)[number]["k"]>("create"), [txt, setTxt] = useState(""), [sent, setSent] = useState(false);
  const a = ACTS.find((x) => x.k === k)!;
  return (
    <div className="adt" role="group" aria-label="AdTube concept interface. Illustrative, not a working product on this page.">
      <aside className="adt-side" aria-label="AdTube navigation (illustrative)">
        <AdTube size={19} tag />
        <ul>{["Home", "Projects", "Library", "Experiments"].map((x, i) => <li key={x} className={i === 0 ? "on" : ""}>{x}</li>)}</ul>
        <p className="adt-foot">Independent concept. Not an official Google or YouTube product.</p>
      </aside>
      <div className="adt-main">
        <h3 className="adt-q">What are we creating today?</h3>
        <form className="adt-box" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
          <label className="sr-only" htmlFor="adt-in">Creative request</label>
          <textarea id="adt-in" rows={2} value={txt} onChange={(e) => { setTxt(e.target.value); setSent(false); }} placeholder={a.ph} />
          <div className="adt-tools">
            <button type="button" className="adt-chip" onClick={() => setTxt((t) => t || "Attached: brand-guide.pdf (example)")}>＋ Attach</button>
            <button type="button" className="adt-chip" onClick={() => setTxt((t) => (t ? t + " " : "") + "https://example.com/product")}>🔗 Product URL</button>
            <button type="submit" className="adt-go" aria-label="Send">Create ▸</button>
          </div>
        </form>
        {sent && <p className="adt-note g-fade" role="status">This page shows the concept only. <Link href="/work/beyond-the-view/studio">Open AdTube Studio</Link> to try the workflow.</p>}
        <div className="adt-sug" aria-label="Suggestions">{a.sug.map((s) => <button key={s} onClick={() => { setTxt(s); setSent(false); }}>{s}</button>)}</div>
        <div className="adt-acts" role="group" aria-label="Start with">
          {ACTS.map((x) => <button key={x.k} aria-pressed={k === x.k} onClick={() => { setK(x.k); setSent(false); }} style={{ ["--c" as string]: x.c } as React.CSSProperties}><i /><b>{x.t}</b><span>{x.d}</span></button>)}
        </div>
        <p className="adt-lab">Recent · example creative</p>
        <ul className="adt-thumbs">{EX.map(([art, t]) => <li key={t}><div><Art kind={art} /></div><span>{t}</span></li>)}</ul>
      </div>
    </div>
  );
}
