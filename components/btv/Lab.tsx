"use client";
import "./btv.css";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Art from "./Art";
import { Alternatives, Attention, Audience, Economics, Experiment, Findings } from "./Tabs";
import { DURATION, MARKERS, SCENES, SOURCE_NOTE, TIER, VARIANTS, fmt, sceneAt } from "@/lib/btv/data";

const TABS = [["findings", "Narrative"], ["attention", "Commercial attention"], ["audience", "Audience research"], ["alternatives", "Creative alternatives"], ["experiment", "Experiment"], ["economics", "Economics"]] as const;
type Tab = (typeof TABS)[number][0];
const SPEEDS = [1, 4, 12];
const reduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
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

export default function Lab({ compact = false }: { compact?: boolean }) {
  const [mode, setMode] = useState<"demo" | "live">("demo");
  const [t, setT] = useState(0), [playing, setPlaying] = useState(false), [speed, setSpeed] = useState(4);
  const [tab, setTab] = useState<Tab>("findings");
  const [leftOpen, setLeft] = useState(true), [rightOpen, setRight] = useState(true);
  const [sel, setSel] = useState<string | null>(null);
  const [vid, setVid] = useState("A");
  const [chat, setChat] = useState<{ q: string; text: string }[]>([]);
  const [free, setFree] = useState("");
  const [file, setFile] = useState<{ url: string; name: string } | null>(null);
  const [notes, setNotes] = useState<{ t: number; text: string }[]>([]);
  const [note, setNote] = useState("");
  const [objective, setObjective] = useState("conversions");
  const video = useRef<HTMLVideoElement>(null);
  const scene = sceneAt(t);

  useEffect(() => { if (window.innerWidth < 1100) { setLeft(false); setRight(false); } const h = window.location.hash.slice(1) as Tab; if (TABS.some(([k]) => k === h)) setTab(h); }, []);
  useEffect(() => {
    if (!playing || mode !== "demo") return;
    const id = setInterval(() => setT((x) => { const n = x + 0.1 * speed; if (n >= DURATION) { setPlaying(false); return DURATION - 0.01; } return n; }), 100);
    return () => clearInterval(id);
  }, [playing, speed, mode]);
  useEffect(() => () => { if (file) URL.revokeObjectURL(file.url); }, [file]);

  const seek = useCallback((x: number) => { setT(Math.max(0, Math.min(DURATION - 0.01, x))); if (video.current) video.current.currentTime = x; }, []);
  const ask = (q: string) => { if (!q.trim()) return; const r = reply(q); setChat((c) => [...c, { q, text: r.text }]); if (r.at !== undefined) { seek(r.at); setPlaying(false); } setFree(""); };
  const pick = (o: (typeof ALL_OBS)[number]) => { setSel(o.id); seek(o.scene.start); setTab("findings"); setPlaying(false); };
  const onFile = (f: File | null) => { if (!f) return; if (f.size > 200 * 1024 * 1024) { alert("That file is over 200 MB. Choose a shorter clip."); return; } if (file) URL.revokeObjectURL(file.url); setFile({ url: URL.createObjectURL(f), name: f.name }); setNotes([]); };
  const live = mode === "live";

  const pct = (x: number) => `${(x / DURATION) * 100}%`;
  return (
    <div className={`btv-studio${compact ? " is-compact" : ""}`} data-left={leftOpen} data-right={rightOpen}>
      <header className="btv-top">
        <div className="btv-modes" role="group" aria-label="Mode"><button aria-pressed={!live} onClick={() => setMode("demo")}>Curated demonstration</button><button aria-pressed={live} onClick={() => { setMode("live"); setPlaying(false); }}>Live analysis</button></div>
        <p className="btv-mode-note">{live ? "Live analysis · no analysis is running" : "Curated demonstration · prepared observations, not live model output"}</p>
        <div className="btv-panels"><button aria-pressed={leftOpen} onClick={() => setLeft(!leftOpen)}>Context</button><button aria-pressed={rightOpen} onClick={() => setRight(!rightOpen)}>Assistant</button></div>
      </header>

      <div className="btv-grid">
        {leftOpen && (
          <aside className="btv-left" aria-label="Creative context">
            <p className="btv-lab">Advertisement library</p>
            <ul className="btv-lib"><li className={!live ? "on" : ""}><button onClick={() => setMode("demo")}><b>Aged garlic supplement ad</b><span>Reconstruction · 4:00 · from the author’s observation</span></button></li>
              <li className={live ? "on" : ""}><button onClick={() => setMode("live")}><b>{file ? file.name : "Your own video"}</b><span>{file ? "Plays here only. Not uploaded." : "Choose a file to play it here"}</span></button></li></ul>
            {live && <div className="btv-up"><label className="btv-file">Choose a video<input type="file" accept="video/*" onChange={(e) => onFile(e.target.files?.[0] ?? null)} /></label>{file && <button className="btv-del" onClick={() => { URL.revokeObjectURL(file.url); setFile(null); setNotes([]); }}>Remove video</button>}<p className="btv-quiet">The file stays in your browser. Nothing is uploaded or stored. Maximum 200 MB.</p></div>}
            <p className="btv-lab">Campaign</p>
            <label className="btv-f">Objective<select value={objective} onChange={(e) => setObjective(e.target.value)}><option value="conversions">Conversions</option><option value="awareness">Brand awareness</option></select></label>
            <label className="btv-f">Product and brand<input defaultValue="Aged garlic supplement" aria-label="Product and brand" /></label>
            <label className="btv-f">Intended audience<input defaultValue="Adults interested in daily wellness" aria-label="Intended audience" /></label>
            <p className="btv-lab">Creative variants</p>
            <ul className="btv-vars"><li><span>Original</span></li>{VARIANTS.map((v) => <li key={v.id}><button onClick={() => { setVid(v.id); setTab("alternatives"); }}><b>{v.label}</b> {v.name}<span>{v.duration}</span></button></li>)}</ul>
          </aside>
        )}

        <section className="btv-center" aria-label="Cinematic workspace">
          {!live ? (
            <>
              <div className="btv-stage">
                <Art kind={scene.art} label={`Abstract frame for scene ${scene.n}: ${scene.title}`} />
                <div className="btv-cap"><b>{fmt(t)}</b> {scene.narration}</div>
                {scene.product !== "none" && <span className="btv-prod">Product on screen</span>}
                <span className="btv-tm">Reconstruction · stand-in photographs</span>
              </div>
              <div className="btv-ctl">
                <button className="btv-play" onClick={() => { if (t >= DURATION - 1) seek(0); setPlaying(!playing); }} aria-label={playing ? "Pause" : "Play"}>{playing ? "Pause" : "Play"}</button>
                <input type="range" min={0} max={DURATION} step={0.5} value={t} onChange={(e) => { seek(+e.target.value); setPlaying(false); }} aria-label="Position" aria-valuetext={`${fmt(t)} of ${fmt(DURATION)}, scene ${scene.n}`} />
                <span className="btv-time">{fmt(t)} / {fmt(DURATION)}</span>
                <div role="group" aria-label="Speed" className="btv-speed">{SPEEDS.map((s) => <button key={s} aria-pressed={speed === s} onClick={() => setSpeed(s)}>{s}×</button>)}</div>
                <button className="btv-jump" onClick={() => { seek(MARKERS.firstProduct); setPlaying(false); }}>Jump to product</button>
              </div>
              <div className="btv-tl" aria-label="Narrative timeline">
                <div className="btv-row"><span>Scenes</span><div className="btv-track">{SCENES.map((s) => <button key={s.id} className={s.id === scene.id ? "on" : ""} style={{ left: pct(s.start), width: pct(s.end - s.start) }} onClick={() => { seek(s.start); setPlaying(false); }} aria-label={`Scene ${s.n}, ${s.title}, ${fmt(s.start)}`}>{s.n}</button>)}</div></div>
                <div className="btv-row"><span>Emotion</span><div className="btv-track em">{SCENES.map((s) => <i key={s.id} style={{ left: pct(s.start), width: pct(s.end - s.start) }}>{s.emotion}</i>)}</div></div>
                <div className="btv-row"><span>Product</span><div className="btv-track"><i className="pd none" style={{ left: 0, width: pct(MARKERS.firstProduct) }}>no product</i><i className="pd" style={{ left: pct(MARKERS.firstProduct), width: pct(DURATION - MARKERS.firstProduct) }}>product and brand</i></div></div>
                <div className="btv-row"><span>Observations</span><div className="btv-track">{ALL_OBS.map((o) => <button key={o.id} className={`dot k-${o.kind}${o.tier === "review" ? " rv" : ""}${sel === o.id ? " on" : ""}`} style={{ left: pct(o.scene.start + 3 + (o.scene.obs.indexOf(o) * 5)) }} onClick={() => pick(o)} aria-label={`${o.kind}: ${o.text}`} />)}</div></div>
                <div className="btv-row"><span>Call to action</span><div className="btv-track"><button className="dot cta" style={{ left: pct(MARKERS.firstCta) }} onClick={() => seek(MARKERS.firstCta)} aria-label={`Call to action at ${fmt(MARKERS.firstCta)}`} /></div></div>
                <div className="btv-head" style={{ left: `calc(7.5rem + (100% - 7.5rem) * ${t / DURATION})` }} aria-hidden="true" />
              </div>
              <ul className="btv-thumbs" aria-label="Scenes">{SCENES.map((s) => <li key={s.id}><button className={s.id === scene.id ? "on" : ""} onClick={() => { seek(s.start); setPlaying(false); }}><Art kind={s.art} /><span>{s.n} · {fmt(s.start)}</span></button></li>)}</ul>
              <ol className="btv-trans" aria-label="Narration summary, paraphrased"><li className="btv-lab">Narration summary · paraphrased, not a transcript</li>{SCENES.map((s) => <li key={s.id} className={s.id === scene.id ? "on" : ""}><button onClick={() => { seek(s.start); setPlaying(false); }}><b>{fmt(s.start)}</b> {s.narration}</button></li>)}</ol>
              <p className="btv-quiet">{SOURCE_NOTE}</p>
            </>
          ) : (
            <div className="btv-livebox">
              {file ? <video ref={video} src={file.url} controls className="btv-video" onTimeUpdate={(e) => setT(e.currentTarget.currentTime)} aria-label={`Your video: ${file.name}`} /> : <div className="btv-empty"><b>No video yet</b><p>Choose a video in the left panel. It plays here in your browser.</p></div>}
              <div className="btv-block" role="status"><b>Live analysis isn’t available in this build.</b><p>It would need a server-side multimodal API key, which isn’t configured. Nothing is being analyzed and no results are shown. Your video is not uploaded anywhere. You can still play it and add your own notes.</p></div>
              {file && <form className="btv-notef" onSubmit={(e) => { e.preventDefault(); if (note.trim()) { setNotes((n) => [...n, { t, text: note.trim() }].sort((a, b) => a.t - b.t)); setNote(""); } }}><label><span className="sr-only">Note</span><input value={note} onChange={(e) => setNote(e.target.value)} placeholder="Add a note at the current time" /></label><button>Add note</button></form>}
              {notes.length > 0 && <ul className="btv-list">{notes.map((n, i) => <li key={i}><button onClick={() => { if (video.current) video.current.currentTime = n.t; }}><b>{fmt(n.t)}</b> {n.text}</button></li>)}</ul>}
            </div>
          )}
          <h2 className="sr-only">Workbench</h2>
          <nav className="btv-tabs" role="tablist" aria-label="Workbench">{TABS.map(([k, l]) => <button key={k} role="tab" id={`tab-${k}`} aria-selected={tab === k} onClick={() => setTab(k)}>{l}</button>)}</nav>
          <div role="tabpanel" aria-labelledby={`tab-${tab}`} className="btv-panel">
            {live && ["findings", "attention", "audience", "alternatives"].includes(tab) ? <div className="btv-tab"><p className="btv-note">This view needs an analyzed video. Live analysis isn’t running, so there is nothing to show. The curated demonstration has prepared examples of each view.</p><button className="btv-link" onClick={() => setMode("demo")}>Open the curated demonstration</button></div> : null}
            {(!live || tab === "experiment" || tab === "economics") && (<>
              {tab === "findings" && <Findings scene={scene} seek={(x) => { seek(x); setPlaying(false); }} sel={sel} setSel={setSel} />}
              {tab === "attention" && <Attention seek={(x) => { seek(x); setPlaying(false); }} />}
              {tab === "audience" && <Audience />}
              {tab === "alternatives" && <Alternatives vid={vid} setVid={setVid} />}
              {tab === "experiment" && <Experiment />}
              {tab === "economics" && <Economics />}
            </>)}
          </div>
        </section>

        {rightOpen && (
          <aside className="btv-right" aria-label="AI research assistant">
            <p className="btv-lab">Research assistant</p>
            <p className="btv-quiet">{live ? "Not running." : "Prepared observations, each tied to a scene. Select one to jump there."}</p>
            {!live && <ul className="btv-ol">{ALL_OBS.filter((o) => o.kind !== "fact" || o.scene.n === 5).map((o) => (
              <li key={o.id}><button className={sel === o.id ? "on" : ""} onClick={() => pick(o)}><span className="btv-ts">{fmt(o.scene.start)}</span><span className={`btv-tag k-${o.kind}`}>{o.kind === "fact" ? "Observed" : o.kind === "interpretation" ? "Interpretation" : "Hypothesis"}</span>{o.tier && <span className={`btv-tag t-${o.tier}`}>{o.tier === "review" ? "Needs review" : o.tier === "contextual" ? "Human judgment" : "Optional"}</span>}<span>{o.text}</span></button></li>))}</ul>}
            {!live && <><div className="btv-sugg">{ASK.map((q) => <button key={q} onClick={() => ask(q)}>{q}</button>)}</div>
              <ul className="btv-chat" aria-live="polite">{chat.slice(-3).map((c, i) => <li key={i}><b>{c.q}</b><p>{c.text}</p></li>)}</ul>
              <form onSubmit={(e) => { e.preventDefault(); ask(free); }}><label><span className="sr-only">Ask the assistant</span><input value={free} onChange={(e) => setFree(e.target.value)} placeholder="Ask about this ad" /></label><button>Ask</button></form></>}
            <p className="btv-quiet" style={{ marginTop: 10 }}>{Object.values(TIER).map((t) => t.label).join(" · ")}</p>
          </aside>
        )}
      </div>
    </div>
  );
}
