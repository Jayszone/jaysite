"use client";
import { useState } from "react";
import AdTube from "./Brand";

// Existing Google capabilities, checked against Google's own documentation (see the notes page). AdTube is an independent proposed extension.
const L = [
  { k: "gem", t: "Gemini", b: "Multimodal understanding, research, reasoning and creative recommendations.", more: "Gemini can take video as input and refer to moments by timestamp, which is what narrative analysis needs." },
  { k: "veo", t: "Veo and image generation", b: "Visual storytelling, storyboard generation and creative production.", more: "Google’s generative video and image models. Availability and model names change, so check the live documentation." },
  { k: "ads", t: "Google Ads and Asset Studio", b: "Campaign context, creative workflows, controlled experimentation and performance feedback.", more: "Asset Studio already helps advertisers create and edit assets with generative AI. AdTube is not a replacement. It adds deeper narrative research and validation." },
] as const;
export default function Layers() {
  const [k, setK] = useState<string>("ads");
  const s = L.find((x) => x.k === k)!;
  return (
    <div>
      <div className="g-layers" role="group" aria-label="Google capabilities AdTube builds on">
        {L.map((x) => <button key={x.k} aria-pressed={k === x.k} onClick={() => setK(x.k)}><small>Exists today</small><b>{x.t}</b><span>{x.b}</span></button>)}
      </div>
      <div className="g-join" aria-hidden="true"><svg viewBox="0 0 560 46"><g stroke="currentColor" strokeOpacity=".5" fill="none" strokeWidth="2"><path d="M93 0 V16 Q93 24 105 24 H275 V46" /><path d="M280 0 V46" /><path d="M467 0 V16 Q467 24 455 24 H285 V46" /></g></svg><AdTube size={26} tag /></div>
      <p className="g-stext g-fade" key={k} aria-live="polite" style={{ marginTop: 16 }}><b>{s.t}.</b> {s.more}</p>
      <p className="g-quiet">AdTube is my proposed extension, focused on narrative research, creative validation and continuous improvement.</p>
    </div>
  );
}
