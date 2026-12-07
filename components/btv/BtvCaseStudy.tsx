import Link from "next/link";
import "./v2.css";
import ChapterNav from "./ChapterNav";
import Encounter from "./Encounter";
import Annotate from "./Annotate";
import Compare from "./Compare";
import Gap from "./Gap";
import Loop from "./Loop";
import Funnels from "./Funnels";
import Ecosystem from "./Ecosystem";
import Guided from "./Guided";
import Roadmap from "./Roadmap";

const BASE = "/work/beyond-the-view";
const Head = ({ n, id, label, title, h1 }: { n: string; id: string; label: string; title: string; h1?: boolean }) => {
  const H = h1 ? "h1" : "h2";
  return <header className="g-head2"><p className="g-eyebrow">{n} · {label}</p><H id={`${id}-h`} className="g-h2">{title}</H></header>;
};
export default function BtvCaseStudy() {
  return (
    <div className="g">
      <div className="g-sheet">
        <ChapterNav />

        <section className="g-chapter first" id="tension" aria-labelledby="tension-h">
          <div className="g-open">
            <div>
              <Head n="01" id="tension" label="THE TENSION" title="It took three minutes to find out what I was being sold." h1 />
              <p className="g-p">I was watching a comedy video on YouTube when an apparently AI-generated advertisement caught my attention. I almost skipped it. Instead, I stayed out of curiosity, not because I wanted the product.</p>
            </div>
            <figure className="g-shot">
              <div className="g-ws">
                <div className="g-ws-top"><b>A real capture</b><span>YOUTUBE · SPONSORED AD</span></div>
                <div className="g-shotimg">
                  <img src="/btv-real-screenshot.webp" width={1600} height={734} alt="Screenshot of a YouTube watch page. An ad plays in the video area: a heavyset man in a brown jacket and yellow tie sits alone at a dining table with a glass of red wine. A sponsored card reads Support Your Body’s Natural Circulation, resilia.shop, with a Visit site button and a Skip button. The sidebar shows the same sponsored card." loading="eager" decoding="async" />
                  <span className="g-focus" aria-hidden="true"><b>The ad</b></span>
                </div>
                <figcaption className="g-shotcap">A real screenshot from the YouTube ad that sparked this project. Shown as captured, with the browser cropped out. No claim is made about the advertiser.</figcaption>
              </div>
            </figure>
          </div>
          <p className="g-seq" aria-hidden="true"><span>↓</span> The rest of the ad, reconstructed from memory</p>
          <Encounter />
        </section>

        <section className="g-chapter" id="observations" aria-labelledby="observations-h">
          <Head n="02" id="observations" label="WHAT WENT WRONG" title="One advertisement. Four problems." />
          <div style={{ marginTop: 24 }}><Annotate /></div>
        </section>

        <section className="g-chapter" id="problem" aria-labelledby="problem-h">
          <Head n="03" id="problem" label="THE PROBLEM I IDENTIFIED" title="Same attention. Different intent." />
          <div style={{ marginTop: 24 }}><Compare /></div>
          <h3 className="g-h3 g-sp">AI is democratizing creative production, but not necessarily creative judgment.</h3>
          <Gap />
          <p className="g-quiet">This is the problem I am choosing to solve.</p>
        </section>

        <section className="g-chapter" id="impact" aria-labelledby="impact-h">
          <Head n="04" id="impact" label="WHY YOUTUBE SHOULD CARE" title="Cheap creative. Expensive consequences." />
          <div style={{ marginTop: 24 }}><Loop /></div>
          <h3 className="g-h3 g-sp">Lower production cost, higher cost per customer.</h3>
          <Funnels compact />
        </section>

        <section className="g-chapter" id="proposal" aria-labelledby="proposal-h">
          <Head n="05" id="proposal" label="WHAT I’M PROPOSING" title="Democratize creative intelligence, not just creative production." />
          <p className="g-p">Google already makes creative easy to produce. The Creative Intelligence Lab would help advertisers understand, improve and validate it before spending.</p>
          <div style={{ marginTop: 24 }}><Ecosystem /></div>
        </section>

        <section className="g-chapter dark" id="product" aria-labelledby="product-h">
          <Head n="06" id="product" label="HOW I’M SOLVING IT" title="Introducing the Creative Intelligence Lab." />
          <p className="g-p" style={{ marginBottom: 24 }}>Four experiences, one ad. Pick a stage.</p>
          <Guided />
        </section>

        <section className="g-chapter" id="implementation" aria-labelledby="implementation-h" style={{ paddingBottom: "clamp(56px,7vw,96px)" }}>
          <Head n="07" id="implementation" label="HOW I WOULD IMPLEMENT IT AT YOUTUBE" title="From concept to platform capability." />
          <div style={{ marginTop: 24 }}><Roadmap /></div>
          <div className="g-ns"><small>Proposed North Star · direct-response campaigns</small><p className="big">Incremental conversions per dollar spent.</p>
            <ul className="g-sup"><li>Advertiser acquisition cost and retention</li><li>Viewer satisfaction and negative feedback</li><li>Sustainable advertising investment</li><li>Responsible advertising and policy compliance</li></ul></div>
          <div className="g-det">
            <details><summary>Policy and responsible advertising</summary><ul><li>Health statements, testimonials and emotional pressure around medical events go to human review before any deployment.</li><li>An original creative with unresolved review items cannot run, even as a control.</li><li>No sensitive attributes are inferred or assigned to viewers.</li></ul></details>
            <details><summary>Measurement methodology</summary><ul><li>Randomized, comparable audience splits with targeting, bidding and flight dates held constant.</li><li>Primary metric is incremental conversions per dollar, read alongside the guardrails.</li><li>Nothing on this page is an experimental result.</li></ul></details>
            <details><summary>Limits and what this can’t tell us</summary><ul><li>The original ad isn’t available. The reconstruction is from memory and uses stand-in photographs.</li><li>Synthetic research and the economics model are hypotheses, not evidence.</li><li>I can’t confirm which company made or approved the ad, or whether it was AI-generated.</li></ul></details>
            <details><summary>Sources</summary><ul><li>Official Google documentation, with notes on what each supports, is on the <Link href={`${BASE}/notes`}>research notes page</Link>.</li></ul></details>
          </div>
          <p className="g-close">The future of advertising is not more creative. It is better creative.</p>
          <div className="g-cta"><Link className="g-btn" href={`${BASE}/lab`}>Open full workspace</Link><Link className="g-link" href={`${BASE}/notes`}>Research and strategy notes</Link></div>
          <p className="g-quiet" style={{ marginTop: 18 }}>An independent product exploration. Not an official Google or YouTube product.</p>
        </section>
      </div>
    </div>
  );
}
