import Link from "next/link";
import "./btv.css";
import Hero from "./Hero";
import SameAttention from "./SameAttention";
import Lab from "./Lab";
import { DEFAULTS, calc } from "@/lib/btv/econ";
import { SOURCES } from "@/lib/btv/data";

const BASE = "/work/beyond-the-view";
const usd = (n: number) => (n < 0 ? "−$" : "$") + Math.abs(Math.round(n)).toLocaleString("en-US");
const PIPE = ["Creative ingestion", "Multimodal processing", "Narrative representation", "Commercial and policy reasoning", "Research agents", "Creative alternatives", "Experiment design", "Performance feedback"];

export default function BtvCaseStudy() {
  const a = calc(DEFAULTS[0]), b = calc(DEFAULTS[1]);
  return (
    <div className="btv">
      <div className="btv-sheet">
        <nav className="btv-nav" aria-label="Case study"><Link href="/">← Work</Link><span><a href="#thesis">The product thesis</a><Link href={`${BASE}/lab`}>Creative Lab</Link></span></nav>

        <section className="btv-hero" aria-labelledby="btv-h1">
          <p className="btv-eyebrow">AN INDEPENDENT PRODUCT EXPLORATION · YOUTUBE ADS</p>
          <h1 id="btv-h1" className="btv-h1">Beyond the View.</h1>
          <p className="btv-sub">What happens when AI makes advertising easy to create, but not necessarily effective?</p>
          <p className="btv-lede">Exploring how YouTube could turn abundant AI-generated creative into meaningful advertiser outcomes through narrative intelligence, audience research and continuous experimentation.</p>
          <div className="btv-cta"><a className="btv-btn" href="#lab">Explore the Creative Lab</a><a className="btv-link" href="#thesis">The Product Thesis</a></div>
          <Hero />
          <div className="btv-origin">
            <p>While watching a comedy video, I hit a four-minute advertisement for an aged garlic supplement. It looked AI-generated, though I haven&apos;t verified that. It told a long family story of exclusion, a cardiac emergency and reconciliation, and what it was selling became clear about three minutes in.</p>
            <ul aria-label="What I wondered">
              <li>Why was this ad relevant to me?</li><li>How many viewers understood what was for sale before skipping?</li>
              <li>Could curiosity or outrage be mistaken for commercial interest?</li><li>Could the story imply a medical benefit nobody had checked?</li><li>How could YouTube help advertisers avoid spending on creative that doesn&apos;t work?</li>
            </ul>
          </div>
        </section>

        <section className="btv-sec" id="thesis" aria-labelledby="btv-s2">
          <h2 id="btv-s2" className="btv-h2">Same attention. Different value.</h2>
          <p className="btv-p">Two illustrative viewers watch the same advertisement for the same time.</p>
          <SameAttention />
          <p className="btv-p sm">Google already tells engagement apart from conversions, and reports them as separate metrics (<a href="https://support.google.com/google-ads/answer/2375431" target="_blank" rel="noopener noreferrer">Google Ads Help ↗</a>). The opportunity I&apos;m exploring is earlier: diagnosing why a creative is or isn&apos;t commercially relevant, before and during a campaign. These viewers are illustrations, not measurements.</p>
        </section>

        <section className="btv-sec btv-dark" id="lab" aria-labelledby="btv-s3">
          <h2 id="btv-s3" className="btv-h2">Creative Intelligence Lab</h2>
          <p className="btv-p">A research and experimentation studio between creative production and campaign deployment. Open an observation to jump to its scene. Everything below is the working product, on a reconstructed advertisement.</p>
          <div className="btv-labwrap"><Lab compact /></div>
          <p className="btv-p sm"><Link className="btv-link" href={`${BASE}/lab`}>Open the full studio →</Link> Demonstration mode uses prepared observations and runs no model. Live analysis isn&apos;t configured here, and the lab says so instead of showing fake results.</p>
        </section>

        <section className="btv-sec" aria-labelledby="btv-s4">
          <h2 id="btv-s4" className="btv-h2">From creative decisions to commercial outcomes.</h2>
          <ol className="btv-steps"><li><b>Understand</b><span>Read the story the way a viewer experiences it, scene by scene.</span></li><li><b>Experiment</b><span>Turn what you learn into controlled tests, after policy review.</span></li><li><b>Measure</b><span>Judge creative by incremental conversions per dollar, not by watch time.</span></li></ol>
          <div className="btv-teaser" aria-label="Hypothetical campaign comparison">
            <p className="btv-lab">Hypothetical · $10,000 of media each</p>
            <table><thead><tr><th scope="col"><span className="sr-only">Measure</span></th><th scope="col">A · cheap creative, late product</th><th scope="col">B · revised creative, early product</th></tr></thead>
              <tbody><tr><th scope="row">Viewers who see the product</th><td>{Math.round(a.exposure).toLocaleString("en-US")}</td><td>{Math.round(b.exposure).toLocaleString("en-US")}</td></tr>
                <tr><th scope="row">Customer acquisition cost</th><td>{usd(a.cac)}</td><td>{usd(b.cac)}</td></tr><tr><th scope="row">Contribution after ads and creative</th><td>{usd(a.contribution)}</td><td>{usd(b.contribution)}</td></tr></tbody></table>
            <p className="btv-quiet">Invented inputs, to show the mechanism. It says nothing about how any real ad performed. <Link href={`${BASE}/lab#economics`}>Change the assumptions →</Link></p>
          </div>
        </section>

        <section className="btv-sec" aria-labelledby="btv-s5">
          <h2 id="btv-s5" className="btv-h3">Behind the product</h2>
          <div className="btv-det">
            <details><summary>The strategic shift</summary>
              <p>Generative AI lowers the cost of making an ad. It doesn&apos;t lower the cost of distributing one, and it doesn&apos;t tell an advertiser whether the ad works. My hypothesis is that the supply of creative may grow faster than advertisers&apos; ability to judge it. That is a conceptual shift, not a measured trend.</p>
              <p>Google already offers parts of the surrounding ecosystem: Gemini for multimodal understanding (<a href="https://ai.google.dev/gemini-api/docs/video-understanding" target="_blank" rel="noopener noreferrer">video understanding ↗</a>), Veo for video generation (<a href="https://ai.google.dev/gemini-api/docs/veo" target="_blank" rel="noopener noreferrer">docs ↗</a>), Asset Studio for creative production in Google Ads (<a href="https://support.google.com/google-ads/answer/16456563" target="_blank" rel="noopener noreferrer">help ↗</a>), and Google Ads for deployment. The Lab would sit between production and deployment. I make no claim about Google&apos;s internal roadmap.</p></details>
            <details><summary>How this could work at YouTube</summary>
              <p><b>Start with</b> small and medium direct-response advertisers, in a scoped health and wellness pilot, entering through existing Google Ads creative and campaign flows.</p>
              <ol><li><b>First release:</b> narrative analysis and commercial effectiveness recommendations.</li><li><b>Second:</b> exploratory audience research and assisted creative restructuring.</li><li><b>Third:</b> controlled experiments and performance-informed recommendations.</li><li><b>Long term:</b> a continuous system that learns which creative decisions create outcomes.</li></ol>
              <p><b>Validate before going broad:</b> audit existing creatives against human expert assessments, evaluate accuracy and uncertainty, compare current guidance with narrative-aware recommendations, run controlled advertiser experiments, and measure advertiser outcomes and viewer experience. I assume no access to internal Google systems or data.</p></details>
            <details><summary>Success metrics, as a measurement framework</summary>
              <p>Primary: incremental advertiser conversions per dollar spent. For awareness campaigns, incremental brand lift. None of these has been measured.</p>
              <ul><li><b>Advertiser:</b> customer acquisition cost, incremental return on ad spend, retention, repeat investment, time to develop and validate creative.</li><li><b>Viewer:</b> ad satisfaction, negative ad feedback, content abandonment, perceived relevance.</li><li><b>Platform:</b> sustainable advertiser spend, adoption of creative intelligence, experimentation rate.</li><li><b>Safety:</b> harmful claim detection, policy violation escape rate, false positives, human reviewer agreement.</li></ul></details>
            <details><summary>Responsible advertising, built in</summary>
              <p>Findings fall into three kinds: potential policy issues requiring review, contextual concerns requiring human judgment, and optional creative recommendations. A story about discrimination or hardship is not treated as a violation. A suspected violation is revised and cleared before any live experiment, and simulated performance never overrides it. See Google&apos;s <a href="https://support.google.com/adspolicy/answer/176031" target="_blank" rel="noopener noreferrer">healthcare and medicines</a> and <a href="https://support.google.com/adspolicy/answer/15936857" target="_blank" rel="noopener noreferrer">unreliable claims</a> policies.</p></details>
            <details><summary>Technical architecture</summary>
              <ol className="btv-pipe">{PIPE.map((p) => <li key={p}>{p}</li>)}</ol>
              <p>Built in this site: the studio, structured findings with evidence and uncertainty, audience templates, creative alternatives, the experiment planner and the economics calculator, all running on local demonstration data with unit tests. Not built: live multimodal analysis. It would call the Gemini API from a server route with a schema-validated response, use FFmpeg to extract frames and audio, keep keys server-side, enforce upload limits and delete media after analysis. Audience research and variant generation would be separate stages only where that measurably helps.</p></details>
            <details><summary>Sources and limits</summary>
              <ul className="btv-src">{SOURCES.map(([t, u, n]) => <li key={u}><a href={u} target="_blank" rel="noopener noreferrer">{t} ↗</a> {n}</li>)}</ul>
              <p>The advertisement is reconstructed from memory. Timings are approximate. I cannot confirm who made it or how, and nothing here is a finding about any company or product.</p></details>
          </div>
        </section>

        <section className="btv-close" aria-labelledby="btv-s6">
          <h2 id="btv-s6" className="btv-h1 sm">The future of advertising is not more creative. It is better creative.</h2>
          <p className="btv-p">As generative AI makes creative production abundant, the next competitive advantage may lie in understanding which stories deserve attention, which messages create commercial value and which creative decisions build lasting trust.</p>
          <p className="btv-p">YouTube has an opportunity to democratize not only the production of advertising, but the intelligence behind it.</p>
          <div className="btv-cta"><Link className="btv-btn" href={`${BASE}/lab`}>Enter the Creative Intelligence Lab</Link><span className="btv-quiet">An independent product exploration. Not an official Google or YouTube product.</span></div>
        </section>
      </div>
    </div>
  );
}
