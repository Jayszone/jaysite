"use client";
import { useState } from "react";

// Four representative images. They are AI-generated stand-ins for what the author recalls, not frames from the advertisement.
const T = [
  { src: "/btv-wrong-01-exclusion.webp", alt: "Illustration: a Black child in a yellow shirt and hair bow walks hand in hand with an adult, while white adults and children walk past in the background.", cap: "Racial exclusion used as an emotional hook." },
  { src: "/btv-wrong-02-reunion.webp", alt: "Photograph: a smiling adult man with his arms around an older woman and an older man in front of a house.", cap: "Potentially reductive cultural stereotypes." },
  { src: "/btv-wrong-03-medical.webp", alt: "Photograph: a doctor in a white coat stands alone by a tall window in a tiled hospital room, lit in blue.", cap: "Distrust of American healthcare, and misleading medical implications." },
  { src: "/btv-wrong-04-product.webp", alt: "Photograph: a supplement bottle between a pepper mill and garlic bulbs on a dark table.", cap: "The product enters about three minutes into a four-minute ad.", big: true },
];
export default function Wrong() {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <ul className="g-quad">
        {T.map((t, i) => (
          <li key={t.src}>
            <div className="tile"><img src={t.src} alt={t.alt} width={1000} height={624} loading="lazy" decoding="async" />{"big" in t && <span className="g-big" aria-hidden="true">~3:00</span>}<span className="g-rep">Representative image</span></div>
            <p><b>{t.cap}</b>{i === 2 && <button className="g-link" aria-expanded={open} onClick={() => setOpen(!open)} style={{ marginLeft: 8, fontSize: 14 }}>{open ? "Hide note" : "Read the note"}</button>}</p>
            {i === 2 && open && <p className="g-quiet g-fade">As I recall, the story seemed to undermine confidence in American doctors while linking garlic to recovery after a serious cardiac event. That is my interpretation. I make no medical claim.</p>}
            {i === 3 && <p className="g-quiet">The advertiser’s name and offer were already on YouTube’s page, as the screenshot shows. The delay is in the story.</p>}
          </li>
        ))}
      </ul>
      <p className="g-quiet">AI-generated representative images of what I recall. Not frames from the advertisement.</p>
    </div>
  );
}
