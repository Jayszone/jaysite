import Link from "next/link";
import "./v2.css";
import Preview from "./Preview";
import Encounter from "./Encounter";
import Compare from "./Compare";
import Ecosystem from "./Ecosystem";
import Guided from "./Guided";
import Funnels from "./Funnels";

const BASE = "/work/beyond-the-view";
export default function BtvCaseStudy() {
  return (
    <div className="g">
      <div className="g-sheet">
        <nav className="g-nav" aria-label="Case study"><Link href="/">← Work</Link><span><a href="#encounter">Encounter</a><a href="#insight">Insight</a><a href="#opportunity">Opportunity</a><a href="#product">Product</a><a href="#impact">Impact</a><Link href={`${BASE}/notes`}>Notes</Link></span></nav>

        <section className="g-hero" aria-labelledby="g-h1">
          <div>
            <p className="g-eyebrow">YOUTUBE ADS · INDEPENDENT PRODUCT EXPERIMENT</p>
            <h1 id="g-h1" className="g-h1">Beyond the View.</h1>
            <p className="g-sub">What if YouTube could help advertisers make better ads, not just more ads?</p>
            <p className="g-p">An AI-powered creative research lab that helps advertisers understand what their ads communicate, how audiences might interpret them and which creative decisions are worth testing.</p>
            <div className="g-cta"><a className="g-btn" href="#product">Explore the lab</a><a className="g-link" href="#encounter">Why I built this</a></div>
            <p className="g-quiet" style={{ marginTop: 20 }}>Not an official Google or YouTube product.</p>
          </div>
          <Preview />
        </section>

        <section className="g-chapter" id="encounter" aria-labelledby="g-c1">
          <p className="g-eyebrow">01 · THE ENCOUNTER</p>
          <h2 id="g-c1" className="g-h2" style={{ margin: "10px 0 28px" }}>It took three minutes to find out what I was being sold.</h2>
          <Encounter />
          <p className="g-p" style={{ maxWidth: "44rem", fontFamily: "var(--serif)", fontSize: "1.35rem", color: "var(--tx)", marginTop: 28 }}>I almost skipped this advertisement. I stayed because I was curious about why it existed, not because I wanted the product. That made me wonder whether the attention it captured had any meaningful commercial value.</p>
          <p className="g-quiet" style={{ marginTop: 10 }}>A four-minute ad for an aged garlic supplement, seen on a comedy video. I haven’t verified whether it was AI-generated.</p>
        </section>

        <section className="g-chapter" id="insight" aria-labelledby="g-c2">
          <p className="g-eyebrow">02 · THE INSIGHT</p>
          <h2 id="g-c2" className="g-h2" style={{ margin: "10px 0 28px" }}>Same attention. Different intent.</h2>
          <Compare />
        </section>

        <section className="g-chapter" id="opportunity" aria-labelledby="g-c3">
          <p className="g-eyebrow">03 · THE OPPORTUNITY</p>
          <h2 id="g-c3" className="g-h2" style={{ margin: "10px 0 28px" }}>Making ads is getting easier. Making effective ads isn’t.</h2>
          <Ecosystem />
        </section>

        <section className="g-chapter dark" id="product" aria-labelledby="g-c4">
          <p className="g-eyebrow" style={{ color: "#9bb8f5" }}>04 · THE PRODUCT</p>
          <h2 id="g-c4" className="g-h2" style={{ margin: "10px 0 12px" }}>Meet the Creative Intelligence Lab.</h2>
          <p className="g-p" style={{ marginBottom: 24 }}>A virtual research and experimentation environment that helps advertisers understand, evaluate and improve creative before committing their distribution budgets.</p>
          <Guided />
        </section>

        <section className="g-chapter" id="impact" aria-labelledby="g-c5">
          <p className="g-eyebrow">05 · THE BUSINESS IMPACT</p>
          <h2 id="g-c5" className="g-h2" style={{ margin: "10px 0 28px" }}>Cheaper creative doesn’t always mean cheaper customers.</h2>
          <Funnels />
        </section>

        <section className="g-chapter" id="forward" aria-labelledby="g-c6" style={{ paddingBottom: "clamp(56px,7vw,96px)" }}>
          <h2 id="g-c6" className="g-h2" style={{ marginBottom: 12 }}>Taking it forward.</h2>
          <ol className="g-phases">
            <li><small>PHASE 01</small><b>Understand</b><p>Integrate narrative-aware creative analysis into existing advertiser workflows.</p></li>
            <li><small>PHASE 02</small><b>Validate</b><p>Introduce exploratory audience research and assisted creative refinement.</p></li>
            <li><small>PHASE 03</small><b>Learn</b><p>Connect recommendations to controlled campaign experiments and actual advertiser outcomes.</p></li>
          </ol>
          <div className="g-ns"><small>Proposed North Star</small><p className="big">Incremental conversions per dollar spent.</p><p className="sm">Campaign-specific alternatives where conversions aren’t the goal, with viewer trust guardrails: negative ad feedback, viewer satisfaction and policy compliance.</p></div>
          <div className="g-det">
            <details><summary>Architecture</summary><ul><li>A video understanding model reads the ad with timestamps and returns structured scene and product-visibility findings.</li><li>A rules layer separates what was observed from interpretation and flags items for human review.</li><li>Synthetic audience research and creative directions are generated from those findings, then handed to a controlled experiment plan.</li><li>This demo uses prepared data. No live model runs here.</li></ul></details>
            <details><summary>Policy and responsible advertising</summary><ul><li>Health statements, testimonials and emotional pressure around medical events go to human review before any deployment.</li><li>An original creative with unresolved review items cannot run, even as a control.</li><li>No sensitive attributes are inferred or assigned to viewers.</li></ul></details>
            <details><summary>Measurement methodology</summary><ul><li>Randomized, comparable audience splits with targeting, bidding and flight dates held constant.</li><li>Primary metric is incremental conversions per dollar, read alongside the guardrails.</li><li>Nothing on this page is an experimental result.</li></ul></details>
            <details><summary>Limits and what this can’t tell us</summary><ul><li>The original ad isn’t available. The reconstruction is from memory and uses stand-in photographs.</li><li>Synthetic research and the economics model are hypotheses, not evidence.</li><li>I can’t confirm which company made or approved the ad.</li></ul></details>
            <details><summary>Sources</summary><ul><li>Official Google documentation, listed with notes on what each supports, is on the <Link href={`${BASE}/notes`}>research notes page</Link>.</li></ul></details>
          </div>
          <div className="g-cta"><Link className="g-btn" href={`${BASE}/lab`}>Open full workspace</Link><Link className="g-link" href={`${BASE}/notes`}>Research and strategy notes</Link></div>
          <p className="g-quiet" style={{ marginTop: 18 }}>An independent product exploration. Not an official Google or YouTube product.</p>
        </section>
      </div>
    </div>
  );
}
