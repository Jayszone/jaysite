"use client";
import { useState } from "react";

// Four concerns, one large image that follows the selection. Images are AI-generated representative stand-ins, not frames from the advertisement.
// The judgments are the author's interpretation, flagged for human review, not policy findings.
const T = [
  { n: "01", t: "Racial exclusion", d: "A child is pushed outside the family image.", src: "/btv-wrong-01-exclusion.webp", cap: "Discrimination is used as the emotional hook of the story.", alt: "Photograph: a smiling white family of four poses close together in front of a house, while a Black boy in a green jacket stands apart at the right edge, looking down." },
  { n: "02", t: "Cultural stereotype", d: "The biological family is framed through a narrow visual lens.", src: "/btv-wrong-02-reunion.webp", cap: "Potentially reductive cultural stereotypes.", alt: "Photograph: a smiling adult man with his arms around an older woman and an older man in front of a house." },
  { n: "03", t: "Medical implication", d: "The story appears to undermine doctors and overstate what the supplement can do.", src: "/btv-wrong-03-medical.webp", cap: "Distrust of American healthcare, and misleading medical implications.", alt: "Photograph: a doctor in a white coat stands alone by a tall window in a tiled hospital room, lit in blue.", note: "As I recall, the story seemed to undermine confidence in American doctors while linking garlic to recovery after a serious cardiac event. That is my interpretation. I make no medical claim." },
  { n: "04", t: "Late product reveal", d: "The product enters the story far too late.", src: "/btv-wrong-04-product.webp", cap: "The product enters about three minutes into a four-minute ad.", alt: "Photograph: a supplement bottle between a pepper mill and garlic bulbs on a dark table.", big: true, note: "The advertiser’s name and offer were already on YouTube’s page, as the screenshot shows. The delay is in the story." },
] as const;
export default function Wrong() {
  const [i, setI] = useState(0), [open, setOpen] = useState(false);
  const t = T[i];
  return (
    <div>
      <div className="g-wrongsplit">
        <ul className="g-wlist" aria-label="Four concerns">
          {T.map((x, k) => <li key={x.n}><button aria-pressed={i === k} onClick={() => { setI(k); setOpen(false); }}><i>{x.n}</i><span><b>{x.t}</b>{x.d}</span></button></li>)}
        </ul>
        <figure className="g-wstage">
          <div className="g-wimg">
            {T.map((x, k) => <img key={x.src} src={x.src} alt={k === i ? x.alt : ""} aria-hidden={k !== i} className={k === i ? "on" : ""} width={1200} height={600} loading={k === 0 ? "eager" : "lazy"} decoding="async" />)}
            <span className="g-rep">Representative image</span>
            {"big" in t && t.big && <span className="g-big" aria-hidden="true">~3:00</span>}
            <figcaption className="g-wcap" aria-live="polite">{t.cap}{"note" in t && t.note && <button className="g-link" aria-expanded={open} onClick={() => setOpen(!open)} style={{ color: "#fff", borderColor: "#fff", marginLeft: 12, fontSize: 14 }}>{open ? "Hide note" : "Read the note"}</button>}</figcaption>
          </div>
          {"note" in t && t.note && open && <p className="g-quiet g-fade" style={{ marginTop: 10 }}>{t.note}</p>}
        </figure>
      </div>
      <p className="g-quiet" style={{ marginTop: 14 }}>AI-generated representative images of what I recall. Not frames from the advertisement.</p>
    </div>
  );
}
