// Four concerns, all visible. One representative image with no text on it. The descriptions are the author's recollection and interpretation.
const T = [
  { n: "01", t: "Exploiting Racial Bias", d: "A Black child is deliberately excluded from a white family’s photograph. Racial discrimination and childhood rejection become emotional devices to sell a supplement." },
  { n: "02", t: "Reinforcing Cultural Stereotypes", d: "The portrayal of the protagonist’s biological family relies on a reductive depiction of African living conditions, reinforcing potentially harmful cultural stereotypes." },
  { n: "03", t: "Undermining Trust in Healthcare", d: "The narrative portrays American doctors as deliberately keeping patients sick while implying that a garlic supplement contributes to recovery following a heart attack." },
  { n: "04", t: "Attention Without Commercial Intent", d: "The product becomes central to the narrative nearly three minutes into a four-minute advertisement. The story captures attention without establishing clear commercial relevance." },
] as const;
export default function Wrong() {
  return (
    <div>
      <div className="g-wrongsplit">
        <ol className="g-wlist g-wstatic" aria-label="Four concerns">
          {T.map((x) => <li key={x.n}><div><i>{x.n}</i><span><b>{x.t}</b>{x.d}</span></div></li>)}
        </ol>
        <figure className="g-wstage">
          <div className="g-wimg"><img src="/btv-wrong-01-exclusion.webp" alt="Photograph: a smiling white family of four poses close together in front of a house, while a Black boy in a green jacket stands apart at the right edge, looking down." width={1200} height={597} loading="eager" decoding="async" className="on" /></div>
          <figcaption className="g-quiet" style={{ marginTop: 10 }}>Representative image, AI-generated. Not a frame from the advertisement. The descriptions are my recollection and interpretation.</figcaption>
        </figure>
      </div>
    </div>
  );
}
