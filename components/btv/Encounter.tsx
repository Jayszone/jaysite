"use client";
import { useEffect, useState } from "react";
import Art from "./Art";
import { DURATION, MARKERS, SCENES, fmt, sceneAt } from "@/lib/btv/data";
import { RECON } from "./Stages";

// A fictional YouTube-style watching interface. Not an official YouTube integration. Playback runs at 12x so the whole ad takes 20 seconds.
export default function Encounter() {
  const [t, setT] = useState(0), [playing, setPlaying] = useState(false), [skipped, setSkipped] = useState<number | null>(null);
  const scene = sceneAt(t), si = scene.n - 1;
  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => setT((x) => { const n = x + 1.2; if (n >= DURATION) { setPlaying(false); return DURATION - 0.01; } return n; }), 100);
    return () => clearInterval(id);
  }, [playing]);
  const seek = (x: number) => { setT(Math.max(0, Math.min(DURATION - 0.01, x))); setSkipped(null); };
  const revealed = t >= MARKERS.firstProduct;
  const pct = (x: number) => `${(x / DURATION) * 100}%`;
  return (
    <div className="g-enc">
      <div className="g-ws">
        <div className="g-ws-top"><b>A comedy video, interrupted</b><span>FICTIONAL INTERFACE · NOT AN OFFICIAL YOUTUBE INTEGRATION</span></div>
        {skipped === null ? (
          <div className="g-stage g-grain" role="group" aria-label={`Scene ${scene.n}, ${scene.title}. ${RECON}.`}>
            <Art kind={scene.art} />
            <span className="g-tag red">Ad · 1 of 1 · {fmt(DURATION - t)} left</span>
            <span className="g-tag r">{RECON.split(" · ")[0]}</span>
            <div className="g-cap"><b>{fmt(t)}</b>{scene.narration}</div>
            <button className="g-skip" onClick={() => { setSkipped(Math.floor(t)); setPlaying(false); }}>Skip ad ▸|</button>
            {revealed && <div className="g-reveal g-fade" key="rv"><b>~3:00 / 4:00</b>Now you know what is being advertised.</div>}
          </div>
        ) : (
          <div className="g-stage g-after"><div><b>Back to your comedy video.</b><p>You skipped at {fmt(skipped)}. {skipped < MARKERS.firstProduct ? `You left before the product appeared, so you never found out what was being sold.` : "You stayed long enough to see the product."}</p><button className="g-btn" onClick={() => { setSkipped(null); }}>Watch the ad again</button></div></div>
        )}
        <div className="g-scrub" style={{ paddingBottom: 0 }}><input type="range" min={0} max={DURATION} step={1} value={Math.floor(t)} onChange={(e) => { seek(+e.target.value); setPlaying(false); }} aria-label="Scrub the reconstructed advertisement" aria-valuetext={`${fmt(t)} of ${fmt(DURATION)}, scene ${scene.n}`} /></div>
        <div className="g-tl" style={{ ["--p" as string]: t / DURATION } as React.CSSProperties}>
          <div className="g-lyr"><span>{fmt(t)}</span><div className="g-trk">{SCENES.map((s) => <button key={s.id} className={s.id === scene.id ? "on" : ""} style={{ left: pct(s.start), width: pct(s.end - s.start) }} onClick={() => { seek(s.start); setPlaying(false); }} aria-label={`Scene ${s.n}: ${s.title}, ${fmt(s.start)}`}>{s.n}</button>)}</div></div>
          <span className="g-mark" style={{ left: "calc(1rem + 5.5rem + (100% - 2rem - 5.5rem) * 0.75)" }}><b>3:00</b> Product reveal</span><div className="g-head" />
        </div>
        <div className="g-films" role="group" aria-label="Six scenes of the reconstruction">{SCENES.map((s) => <button key={s.id} className={s.id === scene.id ? "on" : ""} onClick={() => { seek(s.start); setPlaying(false); }} aria-label={`Scene ${s.n}: ${s.title}`}><Art kind={s.art} /><span>{s.n} · {fmt(s.start)}</span></button>)}</div>
        <div className="g-act" style={{ padding: "0 16px 16px", background: "var(--k1)" }}>
          <button className="pri" onClick={() => { if (t >= DURATION - 1) seek(0); setSkipped(null); setPlaying(!playing); }}>{playing ? "❚❚ Pause" : "▶ Play (12× speed)"}</button>
          <button onClick={() => { seek(0); setPlaying(false); }}>↻ Restart</button>
        </div>
      </div>
      <p className="g-quiet" style={{ marginTop: 10 }}>{RECON}. The original ad is not available, so these six scenes are rebuilt from memory. Narration is paraphrased, not a transcript.</p>
    </div>
  );
}
