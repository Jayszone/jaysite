// Original illustrated viewing contexts and participant avatars. Faceless and stylized on purpose.
export const Room = ({ who }: { who: "a" | "b" }) => (
  <svg viewBox="0 0 320 180" className="g-room" preserveAspectRatio="xMidYMid slice" role="img" aria-label={who === "a" ? "Illustration: a viewer relaxed on a sofa with a phone, in warm light" : "Illustration: a viewer leaning forward over a laptop, in cooler light"}>
    <rect width="320" height="180" fill={who === "a" ? "#3a2c22" : "#232a30"} /><rect y="132" width="320" height="48" fill={who === "a" ? "#22180f" : "#161b1f"} />
    <circle cx={who === "a" ? 260 : 60} cy="60" r="44" fill={who === "a" ? "#ffd9a0" : "#9fc4d8"} opacity=".22" />
    <rect x="60" y="96" width="200" height="44" rx="12" fill={who === "a" ? "#2f5a56" : "#4a4238"} />
    {who === "a" ? <g><circle cx="168" cy="70" r="14" fill="#18110d" stroke="#e8b27c" strokeOpacity=".6" /><rect x="146" y="86" width="46" height="46" rx="16" fill="#18110d" stroke="#e8b27c" strokeOpacity=".5" /><rect x="190" y="98" width="14" height="22" rx="3" fill="#cfd6d8" transform="rotate(-18 197 109)" /></g>
      : <g><circle cx="150" cy="78" r="14" fill="#12161a" stroke="#8db4d6" strokeOpacity=".6" /><path d="M136 94 Q150 90 176 112 L178 138 L136 138Z" fill="#12161a" stroke="#8db4d6" strokeOpacity=".5" /><rect x="164" y="112" width="62" height="6" rx="2" fill="#2a3138" /><path d="M168 112 L176 92 L224 92 L226 112Z" fill="#cfe0ea" opacity=".85" /></g>}
  </svg>
);
const AV: Record<string, [string, string]> = { shopper: ["#188038", "#e6f4ea"], curious: ["#4285F4", "#e8f0fe"], price: ["#E37400", "#fef3e0"], low: ["#5F6368", "#f1f3f4"] };
export const Avatar = ({ id, size = 56 }: { id: string; size?: number }) => {
  const [c, bg] = AV[id] ?? AV.low;
  return <svg width={size} height={size} viewBox="0 0 56 56" aria-hidden="true"><circle cx="28" cy="28" r="28" fill={bg} /><circle cx="28" cy="21" r="9" fill={c} /><path d="M10 50 C 11 37, 45 37, 46 50 A28 28 0 0 1 10 50Z" fill={c} /></svg>;
};
