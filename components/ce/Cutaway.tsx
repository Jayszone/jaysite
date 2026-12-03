"use client";
import "./ce.css";
import Link from "next/link";
import { useState } from "react";

// An original schematic cutaway of a hospital in axonometric projection. Not a real floor plan.
// One synthetic case moves ED bay -> inpatient ward -> review station -> physician advisor, and the
// evidence tiles that reach the review station grow with each day.
const S = 24, OX = 300, OY = 250;
const P = (x: number, y: number, z: number): [number, number] => [OX + (x - y) * 0.866 * S, OY + (x + y) * 0.5 * S - z * S];
const pts = (a: [number, number][]) => a.map((p) => p.join(",")).join(" ");
function Box({ x0, y0, z0, x1, y1, z1, top, left, right, stroke = "#202724", cls = "" }: { x0: number; y0: number; z0: number; x1: number; y1: number; z1: number; top: string; left: string; right: string; stroke?: string; cls?: string }) {
  return (
    <g className={cls} stroke={stroke} strokeWidth={1} strokeLinejoin="round">
      <polygon points={pts([P(x0, y1, z1), P(x1, y1, z1), P(x1, y1, z0), P(x0, y1, z0)])} fill={left} />
      <polygon points={pts([P(x1, y0, z1), P(x1, y1, z1), P(x1, y1, z0), P(x1, y0, z0)])} fill={right} />
      <polygon points={pts([P(x0, y0, z1), P(x1, y0, z1), P(x1, y1, z1), P(x0, y1, z1)])} fill={top} />
    </g>
  );
}
type Room = { id: string; label: string; floor: number; x: number; y: number; w: number; d: number };
const FZ = [0, 4.4, 8.8];
const FLOORS = ["Emergency department", "Inpatient ward", "Review and advisory"];
const ROOMS: Room[] = [
  { id: "ed", label: "ED bay", floor: 0, x: 5.2, y: 3, w: 3.2, d: 2.6 },
  { id: "ward", label: "Ward room", floor: 1, x: 5.2, y: 3, w: 3.2, d: 2.6 },
  { id: "ur", label: "Review station", floor: 2, x: 5.2, y: 3, w: 3.2, d: 2.6 },
  { id: "pa", label: "Physician advisor", floor: 2, x: 1, y: 3, w: 3.2, d: 2.6 },
];
const roomTop = (r: Room): [number, number] => P(r.x + r.w / 2, r.y + r.d / 2, FZ[r.floor] + 0.35 + 0.9);
export const STAGES = [
  { id: "admission", name: "Admission", day: "Day 1", room: "ed", snap: "S1", tiles: 2, users: "ED physician, attending clinician", input: "ED note and admission order", output: "Chart entries received. Nothing assessed yet.", open: "Expected duration of care is not documented.", owner: "Attending clinician" },
  { id: "initial", name: "Initial review", day: "Day 1", room: "ur", snap: "S1", tiles: 2, users: "Utilization review nurse", input: "The two documents received so far, and one policy version", output: "Three criteria cited, one marked insufficient evidence.", open: "Is expected duration documented anywhere yet?", owner: "Utilization review nurse" },
  { id: "evidence", name: "New evidence", day: "Day 2", room: "ward", snap: "S2", tiles: 6, users: "Attending, nursing, utilization review nurse", input: "Progress note, nursing records, an amended ED note", output: "Duration now cited. Oxygen documentation conflicts. Amendment kept beside the original.", open: "Which oxygen record is right, and was the amendment correct?", owner: "Utilization review nurse" },
  { id: "resolution", name: "Escalation or resolution", day: "Day 3", room: "pa", snap: "S3", tiles: 7, users: "Physician advisor, attending clinician", input: "Attending clarification", output: "Conflict still flagged, with the clarification cited beside it.", open: "Does the clarification reconcile the records? A person decides and records why.", owner: "Physician advisor" },
] as const;

