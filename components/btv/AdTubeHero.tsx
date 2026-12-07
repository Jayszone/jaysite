"use client";
import { useState } from "react";
import Link from "next/link";
import AdTube from "./Brand";

// The AdTube home screen as a concept. Example directions are placeholders. The working template workflow is in the studio.
const ACTS = [
  { k: "create", t: "Create", ph: "Tell us about your product or paste a product URL...", sug: ["https://example.com/products/water-bottle", "A 30-second ad for a reusable water bottle"] },
  { k: "analyze", t: "Analyze", ph: "Paste a video link or attach an ad to analyze...", sug: ["When does the product first appear?", "Which scenes may need policy review?"] },
  { k: "research", t: "Research", ph: "Which audience should look at this creative?", sug: ["A shopper who already buys this category", "Someone new to the brand"] },
  { k: "test", t: "Test", ph: "What do you want to test?", sug: ["Introduce the product earlier", "Try a different opening"] },
] as const;
const DIRS = [
  { k: "p", src: "/btv-dir-product.webp", t: "Product-led", alt: "Example: a serum bottle on a pale stone block in soft light" },
  { k: "l", src: "/btv-dir-lifestyle.webp", t: "Lifestyle-led", alt: "Example: two runners at golden hour with a city behind them" },
  { k: "s", src: "/btv-dir-story.webp", t: "Story-led", alt: "Example: a barista pouring coffee in a sunlit café" },
] as const;
export default function AdTubeHero() {
  const [k, setK] = useState<(typeof ACTS)[number]["k"]>("create"), [txt, setTxt] = useState(""), [sent, setSent] = useState(false), [dir, setDir] = useState<string>("p");
  const a = ACTS.find((x) => x.k === k)!;
  return (
    <div className="adt adt1" role="group" aria-label="AdTube concept interface. Illustrative, not a working product on this page.">
      <div className="adt-bar"><AdTube size={20} tag /><span>Independent product concept</span></div>
      <div className="adt-body">
        <h3 className="adt-q">Let’s make a better ad.</h3>
        <p className="adt-sub">An AI-powered creative intelligence studio for YouTube advertisers.</p>
        <form className="adt-box" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
          <label className="sr-only" htmlFor="adt-in">Product URL or creative brief</label>
          <textarea id="adt-in" rows={2} value={txt} onChange={(e) => { setTxt(e.target.value); setSent(false); }} placeholder={a.ph} />
          <div className="adt-tools">
            <button type="button" className="adt-chip" onClick={() => setTxt((t) => t || "Attached: brand-guide.pdf (example)")}>＋ Attach</button>
            <button type="button" className="adt-chip" onClick={() => setTxt((t) => (t ? t + " " : "") + "https://example.com/product")}>Product URL</button>
            <button type="submit" className="adt-go">{a.t} ▸</button>
          </div>
        </form>
        {sent && <p className="adt-note g-fade" role="status">This is a concept preview. <Link href="/work/beyond-the-view/studio">Open AdTube Studio</Link> to try the workflow.</p>}
        <div className="adt-actrow" role="group" aria-label="Start with">
          {ACTS.map((x) => <button key={x.k} aria-pressed={k === x.k} onClick={() => { setK(x.k); setSent(false); }}>{x.t}</button>)}
        </div>
        <div className="adt-sug" aria-label="Suggestions">{a.sug.map((s) => <button key={s} onClick={() => { setTxt(s); setSent(false); }}>{s}</button>)}</div>
        <p className="adt-lab">Explore creative directions · example thumbnails</p>
        <ul className="adt-dirs">{DIRS.map((d) => <li key={d.k}><button aria-pressed={dir === d.k} onClick={() => { setDir(d.k); setTxt(`Try a ${d.t.toLowerCase()} direction`); setSent(false); }}><span><img src={d.src} alt={d.alt} width={700} height={511} loading="lazy" decoding="async" /></span><b>{d.t}</b></button></li>)}</ul>
      </div>
    </div>
  );
}
