"use client";
import { useEffect, useRef, useState } from "react";
import Funnels from "./Funnels";
import { Experiment, Improve, Research, Understand } from "./Stages";
import { BriefForm, CreateView } from "./Create";
import AdTube from "./Brand";
import { EMPTY, type Brief } from "@/lib/btv/create";
import { DURATION, MARKERS, SCENES, SOURCE_NOTE, TIER, fmt, sceneAt } from "@/lib/btv/data";

const NAV = [["brief", "Brief", "Product, goal, audience"], ["create", "Create", "Script and storyboard"], ["understand", "Understand", "Narrative and risks"], ["improve", "Improve", "Directions and research"], ["test", "Test", "Experiments and economics"]] as const;
type Key = "home" | (typeof NAV)[number][0];
const ALL_OBS = SCENES.flatMap((s) => s.obs.map((o) => ({ ...o, scene: s })));

const ASK = ["How long until the product appears?", "Which scenes might need policy review?", "What would you test first?", "What can't this analysis tell us?"];
function reply(q: string): { text: string; at?: number } {
  const s = q.toLowerCase();
  if (/how long|product appear|first product|when/.test(s)) return { text: `About ${fmt(MARKERS.firstProduct)} in, roughly ${Math.round((MARKERS.firstProduct / DURATION) * 100)}% of the way through. The first four scenes show no product or brand. The timing is recalled, not measured.`, at: MARKERS.firstProduct };
  if (/policy|review|claim|medical|risk/.test(s)) { const o = ALL_OBS.filter((x) => x.tier === "review"); return { text: `${o.length} observations are flagged as potential issues requiring review: ${o.map((x) => `scene ${x.scene.n} (${fmt(x.scene.start)})`).join(" and ")}. Both concern the product appearing right after a cardiac storyline, which could imply a health benefit. A reviewer decides. This is not a finding that the ad breaks policy.`, at: o[0]?.scene.start }; }
  if (/test|experiment|first|recommend/.test(s)) return { text: "Test the product introduction time. Keep the story, name the product within the first five seconds, and compare against a cleared baseline on incremental conversions per dollar, with viewer satisfaction and negative feedback as guardrails." };
  if (/can't|cannot|limit|tell us|know/.test(s)) return { text: "It can’t say how the real ad performed, who watched, or whether viewers bought. The reconstruction is from memory. Audience answers are templates, not research. Only a campaign experiment can show whether a change helps." };
  return { text: "I can speak to timing, which scenes may need review, what to test first and what this can’t tell us. Select an observation on the right to jump to its scene." };
}



export default function Studio() {
  const [mode, setMode] = useState<"demo" | "live">("demo"), [view, setView] = useState<Key>("home"), [brief, setBrief] = useState<Brief>(EMPTY), [sub, setSub] = useState<string>("narrative");
  const [t, setT] = useState(30), [playing, setPlaying] = useState(false);
  const [left, setLeft] = useState(true), [right, setRight] = useState(true);
  const [chat, setChat] = useState<{ q: string; text: string }[]>([]), [free, setFree] = useState("");
  const [file, setFile] = useState<{ url: string; name: string } | null>(null), [note, setNote] = useState(""), [notes, setNotes] = useState<{ t: number; text: string }[]>([]);
  const [sel, setSel] = useState<string>("S1a");
  const video = useRef<HTMLVideoElement>(null);
  const scene = sceneAt(t), live = mode === "live";
  useEffect(() => { if (window.innerWidth < 1100) { setLeft(false); setRight(false); } }, []);
  useEffect(() => {
    if (!playing || live) return;
    const id = setInterval(() => setT((x) => { const n = x + 1.2; if (n >= DURATION) { setPlaying(false); return DURATION - 0.01; } return n; }), 100);
    return () => clearInterval(id);
  }, [playing, live]);
  useEffect(() => () => { if (file) URL.revokeObjectURL(file.url); }, [file]);
  const seek = (x: number) => { setT(Math.max(0, Math.min(DURATION - 0.01, x))); if (video.current) video.current.currentTime = x; };
  const ask = (q: string) => { if (!q.trim()) return; const r = reply(q); setChat((c) => [...c, { q, text: r.text }]); if (r.at !== undefined) { seek(r.at); setPlaying(false); } setFree(""); };
  const onFile = (f: File | null) => { if (!f) return; if (f.size > 200 * 1024 * 1024) { alert("That file is over 200 MB. Choose a shorter clip."); return; } if (file) URL.revokeObjectURL(file.url); setFile({ url: URL.createObjectURL(f), name: f.name }); };
  const pct = (x: number) => `${(x / DURATION) * 100}%`;
  const go = (k: Key, sb?: string) => { setView(k); if (sb) setSub(sb); setPlaying(false); };
  const needsAd = view === "understand";
  return (
    <div className="g-studio" data-left={left} data-right={right}>
      <header className="g-st-top">
        <AdTube size={17} tag />
        <div className="g-act" role="group" aria-label="Mode"><button aria-pressed={!live} onClick={() => setMode("demo")}>Curated demonstration</button><button aria-pressed={live} onClick={() => { setMode("live"); setPlaying(false); }}>Live analysis</button></div>
        <p className="g-quiet">{live ? "Live analysis · nothing is running" : "Curated demonstration · prepared findings, not live model output"}</p>
        <div className="g-act" style={{ marginLeft: "auto" }}><button aria-pressed={left} onClick={() => setLeft(!left)}>Navigation</button><button aria-pressed={right} onClick={() => setRight(!right)}>Research panel</button></div>
      </header>
      <div className="g-st-grid">
        {left && (
          <nav className="g-rail" aria-label="Studio stages">
            <button aria-pressed={view === "home"} aria-current={view === "home" ? "page" : undefined} onClick={() => go("home")}><i>⌂</i><b>Home</b><span>What are we creating?</span></button>
            {NAV.map(([k, l, d], i) => <button key={k} aria-pressed={view === k} aria-current={view === k ? "page" : undefined} onClick={() => go(k)}><i>0{i + 1}</i><b>{l}</b><span>{d}</span></button>)}
            <p className="g-quiet" style={{ marginTop: 14 }}>Advertisement</p>
            <p style={{ fontSize: 13 }}><b>Aged garlic supplement ad</b><br /><span className="g-quiet">Reconstruction · 4:00 · from the author’s observation</span></p>
            {live && <div className="g-up"><label className="g-filebtn">Choose a video<input type="file" accept="video/*" onChange={(e) => onFile(e.target.files?.[0] ?? null)} /></label>{file && <button className="g-link" style={{ color: "var(--kt)" }} onClick={() => { setFile(null); setNotes([]); }}>Remove video</button>}<p className="g-quiet">Plays in your browser only. Never uploaded.</p></div>}
          </nav>
        )}
        <div className="g-main" role="region" aria-label="Workspace">
          {live && view === "understand" ? (
            <div>
              {file ? <video ref={video} src={file.url} controls className="g-vid" onTimeUpdate={(e) => setT(e.currentTarget.currentTime)} aria-label={`Your video: ${file.name}`} /> : <div className="g-stage g-after"><div><b>No video yet</b><p>Choose a file in the navigation panel. It plays here only, in your browser.</p></div></div>}
              <div className="g-block" role="status" style={{ background: "#2a1d08", color: "#ffd9a0", borderColor: "#7a4a00" }}><b>Live analysis isn’t available in this build.</b><p style={{ marginTop: 4 }}>It would need a server-side multimodal API key, which isn’t configured. Nothing is analyzed and no results are shown. You can still watch your video and add your own notes.</p></div>
              {file && <form className="g-form" style={{ marginTop: 12 }} onSubmit={(e) => { e.preventDefault(); if (note.trim()) { setNotes((n) => [...n, { t, text: note.trim() }].sort((a, b) => a.t - b.t)); setNote(""); } }}><label>Note at {fmt(t)}<input value={note} onChange={(e) => setNote(e.target.value)} placeholder="What do you notice here?" style={{ border: "1px solid #3c4043", background: "var(--k2)", color: "var(--kt)", borderRadius: 8, padding: "8px 10px" }} /></label><div className="g-act"><button className="pri" type="submit">Add note</button></div></form>}
              {notes.length > 0 && <ul className="g-drawer" style={{ marginTop: 10 }}>{notes.map((n, i) => <li key={i}><button onClick={() => { if (video.current) video.current.currentTime = n.t; }}><b>{fmt(n.t)}</b> {n.text}</button></li>)}</ul>}
            </div>
          ) : (
            <div className="g-fade" key={view + sub}>
              {view === "home" && (
                <div className="g-stlight g-home">
                  <h2 className="adt-q" style={{ textAlign: "left" }}>What are we creating today?</h2>
                  <p className="g-quiet">Pick where to start. The workflow runs Brief, Create, Understand, Improve, Test.</p>
                  <div className="adt-acts" style={{ marginTop: 16 }}>
                    <button style={{ ["--c" as string]: "#4285F4" } as React.CSSProperties} onClick={() => go("brief")}><i /><b>Create an ad</b><span>Start from a product URL or a brief.</span></button>
                    <button style={{ ["--c" as string]: "#188038" } as React.CSSProperties} onClick={() => go("understand", "narrative")}><i /><b>Analyze an ad</b><span>Open the Resilia case, or upload your own video.</span></button>
                    <button style={{ ["--c" as string]: "#E37400" } as React.CSSProperties} onClick={() => go("understand", "research")}><i /><b>Research your audience</b><span>Synthetic perspectives on any scene.</span></button>
                    <button style={{ ["--c" as string]: "#FF0033" } as React.CSSProperties} onClick={() => go("test", "plan")}><i /><b>Test your creative</b><span>Design an experiment and check economics.</span></button>
                  </div>
                  <p className="g-quiet" style={{ marginTop: 14 }}>{live ? "Live mode: you can upload a video under Understand." : "Curated demonstration case: the Resilia ad, reconstructed from memory."}</p>
                </div>
              )}
              {view === "brief" && <BriefForm b={brief} set={setBrief} go={() => go("create")} />}
              {view === "create" && <CreateView b={brief} back={() => go("brief")} next={() => go("understand", "narrative")} />}
              {view === "understand" && <>
                <div className="g-steps" role="group" aria-label="Understand views" style={{ marginBottom: 12 }}><button aria-pressed={sub !== "research"} onClick={() => setSub("narrative")}>Narrative analysis</button><button aria-pressed={sub === "research"} onClick={() => setSub("research")}>Audience research</button></div>
                {sub === "research" ? <Research t={t} seek={seek} /> : <Understand t={t} seek={seek} go={(k) => { if (k === "research") setSub("research"); else go(k as Key); }} />}
              </>}
              {view === "improve" && <Improve />}
              {view === "test" && <>
                <div className="g-steps" role="group" aria-label="Test views" style={{ marginBottom: 12 }}>{[["plan", "Experiment plan"], ["economics", "Economics"], ["performance", "Performance"]].map(([k, l]) => <button key={k} aria-pressed={sub === k || (k === "plan" && !["economics", "performance"].includes(sub))} onClick={() => setSub(k)}>{l}</button>)}</div>
                {sub === "economics" ? <Funnels /> : sub === "performance" ? <div className="g-stlight"><h3 className="g-h3">Real campaign performance</h3><p className="g-p">No campaign data is connected, so nothing is shown. When an advertiser connects a campaign, results would appear here next to the experiment plan.</p><p className="g-quiet">AdTube never shows invented results.</p></div> : <Experiment />}
              </>}
            </div>
          )}
          {!live && needsAd && (
            <div className="g-botbar">
              <div className="g-act"><button className="pri" onClick={() => { if (t >= DURATION - 1) seek(0); setPlaying(!playing); }}>{playing ? "❚❚ Pause" : "▶ Play"}</button><button onClick={() => { seek(MARKERS.firstProduct); setPlaying(false); }}>Jump to product</button></div>
              <div className="g-tl" style={{ ["--p" as string]: t / DURATION, flex: 1, background: "transparent" } as React.CSSProperties}><div className="g-lyr"><span>{fmt(t)}</span><div className="g-trk">{SCENES.map((s) => <button key={s.id} className={s.id === scene.id ? "on" : ""} style={{ left: pct(s.start), width: pct(s.end - s.start) }} onClick={() => { seek(s.start); setPlaying(false); }} aria-label={`Scene ${s.n}: ${s.title}`}>{s.n}</button>)}</div></div><div className="g-head" /></div>
            </div>
          )}
          <p className="g-quiet" style={{ marginTop: 10 }}>{SOURCE_NOTE}</p>
        </div>
        {right && (
          <aside className="g-side" aria-label="Research panel">
            <h2 className="g-sidehead">Research assistant</h2>
            <p className="g-case">Case: the Resilia ad, reconstructed</p>
            <p className="g-quiet">{live ? "Not running." : "Prepared observations, each tied to a scene. Select one to jump there."}</p>
            {!live && <ul className="g-ol">{ALL_OBS.filter((o) => o.kind !== "fact" || o.scene.n === 5).map((o) => <li key={o.id}><button className={sel === o.id ? "on" : ""} onClick={() => { setSel(o.id); seek(o.scene.start); setPlaying(false); setView("understand"); }}><span className="ts">{fmt(o.scene.start)}</span> <span className={`g-pill ${o.kind === "interpretation" ? "i" : o.kind === "hypothesis" ? "h" : "f"}`}>{o.kind === "fact" ? "Observed" : o.kind === "interpretation" ? "Interpretation" : "Hypothesis"}</span>{o.text}</button></li>)}</ul>}
            {!live && <>
              <div className="g-act">{ASK.map((q) => <button key={q} onClick={() => ask(q)}>{q}</button>)}</div>
              <ul className="g-chat" aria-live="polite">{chat.slice(-3).map((c, i) => <li key={i}><b>{c.q}</b><p>{c.text}</p></li>)}</ul>
              <form onSubmit={(e) => { e.preventDefault(); ask(free); }} className="g-askf"><label><span className="sr-only">Ask the assistant</span><input value={free} onChange={(e) => setFree(e.target.value)} placeholder="Ask about this ad" /></label><button className="g-btn" type="submit">Ask</button></form>
            </>}
            <p className="g-quiet">{Object.values(TIER).map((x) => x.label).join(" · ")}</p>
          </aside>
        )}
      </div>
    </div>
  );
}
