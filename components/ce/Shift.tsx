"use client";
import "./story.css";
import { useEffect, useRef, useState } from "react";
import { LazyMotion, MotionConfig, domAnimation, m } from "motion/react";

// Section 3: the same five documents, before and after. Before: each review rebuilds the picture.
// After: one versioned record. Centers are percentages of the stage so lines can follow the cards.
type K = "adm" | "hist" | "labs" | "prog" | "pol";
const DOCS: { id: K; t: string; w: string }[] = [
  { id: "hist", t: "Medical history", w: "Before admission" }, { id: "adm", t: "Admission note", w: "Day 1" }, { id: "labs", t: "Laboratory results", w: "Day 1 to 2" },
  { id: "prog", t: "Progress note", w: "Day 2" }, { id: "pol", t: "Coverage policy", w: "Version in effect at admission" },
];
type Pos = Record<K, { x: number; y: number; r: number }>;
const WIDE = {
  before: { adm: { x: 15, y: 22, r: -3 }, prog: { x: 45, y: 14, r: 2 }, labs: { x: 28, y: 50, r: 3 }, hist: { x: 68, y: 40, r: -2 }, pol: { x: 87, y: 17, r: 3 } } as Pos,
  after: { hist: { x: 10, y: 15, r: 0 }, adm: { x: 29, y: 15, r: 0 }, labs: { x: 48, y: 15, r: 0 }, prog: { x: 67, y: 15, r: 0 }, pol: { x: 87, y: 15, r: 0 } } as Pos,
  reviewers: [{ x: 22, y: 90, l: "Review, day 1", docs: ["adm", "labs", "pol"] }, { x: 50, y: 90, l: "Review, day 2", docs: ["adm", "labs", "prog", "pol"] }, { x: 78, y: 90, l: "Review, day 3", docs: ["adm", "labs", "prog", "hist", "pol"] }] as { x: number; y: number; l: string; docs: K[] }[],
  axisY: 31, lanesTop: 46,
};
const NARROW = {
  before: { adm: { x: 30, y: 9, r: -3 }, prog: { x: 70, y: 21, r: 2 }, labs: { x: 30, y: 34, r: 3 }, hist: { x: 70, y: 47, r: -2 }, pol: { x: 36, y: 60, r: 3 } } as Pos,
  after: { hist: { x: 38, y: 6, r: 0 }, adm: { x: 38, y: 16, r: 0 }, labs: { x: 38, y: 26, r: 0 }, prog: { x: 38, y: 36, r: 0 }, pol: { x: 38, y: 46, r: 0 } } as Pos,
  reviewers: [{ x: 16, y: 92, l: "Day 1", docs: ["adm", "labs", "pol"] }, { x: 50, y: 92, l: "Day 2", docs: ["adm", "labs", "prog", "pol"] }, { x: 84, y: 92, l: "Day 3", docs: ["adm", "labs", "prog", "hist", "pol"] }] as { x: number; y: number; l: string; docs: K[] }[],
  axisY: 0, lanesTop: 56,
};
const LANES: [string, string, boolean?][] = [
  ["What happened, and when", "Admitted with pneumonia. Oxygen documented by the ED and by nursing."],
  ["What supports each finding", "Exact quotes from the original notes, each tied to a version."],
  ["What is missing", "Expected duration of care was not documented until day 2."],
  ["What changed or conflicts", "Two oxygen records disagree. The ED note was amended and the original is kept.", true],
  ["Which requirements need review", "The policy version in effect on the admission date."],
];
const reduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function Shift() {
  const [mode, setMode] = useState<"before" | "after">("before");
  const [narrow, setNarrow] = useState(false);
  const [rm, setRm] = useState(false);
  const root = useRef<HTMLDivElement>(null), auto = useRef(true), started = useRef(false), timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 900px)"); const f = () => setNarrow(mq.matches); f(); mq.addEventListener("change", f);
    setRm(reduced());
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting && !started.current && auto.current && !reduced()) { started.current = true; timer.current = setTimeout(() => { if (auto.current) setMode("after"); }, 2600); } }, { threshold: 0.5 });
    io.observe(root.current!);
    return () => { io.disconnect(); mq.removeEventListener("change", f); if (timer.current) clearTimeout(timer.current); };
  }, []);
  const set = (k: "before" | "after") => { auto.current = false; if (timer.current) clearTimeout(timer.current); setMode(k); };
  const replay = () => { auto.current = false; if (timer.current) clearTimeout(timer.current); setMode("before"); if (!reduced()) timer.current = setTimeout(() => setMode("after"), 1800); else setMode("after"); };
  const L = narrow ? NARROW : WIDE, after = mode === "after";
  const dur = rm ? 0 : 1.1;
  const tr = { duration: dur, ease: [0.4, 0.1, 0.2, 1] as [number, number, number, number] };
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <div ref={root}>
          <div className="cs-ctl">
            <div className="cs-tog" role="group" aria-label="Show"><button aria-pressed={!after} onClick={() => set("before")}>Today: rebuilt every review</button><button aria-pressed={after} onClick={() => set("after")}>Proposed: one evolving record</button></div>
            <button className="cs-replay" onClick={replay}>Replay</button>
          </div>
          <div className={`cs-stage${narrow ? " is-narrow" : ""}`} role="group" aria-label={after ? "The same documents arranged as one evolving patient timeline" : "The same documents scattered, with each review gathering them again"}>
            <svg className="cs-lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
              {L.reviewers.map((r) => r.docs.map((d) => {
                const p = L.before[d]; return <m.line key={r.l + d} x1={r.x} y1={r.y - 3} x2={p.x} y2={p.y} stroke="#f0a98a" strokeWidth={1} strokeDasharray="3 4" vectorEffect="non-scaling-stroke" initial={false} animate={{ opacity: after ? 0 : 0.45 }} transition={{ duration: rm ? 0 : 0.6 }} />;
              }))}
            </svg>
            <m.div className={`cs-axis${narrow ? " v" : ""}`} style={narrow ? undefined : { top: `${L.axisY}%` }} initial={false} animate={{ scaleX: after || narrow ? 1 : 0, scaleY: after || !narrow ? 1 : 0, opacity: after ? 1 : 0 }} transition={{ duration: rm ? 0 : 0.9, delay: after && !rm ? 0.5 : 0 }} />
            {DOCS.map((d) => { const p = L.after[d.id]; return <m.i key={d.id} className="cs-pin" style={narrow ? { left: "14%", top: `${p.y}%` } : { left: `${p.x}%`, top: `${L.axisY}%` }} initial={false} animate={{ opacity: after ? 1 : 0 }} transition={{ duration: rm ? 0 : 0.5, delay: after && !rm ? 0.9 : 0 }} />; })}
            {L.reviewers.map((r) => <m.span key={r.l} className="cs-rev" style={{ left: `${r.x}%`, top: `${r.y}%`, translate: "-50% -50%" }} initial={false} animate={{ opacity: after ? 0 : 1 }} transition={{ duration: rm ? 0 : 0.5 }}>{r.l}</m.span>)}
            {DOCS.map((d) => {
              const p = after ? L.after[d.id] : L.before[d.id];
              return <m.div key={d.id} className="cs-docc" style={{ translate: "-50% -50%" }} initial={false} animate={{ left: `${p.x}%`, top: `${p.y}%`, rotate: p.r }} transition={tr}><b>{d.t}</b><span>{d.w}</span><i aria-hidden="true" /></m.div>;
            })}
            <m.ul className="cs-lanes" style={{ top: `${L.lanesTop}%` }} initial={false} animate={{ opacity: after ? 1 : 0, y: after ? 0 : 14 }} transition={{ duration: rm ? 0 : 0.7, delay: after && !rm ? 0.9 : 0 }} aria-hidden={!after}>
              {LANES.map(([a, b, w]) => <li key={a} className={`cs-lane${w ? " is-warn" : ""}`}><b>{a}</b><span>{b}</span></li>)}
            </m.ul>
          </div>
          <p className="cs-cap" aria-live="polite">{after ? "One versioned record keeps what happened, when, what supports it, what is missing, what changed and which requirements apply. A new note updates it. It doesn’t start over." : "Each review starts over. The reviewer reopens the same documents and rebuilds the same picture, one more time for every new note."}</p>
        </div>
      </MotionConfig>
    </LazyMotion>
  );
}
