"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import AdTube from "./Brand";
import Guided from "./Guided";
import { CreateView } from "./Create";
import type { StageKey } from "./Stages";
import { EMPTY, type Brief } from "@/lib/btv/create";

// The AdTube home screen for the "See AdTube in action" section.
// Create: a conversational input becomes a brief, script outline and storyboard through templates (no model, no page fetch, no video).
// Analyze: describe or load an ad. Live analysis isn't configured, so nothing is analyzed. The Resilia case is the working demonstration.
const EX = [
  { k: "product", t: "Product-led", d: "Show what makes it special.", src: "/btv-ex-product.webp", alt: "Example: a glass dropper bottle in dappled palm-leaf shadow on a warm background", prompt: "A product-led ad that shows what makes it special.", tone: "direct" },
  { k: "lifestyle", t: "Lifestyle-led", d: "Show it in everyday life.", src: "/btv-ex-lifestyle.webp", alt: "Example: a woman running through a golden field at sunset", prompt: "A lifestyle-led ad that shows it in everyday life.", tone: "warm" },
  { k: "story", t: "Story-led", d: "Make the message memorable.", src: "/btv-ex-story.webp", alt: "Example: two people laughing across a café table with two coffee cups", prompt: "A story-led ad that makes the message memorable.", tone: "playful" },
] as const;
const CAPS: [string, string, StageKey | "create"][] = [["Create", "Generate a creative brief, script and storyboard.", "create"], ["Understand", "Analyze narrative, commercial messaging and potential concerns.", "understand"], ["Improve", "Explore audience perspectives and refine creative alternatives.", "improve"], ["Test", "Design experiments to validate creative effectiveness.", "experiment"]];
const URL_RE = /https?:\/\/\S+/i;
type View = { k: "home" } | { k: "result"; b: Brief; url: boolean } | { k: "resilia"; stage: StageKey };

