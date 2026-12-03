import "./ce.css";
import Model from "./Model";
// Work-index thumbnail: the schematic hospital with its orange evidence path.
export default function CeThumb() {
  return <div className="cs ce-th" role="img" aria-label="A schematic cutaway hospital with one orange path from the emergency bay to the review station."><div className="ce-th-in"><Model animate={false} label={false} /></div></div>;
}
