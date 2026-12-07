"use client";
import { useState } from "react";

// Four concerns, one large image that follows the selection. Images are AI-generated representative stand-ins, not frames from the advertisement.
// The judgments are the author's interpretation, flagged for human review, not policy findings.
const T = [
  { n: "01", t: "Racial exclusion", cap: "A Black child is deliberately excluded from a white family’s photograph.", d: "A Black child is deliberately excluded from a white family’s photograph. The advertisement uses racial discrimination and childhood rejection as an emotional hook to sell a supplement." },
  { n: "02", t: "Cultural stereotypes", cap: "The biological family is shown in a dusty, rural setting that appears to be in Africa.", d: "The protagonist’s biological family is portrayed in a dusty, rural setting that appears to be in Africa. The contrast between the two families risks reinforcing reductive racial and cultural stereotypes." },
  { n: "03", t: "Misleading healthcare narrative", cap: "American doctors are portrayed as deliberately keeping patients sick.", d: "The advertisement portrays American doctors as deliberately keeping patients sick. It then implies that a garlic supplement contributes to recovery following a heart attack, raising concerns about unsupported medical claims." },
  { n: "04", t: "Delayed product reveal", cap: "Nearly three minutes of a four-minute ad pass before the product becomes central.", d: "Nearly three minutes of a four-minute advertisement are devoted to family conflict and reconciliation before the product becomes central to the story. The narrative captures attention without establishing clear commercial relevance." },
] as const;
export default function Wrong() {
  const [i, setI] = useState(0);
  const t = T[i];
  return (
    <div>
      <div className="g-wrongsplit">
        <ul className="g-wlist" aria-label="Four concerns">
          {T.map((x, k) => <li key={x.n}><button aria-pressed={i === k} onClick={() => setI(k)}><i>{x.n}</i><span><b>{x.t}</b>{i === k ? x.d : null}</span></button></li>)}
        </ul>
        <figure className="g-wstage">
          <div className="g-wimg">
            <img src="/btv-wrong-01-exclusion.webp" alt="Photograph: a smiling white family of four poses close together in front of a house, while a Black boy in a green jacket stands apart at the right edge, looking down." width={1200} height={597} loading="eager" decoding="async" className="on" />
            {i === 0 && <span className="g-ring g-fade" aria-hidden="true" />}
            <span className="g-rep">Representative image</span>
            <figcaption className="g-wcap" aria-live="polite">{t.cap}</figcaption>
          </div>
                  </figure>
      </div>
      <p className="g-quiet" style={{ marginTop: 14 }}>The descriptions are my recollection and interpretation. The image is AI-generated and representative, not a frame from the advertisement.</p>
    </div>
  );
}
