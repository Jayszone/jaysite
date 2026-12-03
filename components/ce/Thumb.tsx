import "./ce.css";
import Cutaway from "./Cutaway";
// Work-index thumbnail: the schematic hospital with its orange evidence path.
export default function CeThumb() {
  return <div className="ce ce-th" role="img" aria-label="A schematic cutaway hospital with one orange path from the emergency bay to the review station."><div className="ce-th-in"><Cutaway interactive={false} initial={2} /></div></div>;
}
