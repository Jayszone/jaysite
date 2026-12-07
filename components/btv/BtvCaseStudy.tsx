import Link from "next/link";
import "./v2.css";
import ChapterNav from "./ChapterNav";
import Wrong from "./Wrong";
import Compare from "./Compare";
import Consequences from "./Consequences";
import Funnels from "./Funnels";
import AdTubeHero from "./AdTubeHero";
import Demo from "./Demo";
import Layers from "./Layers";
import Roadmap from "./Roadmap";

const BASE = "/work/beyond-the-view";
const Eyebrow = ({ n, l }: { n: string; l: string }) => <p className="g-eyebrow g-eyebrow-lg">{n} · {l}</p>;
const POINTS: [string[], string[]] = [
  ["A family prepares for a photograph.", "A child is excluded.", "Years of family estrangement."],
  ["A medical emergency.", "A reunion with his biological family.", "An aged garlic supplement is introduced."],
];
export default function BtvCaseStudy() {
  return (
    <div className="g">
      <div className="g-sheet">
        <ChapterNav />

        <section className="g-chapter first" id="tension" aria-labelledby="tension-h">
          <Eyebrow n="01" l="THE TENSION" />
          <h1 id="tension-h" className="g-h2" style={{ maxWidth: "18ch", marginTop: 10 }}>Three minutes in, I still didn’t know what I was being sold.</h1>
          <figure className="g-shot g-framebig" style={{ marginTop: 28 }}>
            <div className="g-ws">
              <div className="g-ws-top"><b>The Resilia aged garlic ad, on YouTube</b><span>REAL SCREENSHOT · SPONSORED</span></div>
              <div className="g-shotimg"><img src="/btv-real-screenshot.webp" width={1600} height={734} alt="Screenshot of a YouTube watch page. An ad plays in the video area: a heavyset man in a brown jacket and yellow tie sits alone at a dining table with a glass of red wine. A sponsored card reads Support Your Body’s Natural Circulation, resilia.shop, with a Visit site button and a Skip button. The sidebar shows the same sponsored card with the Resilia logo." loading="eager" decoding="async" /></div>
            </div>
            <figcaption className="g-quiet" style={{ marginTop: 10 }}>My screenshot of the advertisement that inspired this project, with the browser cropped out.</figcaption>
          </figure>
          <div className="g-points" aria-label="What I remember of the ad">
            {POINTS.map((col, c) => <ol key={c} start={c * 3 + 1}>{col.map((t, i) => <li key={t}><i>{c * 3 + i + 1}</i>{t}</li>)}</ol>)}
          </div>
          <p className="g-quiet" style={{ marginTop: 10 }}>My recollection of the story. Not a verified transcript.</p>
          <p className="g-p" style={{ marginTop: 24, fontFamily: "var(--serif)", fontSize: "1.4rem" }}>I almost skipped this advertisement. I stayed because I wanted to understand the story, not because I wanted the product.</p>
        </section>

        <section className="g-chapter" id="wrong" aria-labelledby="wrong-h">
          <Eyebrow n="02" l="WHAT WENT WRONG" />
          <h2 id="wrong-h" className="g-h2" style={{ margin: "10px 0 28px" }}>One advertisement. Four red flags.</h2>
          <Wrong />
        </section>

        <section className="g-chapter" id="problem" aria-labelledby="problem-h">
          <Eyebrow n="03" l="THE BIGGER PROBLEM" />
          <h2 id="problem-h" className="g-h2" style={{ margin: "10px 0 12px" }}>Cheaper ads don’t mean cheaper customers.</h2>
          <p className="g-p">Watching an advertisement does not mean wanting the product.</p>
          <div style={{ marginTop: 24 }}><Compare /></div>
          <h3 className="g-h3 g-sp">What it costs.</h3>
          <Consequences />
          <h3 className="g-h3 g-sp">The hypothetical math.</h3>
          <Funnels compact />
        </section>

        <section className="g-chapter" id="adtube" aria-labelledby="adtube-h2" style={{ paddingTop: "clamp(72px, 10vw, 144px)" }}>
          <p className="g-eyebrow g-eyebrow-lg">04 · MY PROPOSAL · ADTUBE</p>
          <div className="g-meetrow">
          <h2 id="adtube-h2" className="g-h2 g-meet" style={{ margin: 0 }}><span className="g-spark" aria-hidden="true">✨</span> Meet AdTube. <span className="g-spark s2" aria-hidden="true">✨</span><span className="g-spark s3" aria-hidden="true">✨</span></h2>
          <div><p className="g-p" style={{ maxWidth: "none", margin: "0 0 12px" }}>AdTube is a proposed AI-powered creative studio for YouTube advertisers to create, analyze, refine and test their ads.</p>
          <p className="g-p" style={{ maxWidth: "none", margin: 0 }}>Designed primarily for small and medium-sized businesses, it brings Google’s AI capabilities and advertising intelligence together to help businesses create more effective ads without the need for expensive creative agencies.</p></div>
          </div>
          <div style={{ height: 28 }} />
          <AdTubeHero />
          <h3 id="adtube-h" className="g-h2" style={{ marginTop: "clamp(64px, 9vw, 120px)", fontSize: "clamp(2rem, 1.2rem + 2.4vw, 3.2rem)" }}>See AdTube in action</h3>
          <div style={{ marginTop: 18 }}><Demo /></div>
          <div className="g-cta g-ctabig"><Link className="g-btn" href={`${BASE}/studio`}>Open AdTube Studio</Link><span className="g-quiet">Brief → Create → Understand → Improve → Test</span></div>
          <p className="g-quiet">An independent product concept. Not an official Google or YouTube product.</p>
        </section>

        <section className="g-chapter" id="forward" aria-labelledby="forward-h" style={{ paddingBottom: "clamp(56px,7vw,96px)" }}>
          <Eyebrow n="05" l="TAKING IT FORWARD" />
          <h2 id="forward-h" className="g-h2" style={{ margin: "10px 0 24px" }}>How I’d bring AdTube to YouTube.</h2>
          <Layers />
          <h3 className="g-h3 g-sp">Three phases</h3>
          <Roadmap />
          <div className="g-ns"><small>Success metric</small><p className="big">Incremental conversions per dollar spent.</p>
            <ul className="g-sup"><li>Customer acquisition cost</li><li>Advertiser retention</li><li>Viewer satisfaction</li><li>Responsible advertising</li></ul>
            <p className="sm">For campaigns that aren’t about direct response, use goal-specific metrics.</p></div>
          <div className="g-det">
            <details><summary>Technical architecture</summary><ul><li>Creative ingestion, then Gemini multimodal analysis, then narrative understanding.</li><li>Audience research and creative optimization draw on those findings.</li><li>Experimentation tests the results, and real performance feeds back to improve the rest.</li></ul></details>
            <details><summary>Policy and responsible advertising</summary><ul><li>Health statements and emotional pressure around medical events go to human review before any deployment.</li><li>An original creative with unresolved review items cannot run, even as a control.</li><li>No sensitive attributes are inferred or assigned to viewers.</li></ul></details>
            <details><summary>Research methodology and limits</summary><ul><li>The original ad isn’t available. I rebuilt it from memory and I haven’t verified how it was made.</li><li>Synthetic research and the economics model are hypotheses, not evidence.</li><li>Experiments would use randomized, comparable splits with targeting, bidding and flight dates held constant.</li></ul></details>
            <details><summary>Sources</summary><ul><li>Official Google documentation is listed on the <Link href={`${BASE}/notes`}>research notes page</Link>.</li></ul></details>
          </div>
          <p className="g-close">AI makes creative abundant. AdTube helps make it count.</p>
          <div className="g-cta"><Link className="g-btn" href={`${BASE}/studio`}>Open AdTube Studio</Link><Link className="g-link" href={`${BASE}/notes`}>Research and strategy notes</Link></div>
        </section>
      </div>
    </div>
  );
}
