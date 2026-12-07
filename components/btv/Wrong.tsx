"use client";
import { useState } from "react";

// Four concerns, one large image that follows the selection. Images are AI-generated representative stand-ins, not frames from the advertisement.
// The judgments are the author's interpretation, flagged for human review, not policy findings.
const T = [
  { n: "01", t: "Racial exclusion", d: "A child is pushed outside the family image.", cap: "Discrimination is used as the emotional hook of the story." },
  { n: "02", t: "Cultural stereotype", d: "The biological family is framed through a narrow visual lens.", cap: "Potentially reductive cultural stereotypes." },
  { n: "03", t: "Medical implication", d: "The story appears to undermine doctors and overstate what the supplement can do.", cap: "Distrust of American healthcare, and misleading medical implications.", note: "As I recall, the story seemed to undermine confidence in American doctors while linking garlic to recovery after a serious cardiac event. That is my interpretation. I make no medical claim." },
  { n: "04", t: "Late product reveal", d: "The product enters the story far too late.", cap: "The product enters about three minutes into a four-minute ad.", note: "The advertiser’s name and offer were already on YouTube’s page, as the screenshot shows. The delay is in the story." },
] as const;
export default function Wrong() {
  const [i, setI] = useState(0);
  const t = T[i];
  return (
    <div>
      <div className="g-wrongsplit">
        <ul className="g-wlist" aria-label="Four concerns">
          {T.map((x, k) => <li key={x.n}><button aria-pressed={i === k} onClick={() => setI(k)}><i>{x.n}</i><span><b>{x.t}</b>{x.d}</span></button></li>)}
        </ul>
        <figure className="g-wstage">
          <div className="g-wimg">
            <img src="/btv-wrong-01-exclusion.webp" alt="Photograph: a smiling white family of four poses close together in front of a house, while a Black boy in a green jacket stands apart at the right edge, looking down." width={1200} height={597} loading="eager" decoding="async" className="on" />
            {i === 0 && <span className="g-ring g-fade" aria-hidden="true" />}
            <span className="g-rep">Representative image</span>
            <figcaption className="g-wcap" aria-live="polite">{t.cap}</figcaption>
          </div>
          {"note" in t && t.note && <p className="g-quiet g-fade" key={i} style={{ marginTop: 10 }}>{t.note}</p>}
        </figure>
      </div>
      <p className="g-quiet" style={{ marginTop: 14 }}>AI-generated representative images of what I recall. Not frames from the advertisement.</p>
    </div>
  );
}
