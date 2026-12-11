"use client";
import { useRef, useState } from "react";
import { EMPTY, type Brief } from "@/lib/btv/create";

// Home screen of AdTube Studio. Same look as the AdTube home on the case study page.
// Create: the prompt becomes a template brief (no model, no page fetch). Analyze: a video plays locally, nothing is analyzed (live analysis isn't configured).
const EX = [
  { k: "product", t: "Product-led", d: "Show what makes it special.", src: "/btv-dir-product.webp", alt: "Example: a serum bottle on a pale stone block in soft light", prompt: "A product-led ad that shows what makes it special.", tone: "direct" },
  { k: "lifestyle", t: "Lifestyle-led", d: "Show it in everyday life.", src: "/btv-dir-lifestyle.webp", alt: "Example: two runners at golden hour with a city behind them", prompt: "A lifestyle-led ad that shows it in everyday life.", tone: "warm" },
  { k: "story", t: "Story-led", d: "Make the message memorable.", src: "/btv-dir-story.webp", alt: "Example: a barista pouring coffee in a sunlit café", prompt: "A story-led ad that makes the message memorable.", tone: "playful" },
] as const;
const URL_RE = /https?:\/\/\S+/i;
type Go = (view: "brief" | "create" | "understand" | "improve" | "test", sub?: string) => void;
export default function StudioHome({ onCreate, onVideo, go }: { onCreate: (b: Brief) => void; onVideo: (f: File) => void; go: Go }) {
  const [tab, setTab] = useState<"create" | "analyze">("create"), [txt, setTxt] = useState(""), [dir, setDir] = useState(""), [msg, setMsg] = useState(""), [att, setAtt] = useState<string[]>([]);
  const ta = useRef<HTMLTextAreaElement>(null);
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const t = txt.trim();
    if (tab === "create") {
      if (!t) { setMsg("Describe your product, share an idea or paste a product URL to begin."); return; }
      const url = (t.match(URL_RE) ?? [""])[0], rest = t.replace(URL_RE, "").trim(), d = EX.find((x) => x.k === dir);
      onCreate({ ...EMPTY, url, product: rest || "[Product name]", tone: (d?.tone ?? "warm") as Brief["tone"] });
    } else if (!t) setMsg("Describe the ad you want to analyze, or load a video.");
    else setMsg("Live analysis isn’t available in this build, so nothing was analyzed. Try the Resilia case, or load a video to watch it here.");
  };
  return (
    <div className="sh">
      <h2 className="sh-q">What are we creating today?</h2>
      <p className="sh-sub">Your product. Your story. A better ad.</p>
      <div className="ads-tabs" role="group" aria-label="Start with"><button aria-pressed={tab === "create"} onClick={() => { setTab("create"); setMsg(""); }}>Create an ad</button><button aria-pressed={tab === "analyze"} onClick={() => { setTab("analyze"); setMsg(""); }}>Analyze an ad</button></div>
      <form className="ads-box" onSubmit={submit}>
        <label className="sr-only" htmlFor="sh-in">{tab === "create" ? "Describe your product, share an idea or paste a product URL" : "Describe the ad you want to analyze"}</label>
        <textarea id="sh-in" ref={ta} rows={3} value={txt} onChange={(e) => { setTxt(e.target.value); setMsg(""); }} placeholder={tab === "create" ? "Describe your product, share an idea or paste a product URL..." : "Describe an existing ad, or load a video to watch it..."} />
        {att.length > 0 && <ul className="ads-files">{att.map((n, i) => <li key={i}>{n}<button type="button" aria-label={`Remove ${n}`} onClick={() => setAtt((x) => x.filter((_, k) => k !== i))}>×</button></li>)}</ul>}
        <div className="ads-tools">
          {tab === "analyze" ? <label className="ads-ic">＋ Load a video<input type="file" accept="video/*" onChange={(e) => { const f = e.target.files?.[0]; e.target.value = ""; if (f) { if (f.size > 200 * 1024 * 1024) setMsg("That file is over 200 MB. Choose a smaller one."); else onVideo(f); } }} /></label>
            : <label className="ads-ic">＋ Attach<input type="file" onChange={(e) => { const f = e.target.files?.[0]; e.target.value = ""; if (f) setAtt((x) => [...x, f.name]); }} /></label>}
          {tab === "create" && <label className="ads-ic">Image<input type="file" accept="image/*" onChange={(e) => { const f = e.target.files?.[0]; e.target.value = ""; if (f) setAtt((x) => [...x, f.name]); }} /></label>}
          <button type="button" className="ads-ic" onClick={() => { setTxt((t) => (t && !/\s$/.test(t) ? t + " " : t) + "https://"); ta.current?.focus(); }}>Link</button>
          <button type="submit" className="ads-go">{tab === "create" ? "Create" : "Analyze"} ▸</button>
        </div>
      </form>
      {msg && <p className="ads-msg g-fade" role="status">{msg}</p>}
      <p className="ads-lab">Explore creative directions</p>
      <ul className="ads-ex">{EX.map((x) => <li key={x.k}><button aria-pressed={dir === x.k} onClick={() => { setDir(x.k); setTab("create"); setTxt(x.prompt); setMsg(""); ta.current?.focus(); }}><span><img src={x.src} alt={x.alt} width={700} height={511} loading="lazy" decoding="async" /></span><b>{x.t}</b><i>{x.d}</i></button></li>)}</ul>
      <p className="ads-note">Example thumbnails. Creating gives a template brief, script and storyboard, not model output.</p>
      <div className="ads-case"><div><b>Try the Resilia case</b><span>Explore how AdTube could improve the advertisement that inspired this project.</span></div><button onClick={() => go("understand", "narrative")}>Explore →</button></div>
    </div>
  );
}
