"use client";
import { useEffect, useRef, useState } from "react";

// Horizontal flow. Existing Google tools on the left, the proposed Lab as the focal point. Descriptions are checked against Google's own documentation (see the notes page).
const STAGE = [
  { k: "tools", name: "Existing creative tools", tag: "Exists today", text: "Gemini, image generation and Veo create the raw material. They make production faster and cheaper." },
  { k: "asset", name: "Google Ads Asset Studio", tag: "Exists today", text: "Brings generative AI tools together in Google Ads to create, edit and manage campaign assets." },
  { k: "lab", name: "Creative Intelligence Lab", tag: "Proposed", text: "A proposed step before launch: understand the story, explore audience interpretation, improve the creative and design a test." },
  { k: "dep", name: "Campaign deployment", tag: "Exists today", text: "Campaigns run on YouTube, where Google Ads already reports views and conversions separately. The proposal adds controlled tests of variants." },
  { k: "fb", name: "Performance feedback", tag: "Exists today, extended by the proposal", text: "Real outcomes flow back to the Lab, so each finding is checked against results. Until then every finding is a hypothesis." },
];
export default function Ecosystem() {
  const [sel, setSel] = useState("lab"), [go, setGo] = useState(false), box = useRef<HTMLDivElement>(null);
  useEffect(() => { const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setGo(true); io.disconnect(); } }, { threshold: 0.3 }); if (box.current) io.observe(box.current); return () => io.disconnect(); }, []);
  const s = STAGE.find((x) => x.k === sel)!;
  return (
    <div ref={box} className={`g-eco2${go ? " go" : ""}`}>
      <ol className="g-eflow" aria-label="Creative ecosystem. Select a stage.">
        <li className="tools"><button aria-pressed={sel === "tools"} onClick={() => setSel("tools")}><small>Exists today</small><span>Gemini</span><span>Image generation</span><span>Veo</span></button></li>
        <li className="ar" aria-hidden="true" />
        <li><button aria-pressed={sel === "asset"} onClick={() => setSel("asset")}><small>Exists today</small><b>Asset Studio</b></button></li>
        <li className="ar" aria-hidden="true" />
        <li className="labcell"><button className="lab" aria-pressed={sel === "lab"} onClick={() => setSel("lab")}><small>Proposed</small><b>Creative Intelligence Lab</b></button></li>
        <li className="ar" aria-hidden="true" />
        <li><button aria-pressed={sel === "dep"} onClick={() => setSel("dep")}><small>Exists today</small><b>Campaign deployment</b></button></li>
        <li className="ar" aria-hidden="true" />
        <li><button aria-pressed={sel === "fb"} onClick={() => setSel("fb")}><small>Exists today</small><b>Performance feedback</b></button></li>
      </ol>
      <p className="g-loop" aria-hidden="true">↺ Feedback returns to creative research</p>
      <div className="g-stext g-fade" key={s.k} aria-live="polite"><b>{s.name}</b> <span className={`g-pill ${s.k === "lab" ? "h" : "f"}`}>{s.tag}</span><p>{s.text}</p></div>
    </div>
  );
}
