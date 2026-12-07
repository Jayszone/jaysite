// Original cinematic illustrations for the reconstruction and the storyboards. Faceless silhouettes in warm and cool light.
// Representative, not literal: no faces, no skin tones, no real people, no real brands. They are not stills from any advertisement.
const RIM = "#e8b27c";
const Person = ({ x, y, s = 1, fill = "#1e1613", rim = RIM, stand = false }: { x: number; y: number; s?: number; fill?: string; rim?: string; stand?: boolean }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle cx="0" cy="0" r="7" fill={fill} stroke={rim} strokeOpacity=".55" strokeWidth=".8" />
    <rect x="-11" y="8" width="22" height={stand ? 38 : 26} rx="9" fill={fill} stroke={rim} strokeOpacity=".45" strokeWidth=".8" />
    {stand && <><rect x="-9" y="44" width="7" height="26" rx="3" fill={fill} /><rect x="2" y="44" width="7" height="26" rx="3" fill={fill} /></>}
  </g>
);
const Defs = () => (
  <defs>
    <linearGradient id="warmwall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4a3226" /><stop offset="1" stopColor="#1b1410" /></linearGradient>
    <radialGradient id="lamp" cx=".5" cy=".5" r=".5"><stop offset="0" stopColor="#ffd9a0" stopOpacity=".75" /><stop offset="1" stopColor="#ffd9a0" stopOpacity="0" /></radialGradient>
    <linearGradient id="dusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2a2750" /><stop offset=".6" stopColor="#c0603a" /><stop offset="1" stopColor="#f0b070" /></linearGradient>
    <linearGradient id="teal" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#0f2e2c" /><stop offset="1" stopColor="#2c6a64" /></linearGradient>
    <linearGradient id="counter" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8a6340" /><stop offset="1" stopColor="#4a331f" /></linearGradient>
    <linearGradient id="amber" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#7a3d0c" /><stop offset=".5" stopColor="#e39a3a" /><stop offset="1" stopColor="#6a3208" /></linearGradient>
  </defs>
);
const frames: Record<string, React.ReactElement> = {
  exclusion: <g>
    <rect width="320" height="180" fill="url(#warmwall)" />
    <rect x="130" y="22" width="60" height="42" fill="#2a1d17" stroke="#8a6a4a" strokeWidth="3" /><rect x="136" y="28" width="48" height="30" fill="#5a4636" />
    <circle cx="262" cy="70" r="46" fill="url(#lamp)" /><rect x="260" y="70" width="3" height="50" fill="#3a2a20" /><ellipse cx="261" cy="68" rx="12" ry="7" fill="#f3c98a" />
    <rect x="0" y="140" width="320" height="40" fill="#120d0a" />
    <rect x="62" y="104" width="190" height="46" rx="12" fill="#5c2b22" /><rect x="54" y="88" width="206" height="38" rx="14" fill="#6f3428" />
    <Person x={104} y={92} s={1} /><Person x={156} y={90} s={1.05} /><Person x={208} y={96} s={.9} />
    <rect x="48" y="112" width="214" height="34" rx="10" fill="#5c2b22" />
    <g opacity=".95"><Person x={26} y={96} s={.8} fill="#1b222b" rim="#8db4d6" stand /></g>
    <path d="M44 150 L44 168" stroke="#8db4d6" strokeOpacity=".25" />
  </g>,
  time: <g>
    <rect width="320" height="180" fill="#14110f" />
    <rect x="86" y="18" width="148" height="116" fill="url(#dusk)" stroke="#6a5846" strokeWidth="4" />
    <path d="M100 118 Q160 -4 220 118" fill="none" stroke="#ffe3b8" strokeOpacity=".5" strokeDasharray="3 5" />
    <circle cx="112" cy="96" r="6" fill="#ffe3b8" opacity=".35" /><circle cx="160" cy="46" r="8" fill="#ffe3b8" opacity=".6" /><circle cx="208" cy="96" r="6" fill="#ffe3b8" opacity=".9" />
    <line x1="160" y1="18" x2="160" y2="134" stroke="#6a5846" strokeWidth="3" /><line x1="86" y1="76" x2="234" y2="76" stroke="#6a5846" strokeWidth="3" />
    <rect x="0" y="146" width="320" height="34" fill="#0c0a09" />
    <Person x={262} y={96} s={1} fill="#0e0b09" rim="#f0b070" stand />
    <rect x="36" y="118" width="34" height="28" rx="5" fill="#241a14" stroke="#4a382a" /><rect x="30" y="100" width="12" height="46" rx="4" fill="#241a14" stroke="#4a382a" />
  </g>,
  emergency: <g>
    <rect width="320" height="180" fill="#0a1a19" />
    <polygon points="0,0 130,70 130,104 0,180" fill="#14403d" /><polygon points="320,0 190,70 190,104 320,180" fill="#0f3532" />
    <polygon points="0,0 320,0 190,70 130,70" fill="#0b2624" /><polygon points="0,180 320,180 190,104 130,104" fill="#184e49" />
    <rect x="130" y="70" width="60" height="34" fill="#e8f6ee" opacity=".9" />
    <polygon points="30,8 90,8 108,30 52,30" fill="#d8f0e6" opacity=".85" /><polygon points="116,40 154,40 150,52 120,52" fill="#d8f0e6" opacity=".9" />
    <g><rect x="34" y="124" width="84" height="12" rx="4" fill="#0a1514" stroke="#7fb8ae" strokeOpacity=".6" /><rect x="40" y="114" width="40" height="10" rx="5" fill="#cfe8e1" opacity=".85" /><circle cx="48" cy="146" r="5" fill="#0a1514" stroke="#7fb8ae" strokeOpacity=".6" /><circle cx="104" cy="146" r="5" fill="#0a1514" stroke="#7fb8ae" strokeOpacity=".6" /></g>
    <rect x="156" y="62" width="14" height="6" fill="#e5322b" /><polyline points="196,150 214,150 220,128 228,164 236,140 242,150 300,150" fill="none" stroke="#e8f6ee" strokeOpacity=".55" strokeWidth="1.5" />
  </g>,
  reunion: <g>
    <rect width="320" height="180" fill="url(#dusk)" />
    <circle cx="160" cy="112" r="40" fill="#ffd9a0" opacity=".55" />
    <rect x="0" y="112" width="320" height="68" fill="#181210" />
    <polygon points="110,180 210,180 168,112 152,112" fill="#2a2018" />
    <rect x="246" y="84" width="40" height="30" fill="#120d0a" /><polygon points="240,84 266,66 292,84" fill="#120d0a" /><rect x="258" y="94" width="10" height="10" fill="#ffd36a" />
    <Person x={128} y={78} s={.85} fill="#0e0b09" rim="#ffd9a0" stand /><Person x={192} y={78} s={.85} fill="#0e0b09" rim="#ffd9a0" stand />
    <path d="M30 150 Q60 130 100 140" stroke="#3a2c20" strokeWidth="3" fill="none" /><path d="M230 150 Q260 132 300 142" stroke="#3a2c20" strokeWidth="3" fill="none" />
  </g>,
  product: <g>
    <rect width="320" height="180" fill="#2a1d12" />
    {[[40, 30, 26, .22], [96, 52, 18, .3], [250, 28, 30, .2], [288, 70, 20, .28], [200, 46, 14, .25], [20, 78, 16, .2]].map(([x, y, r, o], i) => <circle key={i} cx={x} cy={y} r={r} fill="#ffcf85" opacity={o} />)}
    <rect y="118" width="320" height="62" fill="url(#counter)" />
    <ellipse cx="82" cy="148" rx="26" ry="14" fill="#efe6d4" /><path d="M82 132 Q74 144 76 150 M82 132 Q90 144 88 150" stroke="#c9b898" fill="none" /><path d="M80 130 L84 120 L86 130Z" fill="#efe6d4" />
    <ellipse cx="248" cy="150" rx="22" ry="12" fill="#e8dcc4" /><path d="M248 136 Q241 146 243 152 M248 136 Q255 146 253 152" stroke="#c9b898" fill="none" /><path d="M246 134 L249 125 L252 134Z" fill="#e8dcc4" />
    <ellipse cx="190" cy="154" rx="8" ry="5" fill="#f2ead8" /><ellipse cx="124" cy="156" rx="7" ry="4" fill="#f2ead8" />
    <rect x="148" y="38" width="26" height="12" rx="3" fill="#6a4a2a" /><rect x="142" y="48" width="38" height="84" rx="12" fill="url(#amber)" /><rect x="142" y="48" width="8" height="84" rx="4" fill="#fff" opacity=".18" />
    <rect x="148" y="78" width="26" height="30" fill="#efe6d4" opacity=".9" /><line x1="152" y1="88" x2="170" y2="88" stroke="#9a8a70" /><line x1="152" y1="96" x2="166" y2="96" stroke="#b7a88c" />
  </g>,
  table: <g>
    <rect width="320" height="180" fill="#120d0a" />
    <polygon points="140,0 180,0 250,150 70,150" fill="#ffd9a0" opacity=".14" /><line x1="160" y1="0" x2="160" y2="26" stroke="#4a382a" /><path d="M138 40 Q160 14 182 40Z" fill="#d9b070" />
    {[[78, 88, .9], [118, 80, 1], [160, 76, 1.05], [202, 80, 1], [242, 88, .9]].map(([x, y, s], i) => <Person key={i} x={x} y={y} s={s} fill="#0e0b09" rim="#ffd9a0" />)}
    <ellipse cx="160" cy="138" rx="124" ry="24" fill="#5a3a22" /><ellipse cx="160" cy="132" rx="124" ry="22" fill="#7a5232" />
    {[84, 124, 196, 236].map((x, i) => <ellipse key={i} cx={x} cy={132} rx="12" ry="4" fill="#e8dcc4" opacity=".8" />)}
    <rect x="154" y="118" width="12" height="16" rx="3" fill="url(#amber)" />
  </g>,
  offer: <g>
    <rect width="320" height="180" fill="#171310" />
    <ellipse cx="96" cy="150" rx="70" ry="12" fill="#2a2018" /><rect x="76" y="62" width="40" height="86" rx="12" fill="url(#amber)" /><rect x="82" y="50" width="28" height="14" rx="3" fill="#6a4a2a" /><rect x="82" y="92" width="28" height="30" fill="#efe6d4" opacity=".92" /><line x1="86" y1="102" x2="106" y2="102" stroke="#9a8a70" />
    <rect x="170" y="40" width="130" height="100" rx="8" fill="#241c16" stroke="#4a382a" /><line x1="186" y1="62" x2="270" y2="62" stroke="#ffd9a0" strokeWidth="3" /><line x1="186" y1="80" x2="246" y2="80" stroke="#7a6a56" strokeWidth="3" /><line x1="186" y1="94" x2="258" y2="94" stroke="#7a6a56" strokeWidth="3" /><rect x="186" y="110" width="70" height="18" rx="9" fill="#b3140e" />
  </g>,
};
export default function Art({ kind, label }: { kind: string; label?: string }) {
  return <svg viewBox="0 0 320 180" className="btv-art" role={label ? "img" : undefined} aria-label={label} aria-hidden={label ? undefined : true} preserveAspectRatio="xMidYMid slice"><Defs />{frames[kind] ?? null}</svg>;
}
