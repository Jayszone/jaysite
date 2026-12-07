"use client";
import { useState } from "react";
import Art from "./Art";
import { Family, Reunion } from "./Illus";

// Four representative visualizations. Judgments are the author's interpretation and are flagged for human review, not policy findings.
export default function Wrong() {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <ul className="g-quad">
        <li><div className="tile"><Family /></div><p><b>Racial discrimination used as an emotional hook.</b></p></li>
        <li><div className="tile"><Reunion /></div><p><b>Potentially reductive cultural stereotypes.</b></p></li>
        <li><div className="tile"><Art kind="emergency" label="Photograph: a hospital corridor" /></div><p><b>Distrust of American healthcare and potentially misleading medical implications.</b>
          <button className="g-link" aria-expanded={open} onClick={() => setOpen(!open)} style={{ marginLeft: 8, fontSize: 14 }}>{open ? "Hide note" : "Read the note"}</button></p>
          {open && <p className="g-quiet g-fade">As I recall, the story appeared to undermine confidence in American doctors while linking garlic to recovery after a serious cardiac event. This is my interpretation. I am making no medical claim.</p>}</li>
        <li><div className="tile big"><Art kind="product" label="Photograph: garlic bulbs and cloves" /><span className="g-big" aria-hidden="true">~3:00</span></div>
          <p><b>The product enters the story approximately three minutes into a four-minute advertisement.</b></p><p className="g-quiet">The advertiser’s name and offer were visible elsewhere on YouTube’s page from the start, as the screenshot above shows. The delay is in the story itself.</p></li>
      </ul>
      <p className="g-quiet">Representative visualizations of what I recall. They are not frames from the advertisement.</p>
    </div>
  );
}
