import Link from "next/link";
import Art from "./Art";
const BASE = "/work/beyond-the-view";
const ECO = ["Gemini", "Image generation", "Veo", "Asset Studio", "Creative Intelligence Lab", "Google Ads"];

/** The gap: conceptual only. */
export function Gap() {
  return (
    <div className="btv-gap">
      <svg viewBox="0 0 520 280" role="img" aria-label="Conceptual chart: creative production capacity rises steeply with AI adoption while creative validation capacity rises slowly, opening a gap.">
        <path d="M50 230 C 180 226, 300 190, 360 120 S 460 40, 490 36 L490 190 L50 230Z" fill="#efe6dc" /><path d="M50 230 C 180 226, 300 190, 360 120 S 460 40, 490 36" fill="none" stroke="#B3140E" strokeWidth="3.5" />
        <path d="M50 230 C 200 224, 360 210, 490 190" fill="none" stroke="#7a756a" strokeWidth="3.5" />
        <line x1="40" y1="20" x2="40" y2="240" stroke="#bdb7aa" /><line x1="40" y1="240" x2="500" y2="240" stroke="#bdb7aa" />
        <text x="270" y="34" className="big">Creative production capacity</text><text x="368" y="130" className="big" style={{ fill: "#36332d" }}>The gap</text><text x="175" y="206" textAnchor="middle">Creative validation capacity</text>
        <text x="270" y="270" className="ax" textAnchor="middle">AI adoption →</text>
      </svg>
      <p className="btv-quiet">A conceptual hypothesis, not measured data.</p>
    </div>
  );
}
export function Ecosystem() {
  return (
    <div>
      <ol className="btv-eco" aria-label="Google's creative and advertising ecosystem, with the proposed lab between production and deployment">{ECO.map((e) => <li key={e} className={e.startsWith("Creative") ? "me" : ""}>{e}</li>)}</ol>
      <p className="btv-eco-note">The first four and Google Ads exist today per Google’s own documentation (see the notes). The lab is the proposal, placed between production and deployment. Nothing here claims what is or isn’t on Google’s roadmap.</p>
    </div>
  );
}
export function Versus() {
  return (
    <div className="btv-vs">
      <figure><Art kind="emergency" label="Illustrated frame from the original creative: a hospital corridor" /><figcaption><b>Original creative</b><span>4 minutes · Late product introduction</span></figcaption></figure>
      <figure className="alt"><Art kind="product" label="Illustrated frame from the proposed alternative: the product on a kitchen counter" /><figcaption><b>Proposed alternative</b><span>30 seconds · Product-led narrative</span></figcaption></figure>
      <p className="btv-quiet" style={{ gridColumn: "1 / -1" }}>The alternative is a hypothesis. It goes through policy review first, then a controlled experiment decides. <Link href={`${BASE}/lab#experiment`} style={{ color: "inherit" }}>Plan the experiment →</Link></p>
    </div>
  );
}
