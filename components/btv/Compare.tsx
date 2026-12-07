"use client";
import { useEffect, useRef, useState } from "react";
import Art from "./Art";
import { Room } from "./Rooms";
import { fmt, sceneAt } from "@/lib/btv/data";
import { reduced } from "./Stages";

// Two illustrative viewers watch the same reconstructed ad in sync. 180 seconds each. Then the motivations diverge.
const LEN = 180, RUN = 7;
const V = [
  { id: "a", who: "Viewer A", ctx: "Interested in the product category", quote: "I want to learn more about this product.", out: "Might consider a purchase.", tone: "bl" },
  { id: "b", who: "Viewer B", ctx: "Curious about the unusual ad", quote: "I wanted to see where this strange story was going.", out: "No purchase intent.", tone: "am" },
] as const;
export default function Compare() {
  const [t, setT] = useState(0), [on, setOn] = useState(false), started = useRef(false), box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (reduced()) { setT(LEN); started.current = true; return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting && !started.current) { started.current = true; setOn(true); } }, { threshold: 0.4 });
    if (box.current) io.observe(box.current);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!on) return;
    let raf = 0, last = performance.now();
    const tick = (n: number) => { const dt = (n - last) / 1000; last = n; setT((p) => { const x = Math.min(LEN, p + (dt * LEN) / RUN); if (x >= LEN) setOn(false); return x; }); raf = requestAnimationFrame(tick); };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [on]);
  const done = t >= LEN, sc = sceneAt(t);
  return (
    <div ref={box}>
      <div className="g-vs" style={{ gap: "clamp(12px,3vw,40px)" }}>
        {V.map((v) => (
          <figure key={v.id}>
            <Room who={v.id} />
            <div className="g-dev" role="img" aria-label={`${v.who} watching the same advertisement, at ${fmt(t)}`}>
              <div className="g-stage" style={{ borderRadius: 6 }}><Art kind={sc.art} /><span className="g-tag red">Same ad · {fmt(t)}</span></div>
              <div className="g-bar"><i style={{ width: `${(t / LEN) * 100}%` }} /></div>
            </div>
            <figcaption><b>{v.who}</b><span>{v.ctx}</span>
              <p className="g-secs" aria-live="off">{Math.floor(t)} seconds watched</p>
              {done && <blockquote className={`g-quote ${v.tone} g-fade`}>“{v.quote}”<small>Illustrative, not a real viewer quote.</small></blockquote>}
            </figcaption>
          </figure>
        ))}
      </div>
      {done && (
        <div className="g-branch g-fade" aria-label="Same engagement signal, different outcomes">
          <div className="g-sig">Identical signal: 180 seconds watched</div>
          <svg viewBox="0 0 400 60" aria-hidden="true"><path d="M200 0 V20 M200 20 H70 V58 M200 20 H330 V58" fill="none" stroke="#9aa0a6" strokeWidth="2" /></svg>
          <div className="g-outs"><span className="o bl">{V[0].out} A purchase path is plausible.</span><span className="o am">{V[1].out} Attention without commercial intent.</span></div>
        </div>
      )}
      <div className="g-act" style={{ marginTop: 14 }}>
        <button style={{ color: "var(--tx)", borderColor: "var(--bd)" }} onClick={() => { if (done) { setT(0); setOn(true); } else setOn(!on); }}>{done ? "↻ Replay" : on ? "❚❚ Pause" : "▶ Play"}</button>
      </div>
      <p className="g-note" style={{ marginTop: 14 }}>Google already measures conversions separately from engagement. The opportunity explored here is earlier creative diagnosis and validation.</p>
    </div>
  );
}
