"use client";
import { useEffect, useRef, useState } from "react";
import Art from "./Art";
import { fmt } from "@/lib/btv/data";

// Hero product preview. A 7.5 second scripted sequence: playback, AI marker at the scene boundary, product reveal, finding, recommendation.
// Plays once when visible, can be paused or replayed, and shows its final state immediately under reduced motion.
const LEN = 7.5;
export default function Preview() {
  const [t, setT] = useState(0);
  const [on, setOn] = useState(false);
  const [done, setDone] = useState(false);
  const started = useRef(false);
  const box = useRef<HTMLDivElement>(null);
  const reduce = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  useEffect(() => {
    if (reduce()) { setT(LEN); setDone(true); started.current = true; return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting && !started.current) { started.current = true; setOn(true); } }, { threshold: 0.4 });
    if (box.current) io.observe(box.current);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!on) return;
    let raf = 0, last = performance.now();
    const tick = (n: number) => {
      const dt = (n - last) / 1000; last = n;
      setT((p) => { const x = Math.min(LEN, p + dt); if (x >= LEN) { setOn(false); setDone(true); } return x; });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [on]);

  const p = t / LEN;
  const ad = 240 * p; // position in the (reconstructed) 4:00 ad
  const kind = p < 0.34 ? "table" : p < 0.62 ? "emergency" : "product";
  const marker = p > 0.5, reveal = p > 0.72, finding = p > 0.8, rec = p > 0.92;
  return (
    <div className="g-ws g-pv" ref={box} role="group" aria-label="Animated preview of the Creative Intelligence Lab. Illustrative, not a real analysis.">
      <div className="g-ws-top"><b>Creative Intelligence Lab</b><span>ILLUSTRATIVE PREVIEW</span></div>
      <div className="g-ws-body">
        <div>
          <div className="g-stage g-grain"><Art kind={kind} /><span className="g-tag red">Ad · {fmt(ad)} / 4:00</span>{reveal && <span className="g-tag r g-fade" style={{ top: 38 }}>Product visible</span>}</div>
          <div className="g-tl" style={{ ["--p" as string]: p } as React.CSSProperties}>
            <div className="g-lyr"><span>Narrative</span><div className="g-trk"><i style={{ left: 0, width: "30%", background: "#2c2e31" }} /><i style={{ left: "30%", width: "30%", background: "#34363a" }} /><i style={{ left: "60%", width: "40%", background: "#2c2e31" }} /></div></div>
            <div className="g-lyr"><span>Product</span><div className="g-trk"><i className={`pv${reveal ? " on" : ""}`} style={{ left: "75%", width: "25%" }} /></div></div>
            <div className="g-lyr"><span>Research</span><div className="g-trk">{marker && <span className="g-dot g-fade" style={{ left: "75%" }} />}</div></div>
            <div className="g-head" />
          </div>
        </div>
        <div className="g-ai">
          <h4>Creative intelligence</h4>
          {finding ? <div className="g-find g-fade"><b>Your product first appears approximately three minutes into the advertisement.</b></div> : <p style={{ color: "var(--kt2)", fontSize: 14 }}>{marker ? "Scene boundary detected…" : "Watching the ad…"}</p>}
          {rec && <div className="g-find am g-fade"><b style={{ fontSize: "1.05rem" }}>Explore an earlier product introduction.</b></div>}
          <div className="g-act" style={{ marginTop: "auto" }}>
            <button onClick={() => { if (done) { setT(0); setDone(false); setOn(true); } else setOn((v) => !v); }} aria-label={done ? "Replay preview" : on ? "Pause preview" : "Play preview"}>{done ? "↻ Replay" : on ? "❚❚ Pause" : "▶ Play"}</button>
          </div>
        </div>
      </div>
    </div>
  );
}
