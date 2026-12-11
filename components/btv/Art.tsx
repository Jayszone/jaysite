// Stand-in photographs, licensed from Wikimedia Commons (credits on the notes page). They show places and objects, never people,
// and they are not stills from any advertisement. A consistent grade (tint plus vignette) keeps them looking like one film.
const GRADE: Record<string, [string, number]> = { exclusion: ["#2a1608", 0.32], time: ["#1a1208", 0.34], emergency: ["#04302c", 0.38], reunion: ["#3a1a08", 0.22], product: ["#1c1208", 0.3], table: ["#2a1608", 0.5], offer: ["#1a1208", 0.45] };
// Newer scene art: AI-generated representative images (see docs/btv/ASSET_MANIFEST.md). No tint, so the images keep their own grade.
const NEW: Record<string, string> = { exclusion: "/btv-wrong-01-exclusion.webp", time: "/btv-scene-apart.webp", emergency: "/btv-wrong-03-medical.webp", product: "/btv-wrong-04-product.webp", table: "/btv-wrong-02-reunion.webp" };
const Photo = ({ kind }: { kind: string }) => {
  const [tint, o] = NEW[kind] ? ["#000", 0] : GRADE[kind] ?? ["#1a1208", 0.3];
  return (
    <g>
      <image href={NEW[kind] ?? `/btv-${kind}.jpg`} width="320" height="180" preserveAspectRatio="xMidYMid slice" />
      <rect width="320" height="180" fill={tint} opacity={o} />
      <rect width="320" height="180" fill="url(#vig)" />
      {kind === "offer" && <g><rect x="176" y="34" width="124" height="104" rx="8" fill="#14100c" fillOpacity=".86" stroke="#6a5a46" /><line x1="190" y1="58" x2="270" y2="58" stroke="#ffd9a0" strokeWidth="3" /><line x1="190" y1="76" x2="248" y2="76" stroke="#9a8a76" strokeWidth="3" /><line x1="190" y1="90" x2="260" y2="90" stroke="#9a8a76" strokeWidth="3" /><rect x="190" y="106" width="70" height="18" rx="9" fill="#b3140e" /></g>}
    </g>
  );
};
export default function Art({ kind, label }: { kind: string; label?: string }) {
  return <svg viewBox="0 0 320 180" className="btv-art" role={label ? "img" : undefined} aria-label={label} aria-hidden={label ? undefined : true} preserveAspectRatio="xMidYMid slice"><defs><radialGradient id="vig" cx=".5" cy=".5" r=".75"><stop offset=".55" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity=".55" /></radialGradient></defs><rect width="320" height="180" fill="#14110f" /><Photo kind={kind} /></svg>;
}
