"use client";
import { useState } from "react";
import Guided from "./Guided";
import Journey from "./Journey";

// One demo area, two guided paths. Both are curated demonstrations over prepared data, not live model output.
export default function Demo() {
  const [m, setM] = useState<"create" | "analyze">("create");
  return (
    <div>
      <div className="g-modes" role="group" aria-label="Choose a demonstration">
        <button aria-pressed={m === "create"} onClick={() => setM("create")}>Create from a product URL</button>
        <button aria-pressed={m === "analyze"} onClick={() => setM("analyze")}>Analyze an existing ad</button>
      </div>
      <div style={{ height: 14 }} />
      {m === "create" ? <Journey /> : <Guided />}
    </div>
  );
}
