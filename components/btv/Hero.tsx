import Art from "./Art";
import { SCENES, fmt } from "@/lib/btv/data";
const NOTES = ["Emotional hook detected", "Product not yet introduced", "Potential claim risk", "Audience relevance uncertain", "Creative experiment recommended"];
// The reconstructed advertisement passes through an analysis line. Annotations appear in turn. Reduced motion shows them all, still.
export default function Hero() {
  const strip = [...SCENES, ...SCENES];
  return (
    <figure className="btv-hero-fig">
      <div className="btv-film" role="img" aria-label={`Six abstract frames from a reconstructed advertisement pass through an analysis line. Annotations: ${NOTES.join(", ")}.`}>
        <div className="btv-reel">{strip.map((s, i) => <div className="btv-frame" key={i}><Art kind={s.art} /><span>{fmt(s.start)}</span></div>)}</div>
        <div className="btv-scan" aria-hidden="true" />
        <ul className="btv-notes" aria-hidden="true">{NOTES.map((n, i) => <li key={n} style={{ ["--i" as string]: i }}>{n}</li>)}</ul>
      </div>
      <figcaption>Reconstruction from my firsthand observation, with stand-in photographs, not footage from the ad. The original isn’t available for analysis, and I haven’t verified how it was made.</figcaption>
    </figure>
  );
}
