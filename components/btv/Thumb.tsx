import "./v2.css";
import { Mark } from "./Brand";
// Work-index thumbnail: the real ad that started it, then the AdTube concept it led to. Fixed light palette so it reads the same in every theme.
export default function BtvThumb() {
  return (
    <div className="btt" role="img" aria-label="Left: a screenshot of the YouTube advertisement that inspired the project. Right: the AdTube concept home screen, 'What are we creating today?', with a prompt box and three creative directions.">
      <div className="btt-ad"><span className="btt-shot" /><small>The ad that started it</small></div>
      <span className="btt-arrow" aria-hidden="true">→</span>
      <div className="btt-ui">
        <div className="btt-bar"><Mark size={14} /><b>AdTube</b></div>
        <p>What are we creating today?</p>
        <span className="btt-box">Describe your product, share an idea…<i /></span>
        <div className="btt-th3"><span style={{ backgroundImage: "url(/btv-dir-product.webp)" }} /><span style={{ backgroundImage: "url(/btv-dir-lifestyle.webp)" }} /><span style={{ backgroundImage: "url(/btv-dir-story.webp)" }} /></div>
      </div>
    </div>
  );
}
