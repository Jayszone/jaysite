"use client";
import { useState } from "react";
import Link from "next/link";
import { Experiment, Improve, Research, STAGES, Understand, type StageKey } from "./Stages";
import { DURATION } from "@/lib/btv/data";

// Four guided product experiences sharing one ad context (the playhead carries across stages).
export default function Guided({ initial = "understand" }: { initial?: StageKey }) {
  const [stage, setStage] = useState<StageKey>(initial);
  const [t, setT] = useState(30);
  const seek = (x: number) => setT(Math.max(0, Math.min(DURATION - 1, x)));
  return (
    <div>
      <div className="g-stagebar" role="group" aria-label="Product stages">
        {STAGES.map(([k, l], i) => <button key={k} aria-pressed={stage === k} onClick={() => setStage(k)}><i>0{i + 1}</i>{l}</button>)}
        <Link href="/work/beyond-the-view/studio" className="g-link" style={{ marginLeft: "auto", alignSelf: "center", color: "inherit" }}>Open AdTube Studio →</Link>
      </div>
      <div style={{ marginTop: 16 }} key={stage} className="g-fade">
        {stage === "understand" && <Understand t={t} seek={seek} go={setStage} />}
        {stage === "research" && <Research t={t} seek={seek} />}
        {stage === "improve" && <Improve />}
        {stage === "experiment" && <Experiment />}
      </div>
    </div>
  );
}
