import "./story.css";

// An original architectural scale model of a hospital, in axonometric projection. Schematic, not a real floor plan.
// One orange path runs ED -> ward -> documentation -> utilization management -> physician advisor.
// Small paper tiles settle in each room and a thin teal spine on the left gathers them into one record.
const S = 22, OX = 228, OY = 262;
const P = (x: number, y: number, z: number): [number, number] => [OX + (x - y) * 0.866 * S, OY + (x + y) * 0.5 * S - z * S];
const pts = (a: [number, number][]) => a.map((p) => p.map((n) => n.toFixed(1)).join(",")).join(" ");
const INK = "#2b3430", LINE = "#202724";
type Tone = { t: string; l: string; r: string };
const T = { slab: { t: "#fbfaf6", l: "#e6e3d8", r: "#d6d3c6" }, floor: { t: "#efece1", l: "#e0ddd0", r: "#d3d0c2" }, wood: { t: "#e9dcc4", l: "#d4c4a6", r: "#c4b391" }, white: { t: "#ffffff", l: "#ebe9e0", r: "#dddbd0" }, teal: { t: "#d7ebe6", l: "#bcd9d2", r: "#a8ccc4" }, dark: { t: "#4a5651", l: "#38433e", r: "#2e3833" } } satisfies Record<string, Tone>;

function B({ x, y, z, w, d, h, c, sw = 0.8 }: { x: number; y: number; z: number; w: number; d: number; h: number; c: Tone; sw?: number }) {
  const x1 = x + w, y1 = y + d, z1 = z + h;
  return (
    <g stroke={LINE} strokeWidth={sw} strokeLinejoin="round">
      <polygon points={pts([P(x, y1, z1), P(x1, y1, z1), P(x1, y1, z), P(x, y1, z)])} fill={c.l} />
      <polygon points={pts([P(x1, y, z1), P(x1, y1, z1), P(x1, y1, z), P(x1, y, z)])} fill={c.r} />
      <polygon points={pts([P(x, y, z1), P(x1, y, z1), P(x1, y1, z1), P(x, y1, z1)])} fill={c.t} />
    </g>
  );
}
const wallY = (x0: number, x1: number, y: number, z0: number, z1: number) => pts([P(x0, y, z1), P(x1, y, z1), P(x1, y, z0), P(x0, y, z0)]);
const wallX = (x: number, y0: number, y1: number, z0: number, z1: number) => pts([P(x, y0, z1), P(x, y1, z1), P(x, y1, z0), P(x, y0, z0)]);

type Kind = "ed" | "ward" | "doc" | "um" | "pa";
type Room = { id: Kind; label: string; floor: number; x: number; y: number; w: number; d: number };
const FZ = [0, 5.2, 10.4], SLAB = 0.32, WALL = 1.5, FW = 10, FD = 8;
export const ROOMS: Room[] = [
  { id: "ed", label: "Emergency department", floor: 0, x: 5.3, y: 3.2, w: 4.2, d: 3.4 },
  { id: "ward", label: "Inpatient ward", floor: 1, x: 5.3, y: 3.2, w: 4.2, d: 3.4 },
  { id: "doc", label: "Clinical documentation", floor: 1, x: 0.6, y: 3.2, w: 4.0, d: 3.4 },
  { id: "um", label: "Utilization management", floor: 2, x: 5.3, y: 3.2, w: 4.2, d: 3.4 },
  { id: "pa", label: "Physician advisor", floor: 2, x: 0.6, y: 3.2, w: 4.0, d: 3.4 },
];
const center = (r: Room): [number, number, number] => [r.x + r.w / 2, r.y + r.d / 2, FZ[r.floor] + SLAB + 0.05];

