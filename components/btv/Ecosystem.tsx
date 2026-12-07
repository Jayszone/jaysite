"use client";
import { useEffect, useRef, useState } from "react";

// Production tools converge into an ad, then a question. Stage descriptions are checked against Google's own documentation (see Notes). The Lab is a proposal.
const TOOLS = [["Gemini", "Understands text, images and video"], ["Image generation", "Makes still images from prompts"], ["Veo", "Makes video from prompts"], ["Asset Studio", "Creates and edits campaign assets in Google Ads"]] as const;
const STAGE = [
  { k: "prod", name: "Creative production", tag: "Exists today", text: "Google already offers generative AI for creative, including Gemini, image generation, Veo and Asset Studio in Google Ads. Making an ad is getting faster and cheaper." },
  { k: "lab", name: "Creative Intelligence Lab", tag: "Proposed", text: "A proposed step between Asset Studio and launch. It would help advertisers understand the story, explore audience interpretation and decide what to test, before spending distribution budget." },
  { k: "dep", name: "Campaign deployment", tag: "Exists today", text: "Campaigns run on YouTube and Google Ads reports views and conversions separately. The proposal would add controlled tests of the creative variants that research suggests." },
  { k: "fb", name: "Performance feedback", tag: "Exists today, extended by the proposal", text: "Results flow back to the Lab, so each finding is checked against real outcomes. Until then, everything the Lab says is a hypothesis." },
];
export default function Ecosystem() {
  const [sel, setSel] = useState("lab"), [go, setGo] = useState(false), box = useRef<HTMLDivElement>(null);
  useEffect(() => { const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setGo(true); io.disconnect(); } }, { threshold: 0.35 }); if (box.current) io.observe(box.current); return () => io.disconnect(); }, []);
  const s = STAGE.find((x) => x.k === sel)!;
  return (
    <div ref={box} className={`g-eco${go ? " go" : ""}`}>
      <ul className="g-tools" aria-label="Google creative tools">{TOOLS.map(([n, d], i) => <li key={n} style={{ ["--i" as string]: i } as React.CSSProperties}><b>{n}</b><span>{d}</span></li>)}</ul>
      <div className="g-adnode" aria-hidden="true">▶ A finished ad</div>
      <p className="g-ask">Is this creative ready for its audience?</p>
      <ol className="g-flowrow" aria-label="Opportunity map. Select a stage.">
        {STAGE.map((x) => <li key={x.k}><button className={`${x.k === "lab" ? "lab" : ""}`} aria-pressed={sel === x.k} onClick={() => setSel(x.k)}><small>{x.tag}</small>{x.name}</button></li>)}
      </ol>
      <p className="g-loop" aria-hidden="true">↺ Performance feedback returns to creative research</p>
      <div className="g-stext g-fade" key={s.k} aria-live="polite"><b>{s.name}</b> <span className={`g-pill ${s.k === "lab" ? "h" : "f"}`}>{s.tag}</span><p>{s.text}</p></div>
    </div>
  );
}