export default function Cutaway({ interactive = true, initial = 0 }: { interactive?: boolean; initial?: number }) {
  const [i, setI] = useState(initial);
  const st = STAGES[i];
  const room = ROOMS.find((r) => r.id === st.room)!;
  const marker = roomTop(room);
  const trail = STAGES.slice(0, i + 1).map((s) => roomTop(ROOMS.find((r) => r.id === s.room)!));
  const ur = roomTop(ROOMS[2]);
  const tiles = Array.from({ length: st.tiles });
  return (
    <figure className={`ce-cut${interactive ? "" : " is-static"}`}>
      <svg viewBox="0 0 640 470" role="img" aria-labelledby="ce-cut-t ce-cut-d" className="ce-cut-svg">
        <title id="ce-cut-t">Schematic hospital cutaway</title>
        <desc id="ce-cut-d">A three-floor hospital drawn in axonometric view. A synthetic case moves from the emergency bay on the ground floor to the inpatient ward, then to the review station and physician advisor on the top floor. Evidence tiles gather at the review station. A separate payer node sits outside the hospital boundary.</desc>
        {FZ.map((z, f) => (
          <g key={f}>
            <Box x0={0} y0={0} z0={z} x1={9.2} y1={6.6} z1={z + 0.35} top="#fbfaf6" left="#e7e5dc" right="#d9d7cd" />
            {ROOMS.filter((r) => r.floor === f).map((r) => {
              const on = r.id === st.room, zz = z + 0.35;
              return <Box key={r.id} x0={r.x} y0={r.y} z0={zz} x1={r.x + r.w} y1={r.y + r.d} z1={zz + 0.9} top={on ? "#fdebe0" : "#ffffff"} left={on ? "#f6c9ad" : "#ecebe3"} right={on ? "#efb28f" : "#dedcd2"} stroke={on ? "#d95823" : "#202724"} />;
            })}
            <text x={P(0, 6.6, z + 0.2)[0] - 10} y={P(0, 6.6, z + 0.2)[1] + 4} textAnchor="end" className={`ce-cut-l${ROOMS.find((r) => r.id === st.room)!.floor === f ? " on" : ""}`}>{FLOORS[f]}</text>
          </g>
        ))}
        {ROOMS.map((r) => { const [x, y] = roomTop(r); return <text key={r.id} x={x} y={y + 18} textAnchor="middle" className={`ce-cut-l${r.id === st.room ? " on" : ""}`}>{r.label}</text>; })}
        {/* payer node outside the boundary */}
        <Box x0={11.4} y0={1.2} z0={8.8} x1={12.6} y1={2.4} z1={9.7} top="#ffffff" left="#ecebe3" right="#dedcd2" />
        <text x={P(12, 1.8, 8.8)[0]} y={P(12, 1.8, 8.8)[1] + 30} textAnchor="middle" className="ce-cut-l">Payer (abstract)</text>
        <line x1={P(9.2, 2.6, 9.4)[0]} y1={P(9.2, 2.6, 9.4)[1]} x2={P(11.4, 1.8, 9.2)[0]} y2={P(11.4, 1.8, 9.2)[1]} stroke="#9aa39d" strokeDasharray="3 4" />
        <text x={P(10.3, 2.2, 9.4)[0]} y={P(10.3, 2.2, 9.4)[1] - 14} textAnchor="middle" className="ce-cut-s">no write-back</text>
        {/* evidence tiles above the review station */}
        {tiles.map((_, k) => <g key={k} className="ce-tile" style={{ ["--k" as string]: k }}><polygon points={pts([[ur[0] - 44 + (k % 4) * 17, ur[1] - 70 - Math.floor(k / 4) * 12], [ur[0] - 32 + (k % 4) * 17, ur[1] - 70 - Math.floor(k / 4) * 12], [ur[0] - 32 + (k % 4) * 17, ur[1] - 61 - Math.floor(k / 4) * 12], [ur[0] - 44 + (k % 4) * 17, ur[1] - 61 - Math.floor(k / 4) * 12]])} fill="#fff" stroke="#176c65" strokeWidth={1} /></g>)}
        <polyline points={pts(trail)} fill="none" stroke="#d95823" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" className="ce-path" />
        <circle cx={marker[0]} cy={marker[1]} r={7} fill="#d95823" stroke="#fff" strokeWidth={2} className="ce-mark" />
      </svg>
      {interactive ? (
        <div className="ce-cut-ui">
          <div className="ce-stages" role="group" aria-label="Patient journey moment">
            {STAGES.map((s, k) => <button key={s.id} aria-pressed={k === i} onClick={() => setI(k)}><span>{s.day}</span>{s.name}</button>)}
          </div>
          <label className="ce-scrub">Scrub the case<input type="range" min={0} max={STAGES.length - 1} step={1} value={i} onChange={(e) => setI(+e.target.value)} aria-valuetext={`${st.day}, ${st.name}`} /></label>
          <div className="ce-cut-info" aria-live="polite">
            <p className="ce-lab">{st.day} · {st.name}</p>
            <dl>
              <div><dt>Users</dt><dd>{st.users}</dd></div><div><dt>Input</dt><dd>{st.input}</dd></div>
              <div><dt>Output</dt><dd>{st.output}</dd></div><div><dt>Unresolved</dt><dd>{st.open}</dd></div><div><dt>Human owner</dt><dd>{st.owner}</dd></div>
            </dl>
            <Link className="ce-link" href={`/work/clinical-evidence-intelligence/workspace?case=SYN-001&snap=${st.snap}`}>Open this state in the workspace →</Link>
          </div>
        </div>
      ) : null}
    </figure>
  );
}