function Furniture({ r, z }: { r: Room; z: number }) {
  const { x, y, w, d } = r;
  switch (r.id) {
    case "ed": return <g><B x={x + 1.2} y={y + 1.2} z={z + 0.45} w={2.1} d={0.95} h={0.18} c={T.white} /><B x={x + 1.2} y={y + 1.2} z={z} w={0.12} d={0.12} h={0.45} c={T.dark} sw={0.4} /><B x={x + 3.2} y={y + 1.2} z={z} w={0.12} d={0.12} h={0.45} c={T.dark} sw={0.4} /><B x={x + 0.35} y={y + 0.4} z={z} w={0.35} d={0.35} h={1.1} c={T.teal} /></g>;
    case "ward": return <g><B x={x + 1.4} y={y + 0.5} z={z} w={2.2} d={1.15} h={0.42} c={T.white} /><B x={x + 1.4} y={y + 0.5} z={z + 0.42} w={0.55} d={1.15} h={0.14} c={T.teal} /><B x={x + 0.4} y={y + 1.9} z={z} w={0.7} d={0.7} h={0.5} c={T.wood} /></g>;
    case "doc": return <g><B x={x + 0.6} y={y + 0.4} z={z} w={2.4} d={0.9} h={0.55} c={T.wood} /><B x={x + 1.1} y={y + 0.5} z={z + 0.55} w={0.7} d={0.08} h={0.55} c={T.dark} sw={0.5} /><B x={x + 1.4} y={y + 1.7} z={z} w={0.5} d={0.5} h={0.3} c={T.white} /></g>;
    case "um": return <g><B x={x + 0.5} y={y + 0.4} z={z} w={1.8} d={0.9} h={0.55} c={T.wood} /><B x={x + 2.3} y={y + 1.5} z={z} w={1.7} d={0.9} h={0.55} c={T.wood} /><B x={x + 0.9} y={y + 0.5} z={z + 0.55} w={0.7} d={0.08} h={0.5} c={T.dark} sw={0.5} /><B x={x + 2.8} y={y + 1.6} z={z + 0.55} w={0.6} d={0.08} h={0.5} c={T.dark} sw={0.5} /></g>;
    default: return <g><B x={x + 0.6} y={y + 0.4} z={z} w={2.6} d={1.0} h={0.55} c={T.wood} /><B x={x + 0.9} y={y + 0.5} z={z + 0.55} w={0.7} d={0.08} h={0.55} c={T.dark} sw={0.5} /><B x={x + 1.9} y={y + 0.5} z={z + 0.55} w={0.7} d={0.08} h={0.55} c={T.dark} sw={0.5} /><B x={x + 1.6} y={y + 1.8} z={z} w={0.55} d={0.55} h={0.32} c={T.white} /></g>;
  }
}
function Diorama({ r, on }: { r: Room; on: boolean }) {
  const z = FZ[r.floor] + SLAB;
  const x1 = r.x + r.w, y1 = r.y + r.d;
  return (
    <g>
      <B x={r.x} y={r.y} z={z} w={r.w} d={r.d} h={0.05} c={on ? { t: "#fbe3d3", l: "#f0cdb4", r: "#e7bd9d" } : T.floor} sw={0.6} />
      <polygon points={wallY(r.x, x1, r.y, z, z + WALL)} fill="#f5f2e9" stroke={LINE} strokeWidth={0.8} />
      <polygon points={wallX(r.x, r.y, y1, z, z + WALL)} fill="#e8e4d8" stroke={LINE} strokeWidth={0.8} />
      <Furniture r={r} z={z + 0.05} />
      {on && <polyline points={pts([P(r.x, y1, z + 0.06), P(x1, y1, z + 0.06), P(x1, r.y, z + 0.06)])} fill="none" stroke="#d95823" strokeWidth={1.6} />}
    </g>
  );
}

