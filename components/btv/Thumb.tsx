import "./btv.css";
import Art from "./Art";
import { SCENES, fmt } from "@/lib/btv/data";
// Work-index thumbnail: the reconstructed ad as a filmstrip crossing an analysis line.
export default function BtvThumb() {
  return (
    <div className="btv btv-thumb" role="img" aria-label="A filmstrip of six abstract frames crossing a red analysis line.">
      <div className="btv-thumb-in"><div className="btv-reel">{SCENES.map((s) => <div className="btv-frame" key={s.id}><Art kind={s.art} /><span>{fmt(s.start)}</span></div>)}</div><div className="btv-scan" /><p className="btv-thumb-t">Beyond the View.</p></div>
    </div>
  );
}
