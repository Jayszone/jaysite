"use client";
import { useRef, useState } from "react";
import Guided from "./Guided";

// Entry to the curated Resilia demonstration. Prepared data, labeled as such inside the demo.
export default function ResiliaCase() {
  const [open, setOpen] = useState(false), ref = useRef<HTMLDivElement>(null);
  return (
    <div>
      <div className="rc">
        <div><b>Explore the Resilia case</b><span>See how AdTube could improve the advertisement that inspired this project.</span></div>
        <button aria-expanded={open} onClick={() => { setOpen(!open); if (!open) requestAnimationFrame(() => ref.current?.scrollIntoView({ block: "nearest", behavior: "smooth" })); }}>{open ? "Close the case" : "Explore the case →"}</button>
      </div>
      {open && <div ref={ref} className="g-fade" style={{ marginTop: 18 }}><Guided /></div>}
    </div>
  );
}
