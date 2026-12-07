"use client";
import { useEffect, useRef, useState } from "react";
import { reduced } from "./Stages";

// Conceptual only. The curves illustrate a hypothesis, not measured data.
export default function Gap() {
  const [go, setGo] = useState(false), box = useRef<HTMLDivElement>(null);
  useEffect(() => { if (reduced()) { setGo(true); return; } const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setGo(true); io.disconnect(); } }, { threshold: 0.4 }); if (box.current) io.observe(box.current); return () => io.disconnect(); }, []);
  return (
    <figure ref={box} className={`g-gap${go ? " go" : ""}`}>
      <svg viewBox="0 0 640 300" role="img" aria-label="Conceptual graph: creative production capacity rises steeply over time while creative validation capacity rises slowly, opening a gap.">
        <line x1="50" y1="260" x2="620" y2="260" stroke="currentColor" strokeOpacity=".4" /><line x1="50" y1="260" x2="50" y2="20" stroke="currentColor" strokeOpacity=".4" />
        <path className="gap-fill" d="M50 250 C 220 240, 380 170, 600 40 L600 190 C 400 215, 220 235, 50 250Z" />
        <path className="gap-l a" pathLength="1" d="M50 250 C 220 240, 380 170, 600 40" /><path className="gap-l b" pathLength="1" d="M50 250 C 220 235, 400 215, 600 190" />
        <text x="610" y="28" textAnchor="end" className="gt a">Creative production</text><text x="610" y="226" textAnchor="end" className="gt b">Creative validation</text>
        <g className="gap-gap"><line x1="600" y1="46" x2="600" y2="184" stroke="#E37400" strokeWidth="2" strokeDasharray="4 4" /><text x="590" y="125" textAnchor="end" className="gt am">The gap</text></g>
        <text x="335" y="285" textAnchor="middle" className="gt">Time</text>
      </svg>
      <figcaption className="g-quiet">Conceptual illustration of a hypothesis. Not measured data.</figcaption>
    </figure>
  );
}
