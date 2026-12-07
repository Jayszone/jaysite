// Original editorial illustrations for the "What went wrong" section. Stylized and faceless on purpose.
// They are representative visualizations of what the author recalls, not frames from the advertisement.
const Grade = () => <><defs><radialGradient id="ivg" cx=".5" cy=".5" r=".8"><stop offset=".6" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity=".38" /></radialGradient><filter id="ign"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" /><feColorMatrix values="0 0 0 0 .5  0 0 0 0 .5  0 0 0 0 .5  0 0 0 .5 0" /></filter></defs><rect width="400" height="250" fill="url(#ivg)" /><rect width="400" height="250" filter="url(#ign)" opacity=".16" /></>;
const Person = ({ x, base, h, skin, cloth, kid = false, hair = "#2a1d16" }: { x: number; base: number; h: number; skin: string; cloth: string; kid?: boolean; hair?: string }) => {
  const r = h * (kid ? 0.14 : 0.115), bodyH = h * 0.62, w = h * (kid ? 0.3 : 0.34);
  return <g><rect x={x - w / 2} y={base - h * 0.5} width={w * 0.42} height={h * 0.5} rx="3" fill="#2b2a2c" /><rect x={x + w * 0.08} y={base - h * 0.5} width={w * 0.42} height={h * 0.5} rx="3" fill="#2b2a2c" />
    <rect x={x - w / 2} y={base - h * 0.5 - bodyH * 0.72} width={w} height={bodyH * 0.8} rx={w * 0.28} fill={cloth} />
    <circle cx={x} cy={base - h + r} r={r} fill={skin} /><path d={`M${x - r} ${base - h + r} a${r} ${r} 0 0 1 ${2 * r} 0 q-${r} -${r * 0.7} -${2 * r} 0z`} fill={hair} /></g>;
};
export const Family = () => (
  <svg viewBox="0 0 400 250" role="img" aria-label="Illustration: a family of four gathers close together for a photograph in a living room, while a fifth child stands several steps apart, near the edge of the frame." preserveAspectRatio="xMidYMid slice">
    <rect width="400" height="250" fill="#d8c3a5" /><rect y="170" width="400" height="80" fill="#8a6a4a" /><rect x="40" y="40" width="70" height="52" rx="3" fill="#a88b68" stroke="#6b5238" strokeWidth="4" /><rect x="260" y="30" width="90" height="60" rx="3" fill="#c9d4cc" stroke="#6b5238" strokeWidth="4" /><rect x="300" y="110" width="70" height="60" fill="#7a5c3e" />
    <g><rect x="16" y="150" width="6" height="70" fill="#4a3a2c" /><path d="M6 150 L32 150 L19 118Z" fill="#2a2a2c" /></g>
    <Person x={118} base={218} h={150} skin="#f0d2b6" cloth="#5b7a6e" hair="#b0743a" /><Person x={162} base={218} h={160} skin="#e8c4a2" cloth="#3c4a63" /><Person x={140} base={220} h={96} skin="#f2d8be" cloth="#c4824a" kid hair="#d8b070" /><Person x={186} base={220} h={92} skin="#efd0b2" cloth="#6a8aa0" kid />
    <Person x={332} base={222} h={98} skin="#6b4330" cloth="#9a6a3a" kid />
    <line x1="208" y1="236" x2="304" y2="236" stroke="#2a2a2c" strokeOpacity=".25" strokeDasharray="3 5" />
    <Grade />
  </svg>
);
export const Reunion = () => (
  <svg viewBox="0 0 400 250" role="img" aria-label="Illustration: an adult man embraces an older couple outside a family home at golden hour, with a tree and flowering plants beside the doorway." preserveAspectRatio="xMidYMid slice">
    <defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f4c58a" /><stop offset="1" stopColor="#f6dfc0" /></linearGradient></defs>
    <rect width="400" height="250" fill="url(#sky)" /><circle cx="330" cy="62" r="34" fill="#fff1d0" opacity=".8" />
    <rect x="40" y="70" width="320" height="130" fill="#d7a77a" /><rect x="40" y="62" width="320" height="14" fill="#a87650" /><path d="M150 200 V120 a50 50 0 0 1 100 0 V200Z" fill="#4a2f22" /><path d="M162 200 V124 a38 38 0 0 1 76 0 V200Z" fill="#6a4630" />
    <rect x="62" y="104" width="52" height="46" rx="4" fill="#3d5a63" /><rect x="286" y="104" width="52" height="46" rx="4" fill="#3d5a63" />
    <rect y="196" width="400" height="54" fill="#b4895d" />
    <g><rect x="18" y="130" width="8" height="70" fill="#5a3f2a" /><circle cx="22" cy="120" r="30" fill="#5e7f4a" /><circle cx="6" cy="132" r="20" fill="#6f9055" /></g>
    <g><circle cx="362" cy="190" r="14" fill="#c9553d" /><circle cx="378" cy="196" r="11" fill="#e0a13a" /><rect x="340" y="196" width="50" height="12" fill="#7a5a3a" /></g>
    <Person x={170} base={226} h={150} skin="#5e3a28" cloth="#e8e1d4" hair="#1a1210" /><Person x={212} base={226} h={146} skin="#6b4330" cloth="#2f5d62" hair="#c9c2b8" /><Person x={250} base={226} h={134} skin="#5a3624" cloth="#b0593a" hair="#d2ccc2" />
    <path d="M178 150 q16 -16 34 0" fill="none" stroke="#e8e1d4" strokeWidth="9" strokeLinecap="round" />
    <Grade />
  </svg>
);
