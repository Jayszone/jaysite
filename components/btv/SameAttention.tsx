"use client";
import "./btv.css";
import { useEffect, useRef, useState } from "react";
const Room = ({ who }: { who: "a" | "b" }) => (
  <svg viewBox="0 0 320 180" className="btv-vimg" role="img" aria-label={who === "a" ? "Illustration: a viewer relaxed on a sofa, phone in hand, in warm light" : "Illustration: a viewer leaning forward over a laptop, brow furrowed, in cooler light"}>
    <rect width="320" height="180" fill={who === "a" ? "#3a2c22" : "#232a30"} /><rect y="132" width="320" height="48" fill={who === "a" ? "#22180f" : "#161b1f"} />
    <circle cx={who === "a" ? 260 : 60} cy="60" r="44" fill={who === "a" ? "#ffd9a0" : "#9fc4d8"} opacity=".22" />
    <rect x="60" y="96" width="200" height="44" rx="12" fill={who === "a" ? "#2f5a56" : "#4a4238"} />
    {who === "a" ? <g><circle cx="168" cy="70" r="14" fill="#18110d" stroke="#e8b27c" strokeOpacity=".6" /><rect x="146" y="86" width="46" height="46" rx="16" fill="#18110d" stroke="#e8b27c" strokeOpacity=".5" /><rect x="190" y="98" width="14" height="22" rx="3" fill="#cfd6d8" transform="rotate(-18 197 109)" /></g>
      : <g><circle cx="150" cy="78" r="14" fill="#12161a" stroke="#8db4d6" strokeOpacity=".6" /><path d="M136 94 Q150 90 176 112 L178 138 L136 138Z" fill="#12161a" stroke="#8db4d6" strokeOpacity=".5" /><rect x="164" y="112" width="62" height="6" rx="2" fill="#2a3138" /><path d="M168 112 L176 92 L224 92 L226 112Z" fill="#cfe0ea" opacity=".85" /><path d="M140 70 l10 -3 M156 70 l10 -3" stroke="#8db4d6" strokeWidth="1.5" /></g>}
  </svg>
);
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
    <div ref={root} className="btv-same btv-viewers">
      {V.map((v) => (
        <div key={v.who} className={`btv-viewer ${v.cls}`}>
          <Room who={v.cls as "a" | "b"} />
          <p className="btv-who" style={{ marginTop: 12 }}>{v.who}</p>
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
