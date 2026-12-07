// Four concerns, all visible. One representative image with no text on it. The descriptions are the author's recollection and interpretation.
const T = [
  { n: "01", t: "Racial exclusion", d: "A Black child is deliberately excluded from a white family’s photograph. The advertisement uses racial discrimination and childhood rejection as an emotional hook to sell a supplement." },
  { n: "02", t: "Cultural stereotypes", d: "The protagonist’s biological family is portrayed in a dusty, rural setting that appears to be in Africa. The contrast between the two families risks reinforcing reductive racial and cultural stereotypes." },
  { n: "03", t: "Misleading healthcare narrative", d: "The advertisement portrays American doctors as deliberately keeping patients sick. It then implies that a garlic supplement contributes to recovery following a heart attack, raising concerns about unsupported medical claims." },
  { n: "04", t: "Delayed product reveal", d: "Nearly three minutes of a four-minute advertisement are devoted to family conflict and reconciliation before the product becomes central to the story. The narrative captures attention without establishing clear commercial relevance." },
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
