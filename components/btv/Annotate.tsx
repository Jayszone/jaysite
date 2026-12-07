"use client";
import { useState } from "react";
import Art from "./Art";
import { SCENES, fmt } from "@/lib/btv/data";
import { RECON } from "./Stages";

// Four annotations on the six-scene filmstrip. Each links to the scenes it refers to. Observations are separated from interpretations.
const NOTES = [
  { k: "resp", name: "Responsible messaging", scenes: [1, 4], kind: "Interpretation", text: "The exclusion storyline and the hospital-to-product order may imply a medical benefit or lean on stereotypes. Flagged for human review. Not a policy finding." },
  { k: "eff", name: "Creative effectiveness", scenes: [4], kind: "Observation", text: "The product and brand first appear at about 3:00, three quarters of the way through." },
  { k: "rel", name: "Audience relevance", scenes: [0, 1, 2, 3], kind: "Observation", text: "For about three minutes nothing connects the story to a product I had any reason to want." },
  { k: "att", name: "Attention quality", scenes: [2, 3], kind: "Interpretation", text: "Fear and sadness are reasons to keep watching. They are not evidence of interest in buying." },
] as const;
export default function Annotate() {
  const [k, setK] = useState<string>("eff");
  const n = NOTES.find((x) => x.k === k)!;
  return (
    <div className="g-ws">
      <div className="g-ws-top"><b>Investigating the advertisement</b><span>{RECON.split(" · ")[0].toUpperCase()}</span></div>
      <div className="g-annot" role="group" aria-label="Four observations">
        {NOTES.map((x, i) => <button key={x.k} aria-pressed={k === x.k} onClick={() => setK(x.k)}><i>0{i + 1}</i>{x.name}</button>)}
      </div>
      <div className="g-films wide" role="group" aria-label="Six scenes">
        {SCENES.map((s, i) => { const on = (n.scenes as readonly number[]).includes(i); return <div key={s.id} className={on ? "on" : "dim"}><Art kind={s.art} /><span>{fmt(s.start)} · {s.title}</span>{on && <b className="g-pin" aria-hidden="true">{NOTES.findIndex((x) => x.k === k) + 1}</b>}</div>; })}
      </div>
      <div className="g-find g-fade" key={k} style={{ margin: "0 16px 16px" }}><span className={`g-pill ${n.kind === "Observation" ? "f" : "i"}`}>{n.kind}</span><b style={{ marginTop: 6 }}>{n.name}</b><p>{n.text}</p></div>
      <p className="g-quiet" style={{ padding: "0 16px 14px", color: "#bdc1c6" }}>{RECON}. Timings are approximate.</p>
    </div>
  );
}