/** progress: how many rooms of the journey are shown (0-5). The last one shown is highlighted. */
export default function Model({ progress = 5, animate = true, label = true }: { progress?: number; animate?: boolean; label?: boolean }) {
  const shown = ROOMS.slice(0, progress);
  const path = shown.map((r) => center(r)).map(([x, y, z]) => P(x, y, z));
  const spineX = -1.8, spineY = 6.2;
  const spine = (z: number) => P(spineX, spineY, z);
  return (
    <svg viewBox="0 0 600 520" className={`cs-model${animate ? " is-anim" : ""}`} role="img" aria-labelledby="cs-model-t cs-model-d">
      <title id="cs-model-t">Architectural model of a hospital</title>
      <desc id="cs-model-d">A three-floor hospital drawn as a scale model. A patient's path runs from the emergency department up to the inpatient ward and clinical documentation, then to utilization management and the physician advisor on the top floor. Small document tiles settle in each room and a thin line on the left gathers them into one record.</desc>
      {/* ground shadow and plinth */}
      <polygon points={pts([P(-0.2, 8.4, -0.5), P(10.6, 8.4, -0.5), P(15.4, 4.2, -0.5), P(15.4, -1.2, -0.5), P(10.6, 0.6, -0.5)])} fill="#202724" opacity={0.07} />
      <B x={-0.8} y={-0.8} z={-0.5} w={FW + 1.6} d={FD + 1.6} h={0.5} c={{ t: "#f1eee4", l: "#dedbcd", r: "#cfccbe" }} />
      {FZ.map((z, f) => (
        <g key={f}>
          <B x={0} y={0} z={z} w={FW} d={FD} h={SLAB} c={T.slab} />
          {f === 0 && <g><B x={0.6} y={6.9} z={z + SLAB} w={0.5} d={0.5} h={0.5} c={{ t: "#dcebd8", l: "#bfd6ba", r: "#aac4a4" }} sw={0.5} /></g>}
          {f === 1 && <B x={0.9} y={0.9} z={z + SLAB} w={0.7} d={0.7} h={0.0} c={T.floor} sw={0} />}
          {ROOMS.filter((r) => r.floor === f).map((r) => <Diorama key={r.id} r={r} on={progress > 0 && ROOMS[progress - 1].id === r.id} />)}
        </g>
      ))}
      {/* the record: a thin spine with one tile per visited room */}
      {progress > 0 && <line x1={spine(0.4)[0]} y1={spine(0.4)[1]} x2={spine(FZ[2] + 2)[0]} y2={spine(FZ[2] + 2)[1]} stroke="#176c65" strokeWidth={1.2} />}
      {shown.map((r, i) => {
        const [cx, cy, cz] = center(r); const a = P(r.x, cy, cz + 0.9), s = spine(cz + 0.9);
        return (
          <g key={r.id} className="cs-tile" style={{ ["--d" as string]: `${0.9 + i * 0.55}s` }}>
            <polyline points={pts([a, [s[0] + 14, a[1] - 18], s])} fill="none" stroke="#176c65" strokeWidth={0.9} strokeDasharray="2 3" />
            <rect x={s[0] - 9} y={s[1] - 6} width={18} height={12} rx={1.5} fill="#fff" stroke="#176c65" strokeWidth={1} />
            <line x1={s[0] - 5} y1={s[1] - 1.5} x2={s[0] + 5} y2={s[1] - 1.5} stroke="#176c65" strokeWidth={0.8} /><line x1={s[0] - 5} y1={s[1] + 2} x2={s[0] + 2} y2={s[1] + 2} stroke="#176c65" strokeWidth={0.8} />
            {i === progress - 1 || i < 0 ? null : null}
            <polygon points={pts([P(cx - 0.9, cy + 0.9, cz), P(cx - 0.2, cy + 0.9, cz), P(cx - 0.2, cy + 1.5, cz), P(cx - 0.9, cy + 1.5, cz)])} fill="#fff" stroke="#176c65" strokeWidth={0.8} />
          </g>
        );
      })}
      {/* the patient's path */}
      {path.length > 1 && <polyline points={pts(path)} fill="none" stroke="#fbfaf6" strokeWidth={5.5} strokeLinecap="round" strokeLinejoin="round" />}
      {path.length > 1 && <polyline points={pts(path)} fill="none" stroke="#d95823" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" className="cs-path" pathLength={1} />}
      {path.map((p, i) => <circle key={i} cx={p[0]} cy={p[1]} r={i === path.length - 1 ? 5.5 : 3.2} fill="#d95823" stroke="#fbfaf6" strokeWidth={1.6} className="cs-dot" style={{ ["--d" as string]: `${0.2 + i * 0.5}s` }} />)}
      {label && ROOMS.map((r) => { const [cx, , cz] = center(r); const p = P(cx, 7.1, cz - 0.1); const w = r.label.length * 5.4 + 14; return (
        <g key={r.id}><rect x={p[0] - w / 2} y={p[1] - 8} width={w} height={16} rx={3} fill="#fbfaf6" fillOpacity={0.94} stroke="#cfd1c7" strokeWidth={0.8} /><text x={p[0]} y={p[1] + 3.5} textAnchor="middle" className="cs-lbl">{r.label}</text></g>
      ); })}
    </svg>
  );
}
