"use client";
import "./btv.css";
import { useEffect, useRef, useState } from "react";
const reduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
// Two illustrative viewers with identical watch time. The reveal shows why the same number can mean different things.
export default function SameAttention() {
  const [phase, setPhase] = useState<0 | 1 | 2>(0); // 0 idle, 1 filling, 2 revealed
  const root = useRef<HTMLDivElement>(null), done = useRef(false), timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const run = () => { if (timer.current) clearTimeout(timer.current); if (reduced()) { setPhase(2); return; } setPhase(0); timer.current = setTimeout(() => { setPhase(1); timer.current = setTimeout(() => setPhase(2), 3200); }, 80); };
  useEffect(() => { const io = new IntersectionObserver(([e]) => { if (e.isIntersecting && !done.current) { done.current = true; run(); } }, { threshold: 0.5 }); io.observe(root.current!); return () => { io.disconnect(); if (timer.current) clearTimeout(timer.current); }; }, []);
  const V = [
    { who: "Viewer A", why: ["Interested in cardiovascular wellness", "Understands the product", "Considers purchasing"], out: "Potential commercial value", cls: "a" },
    { who: "Viewer B", why: ["Finds the advertisement unusual or problematic", "Keeps watching out of curiosity", "Has no intention of purchasing"], out: "Little apparent commercial value", cls: "b" },
  ];
  return (
    <div ref={root} className="btv-same">
      {V.map((v) => (
        <div key={v.who} className={`btv-viewer ${v.cls}`}>
          <p className="btv-who">{v.who}</p>
          <div className="btv-meter" role="img" aria-label={`${v.who} watched 3 minutes of the advertisement`}><i style={{ width: phase === 0 ? "0%" : "75%", transitionDuration: phase === 1 ? "3s" : "0s" }} /></div>
          <p className="btv-watch">3:00 watched</p>
          <div className={`btv-reveal${phase === 2 ? " on" : ""}`} aria-hidden={phase !== 2}>
            <ul>{v.why.map((w) => <li key={w}>{w}</li>)}</ul>
            <p className="btv-out">{v.out}</p>
          </div>
        </div>
      ))}
      <button className="btv-replay" onClick={run}>Replay</button>
    </div>
  );
}