export default function AdTubeStart() {
  const [view, setView] = useState<View>({ k: "home" }), [tab, setTab] = useState<"create" | "analyze">("create");
  const [txt, setTxt] = useState(""), [dir, setDir] = useState<string>(""), [files, setFiles] = useState<{ name: string; kind: "file" | "image"; url?: string }[]>([]), [msg, setMsg] = useState("");
  const ta = useRef<HTMLTextAreaElement>(null), top = useRef<HTMLDivElement>(null);
  useEffect(() => () => files.forEach((f) => f.url && URL.revokeObjectURL(f.url)), [files]);
  const goto = (v: View) => { setView(v); setMsg(""); requestAnimationFrame(() => top.current?.scrollIntoView({ block: "nearest", behavior: "smooth" })); };
  const pick = (e: React.ChangeEvent<HTMLInputElement>, kind: "file" | "image") => {
    const f = e.target.files?.[0]; e.target.value = ""; if (!f) return;
    if (f.size > 200 * 1024 * 1024) { setMsg("That file is over 200 MB. Choose a smaller one."); return; }
    setFiles((x) => [...x, { name: f.name, kind, url: f.type.startsWith("video/") ? URL.createObjectURL(f) : undefined }]); setMsg("");
  };
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (tab === "create") {
      const t = txt.trim(); if (!t && !files.length) { setMsg("Describe your product, share an idea or paste a product URL to begin."); return; }
      const url = (t.match(URL_RE) ?? [""])[0]; const rest = t.replace(URL_RE, "").trim();
      const d = EX.find((x) => x.k === dir);
      goto({ k: "result", url: !!url, b: { ...EMPTY, url, product: rest || "[Product name]", tone: (d?.tone ?? "warm") as Brief["tone"], objective: "conversions", duration: 30 } });
    } else {
      if (!txt.trim() && !files.length) { setMsg("Describe the ad you want to analyze, or load a video."); return; }
      setMsg("Live analysis isn’t available in this build, so nothing was analyzed. The Resilia case below shows what AdTube would do.");
    }
  };
  const vid = files.find((f) => f.url);
  if (view.k === "resilia") return (
    <div ref={top} className="ads ads-flow g-fade"><button className="ads-back" onClick={() => goto({ k: "home" })}>← AdTube home</button><Guided initial={view.stage} /></div>
  );
  if (view.k === "result") return (
    <div ref={top} className="ads ads-flow g-fade">
      <button className="ads-back" onClick={() => goto({ k: "home" })}>← AdTube home</button>
      {view.url && <p className="g-note" role="status" style={{ background: "none" }}>AdTube doesn’t fetch product pages in this preview. The brief below uses only the text you wrote, so check the details against your page.</p>}
      <CreateView b={view.b} back={() => goto({ k: "home" })} next={() => goto({ k: "resilia", stage: "understand" })} />
      <div className="g-cta"><Link className="g-btn" href="/work/beyond-the-view/studio">Continue in AdTube Studio</Link></div>
    </div>
  );
  return (
    <div ref={top} className="ads">
      <div className="ads-bar"><AdTube size={20} /><span>Product concept</span></div>
      <div className="ads-body">
        <h4 className="ads-q">What are we creating today?</h4>
        <p className="ads-sub">Your product. Your story. A better ad.</p>
        <div className="ads-tabs" role="group" aria-label="Start with"><button aria-pressed={tab === "create"} onClick={() => { setTab("create"); setMsg(""); }}>Create an ad</button><button aria-pressed={tab === "analyze"} onClick={() => { setTab("analyze"); setMsg(""); }}>Analyze an ad</button></div>
        <form className="ads-box" onSubmit={submit}>
          <label className="sr-only" htmlFor="ads-in">{tab === "create" ? "Describe your product, share an idea or paste a product URL" : "Describe the ad you want to analyze"}</label>
          <textarea id="ads-in" ref={ta} rows={3} value={txt} onChange={(e) => { setTxt(e.target.value); setMsg(""); }} placeholder={tab === "create" ? "Describe your product, share an idea or paste a product URL..." : "Describe an existing ad, or load a video to look at it..."} />
          {files.length > 0 && <ul className="ads-files">{files.map((f, i) => <li key={i}>{f.name}<button type="button" aria-label={`Remove ${f.name}`} onClick={() => setFiles((x) => x.filter((_, k) => k !== i))}>×</button></li>)}</ul>}
          <div className="ads-tools">
            <label className="ads-ic">＋ Attach<input type="file" onChange={(e) => pick(e, "file")} accept={tab === "analyze" ? "video/*" : undefined} /></label>
            <label className="ads-ic">Image<input type="file" accept="image/*" onChange={(e) => pick(e, "image")} /></label>
            <button type="button" className="ads-ic" onClick={() => { setTxt((t) => (t && !/\s$/.test(t) ? t + " " : t) + "https://"); ta.current?.focus(); }}>Link</button>
            <button type="submit" className="ads-go">{tab === "create" ? "Create" : "Analyze"} ▸</button>
          </div>
        </form>
        {msg && <p className="ads-msg g-fade" role="status">{msg}</p>}
        {tab === "analyze" && vid && <video className="ads-vid g-fade" src={vid.url} controls aria-label={`Your video: ${vid.name}`} />}
        <p className="ads-lab">Explore creative directions</p>
        <ul className="ads-ex">{EX.map((x) => <li key={x.k}><button aria-pressed={dir === x.k} onClick={() => { setDir(x.k); setTab("create"); setTxt(x.prompt); setMsg(""); ta.current?.focus(); }}><span><img src={x.src} alt={x.alt} width={760} height={557} loading="lazy" decoding="async" /></span><b>{x.t}</b><i>{x.d}</i></button></li>)}</ul>
        <p className="ads-note">Example thumbnails. Creating gives a template brief, script and storyboard, not model output.</p>
        <div className="ads-case"><div><b>Try the Resilia case</b><span>Explore how AdTube could improve the advertisement that inspired this project.</span></div><button onClick={() => goto({ k: "resilia", stage: "understand" })}>Explore →</button></div>
      </div>
      <ul className="ads-caps" aria-label="What AdTube does">{CAPS.map(([t, d, k]) => <li key={t}><button onClick={() => (k === "create" ? (setTab("create"), ta.current?.focus(), top.current?.scrollIntoView({ block: "start", behavior: "smooth" })) : goto({ k: "resilia", stage: k as StageKey }))}><b>{t}</b><span>{d}</span></button></li>)}</ul>
    </div>
  );
}
