// Original abstract frames for the reconstruction and the storyboards. Geometry only: no faces, no skin tones, no stereotypes.
const BG = "#1d1c1a", WARM = "#d9c7a8", MUTE = "#7d776c", SOFT = "#3a3835", RED = "#e5322b";
const frames: Record<string, React.ReactElement> = {
  exclusion: <g><rect x="38" y="16" width="84" height="58" rx="4" fill="none" stroke={MUTE} strokeWidth="1.5" /><circle cx="64" cy="48" r="9" fill={WARM} /><circle cx="86" cy="44" r="11" fill="#c4ae8a" /><circle cx="106" cy="50" r="8" fill={WARM} /><circle cx="24" cy="62" r="7" fill={SOFT} stroke={MUTE} strokeWidth="1.5" /></g>,
  time: <g><line x1="14" y1="74" x2="146" y2="74" stroke={MUTE} strokeWidth="1.5" />{[18, 30, 44, 60].map((h, i) => <rect key={i} x={30 + i * 28} y={74 - h} width="12" height={h} fill={i === 3 ? WARM : SOFT} stroke={MUTE} />)}<path d="M20 28 a10 10 0 1 0 20 0 a10 10 0 1 0 -20 0 M30 28 v-6 M30 28 l5 3" fill="none" stroke={WARM} strokeWidth="1.5" /></g>,
  emergency: <g><polyline points="10,48 44,48 54,48 62,20 72,76 82,34 90,48 150,48" fill="none" stroke={WARM} strokeWidth="2" strokeLinejoin="round" /><circle cx="122" cy="48" r="5" fill={RED} /></g>,
  reunion: <g><path d="M14 70 C 50 70, 56 48, 80 48" fill="none" stroke={WARM} strokeWidth="2.5" /><path d="M146 70 C 110 70, 104 48, 80 48" fill="none" stroke="#b7a07a" strokeWidth="2.5" /><circle cx="80" cy="48" r="6" fill={WARM} /><circle cx="80" cy="48" r="14" fill="none" stroke={MUTE} strokeDasharray="2 4" /></g>,
  product: <g><rect x="64" y="28" width="32" height="46" rx="6" fill="#e9dfcb" /><rect x="68" y="20" width="24" height="10" rx="3" fill={WARM} /><rect x="64" y="44" width="32" height="14" fill={RED} opacity="0.9" /><line x1="72" y1="51" x2="88" y2="51" stroke="#fff" strokeWidth="1.5" /></g>,
  table: <g><ellipse cx="80" cy="56" rx="46" ry="12" fill={SOFT} stroke={MUTE} /><circle cx="48" cy="38" r="7" fill={WARM} /><circle cx="68" cy="32" r="7" fill="#c4ae8a" /><circle cx="92" cy="32" r="7" fill={WARM} /><circle cx="112" cy="38" r="7" fill="#c4ae8a" /><rect x="74" y="46" width="12" height="8" rx="2" fill="#e9dfcb" /></g>,
  offer: <g><rect x="40" y="18" width="80" height="54" rx="5" fill={SOFT} stroke={MUTE} /><line x1="50" y1="32" x2="100" y2="32" stroke={WARM} strokeWidth="2" /><line x1="50" y1="42" x2="84" y2="42" stroke={MUTE} strokeWidth="2" /><rect x="50" y="52" width="36" height="12" rx="6" fill={RED} /></g>,
};
export default function Art({ kind, label }: { kind: string; label?: string }) {
  return <svg viewBox="0 0 160 90" className="btv-art" role={label ? "img" : undefined} aria-label={label} aria-hidden={label ? undefined : true} preserveAspectRatio="xMidYMid slice"><rect width="160" height="90" fill={BG} />{frames[kind] ?? null}</svg>;
}
