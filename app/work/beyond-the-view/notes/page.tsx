import type { Metadata } from "next";
import Link from "next/link";
import "@/components/btv/btv.css";
import { SOURCES } from "@/lib/btv/data";
import { DEFAULTS, calc } from "@/lib/btv/econ";
import { CREDITS } from "@/lib/btv/credits";
export const metadata: Metadata = { title: "Research and strategy notes · Views That Don’t Sell", description: "The strategy, validation plan, metrics, architecture and sources behind Views That Don’t Sell." };
const PIPE = ["Creative ingestion", "Multimodal processing", "Narrative representation", "Commercial and policy reasoning", "Research agents", "Creative alternatives", "Experiment design", "Performance feedback"];
const usd = (n: number) => (n < 0 ? "−$" : "$") + Math.abs(Math.round(n)).toLocaleString("en-US");
export default function Page() {
  const a = calc(DEFAULTS[0]), b = calc(DEFAULTS[1]);
  return (
    <div className="btv"><div className="btv-sheet btv-notes-page">
      <nav className="btv-nav" aria-label="Case study"><Link href="/work/beyond-the-view">← Views That Don’t Sell</Link><span><Link href="/work/beyond-the-view/studio">AdTube Studio</Link></span></nav>
      <article className="btv-doc">
        <h1 className="btv-h2">Research and strategy notes</h1>
        <p className="btv-p">The thinking behind the story. Everything here is an independent exploration. I assume no access to internal Google systems or data, and nothing is a finding about any company or product.</p>

        <h2 id="questions" className="btv-h3">What I wondered</h2>
        <ul className="btv-ql"><li>Why was this ad relevant to me?</li><li>How many viewers understood what was for sale before skipping?</li><li>Could curiosity or outrage be mistaken for commercial interest?</li><li>Could the story imply a medical benefit nobody had checked?</li><li>How could YouTube help advertisers avoid spending on creative that doesn&apos;t work?</li></ul>
        <p className="btv-quiet">The advertisement is reconstructed from my memory. Timings are approximate. I cannot confirm who made it or how, or that it was AI-generated.</p>

        <h2 className="btv-h3">The strategic shift</h2>
        <p className="btv-p">Generative AI lowers the cost of making an ad. It doesn&apos;t lower the cost of distributing one, and it doesn&apos;t say whether the ad works. My hypothesis is that the supply of creative may grow faster than advertisers&apos; ability to judge it. That is a conceptual shift, not a measured trend.</p>
        <p className="btv-p">Google already offers pieces of the surrounding ecosystem: Gemini for multimodal understanding, Veo for video generation, Asset Studio for creative production and Google Ads for deployment. AdTube would sit between production and deployment. See the sources below.</p>

        <h2 className="btv-h3">How this could work at YouTube</h2>
        <p className="btv-p"><b>Start with</b> small and medium direct-response advertisers, in a carefully scoped health and wellness pilot, entering through existing Google Ads creative and campaign flows.</p>
        <ol className="btv-ol2"><li><b>First release:</b> narrative analysis and commercial effectiveness recommendations.</li><li><b>Second:</b> exploratory audience research and assisted creative restructuring.</li><li><b>Third:</b> controlled experiments and performance-informed recommendations.</li><li><b>Long term:</b> a continuous system that learns which creative decisions create meaningful outcomes.</li></ol>
        <p className="btv-p"><b>Validate before going broad:</b> audit existing creatives against human expert assessments, evaluate model accuracy and uncertainty, compare current creative guidance with narrative-aware recommendations, run controlled advertiser experiments, and measure advertiser outcomes and viewer experience.</p>

        <h2 className="btv-h3">Why cheap creative isn&apos;t cheap customers</h2>
        <p className="btv-p">Two hypothetical campaigns with the same $10,000 of media. A: cheap creative, product seen late. B: more revision cost, product seen earlier. All inputs invented. <Link href="/work/beyond-the-view/studio#economics">Change them in the studio.</Link></p>
        <table className="btv-table"><thead><tr><th scope="col"><span className="sr-only">Measure</span></th><th scope="col">A</th><th scope="col">B</th></tr></thead><tbody><tr><th scope="row">Customer acquisition cost</th><td>{usd(a.cac)}</td><td>{usd(b.cac)}</td></tr><tr><th scope="row">Contribution after ads and creative</th><td>{usd(a.contribution)}</td><td>{usd(b.contribution)}</td></tr></tbody></table>

        <h2 className="btv-h3">Success metrics, as a framework</h2>
        <p className="btv-p">Primary: incremental advertiser conversions per dollar spent. For awareness campaigns, incremental brand lift. None of this has been measured.</p>
        <ul className="btv-ql"><li><b>Advertiser:</b> customer acquisition cost, incremental return on ad spend, retention, repeat investment, time to develop and validate creative.</li><li><b>Viewer:</b> ad satisfaction, negative ad feedback, content abandonment, perceived relevance.</li><li><b>Platform:</b> sustainable advertiser spend, adoption of creative intelligence, experimentation rate.</li><li><b>Safety:</b> harmful claim detection, policy violation escape rate, false positives, human reviewer agreement.</li></ul>

        <h2 className="btv-h3">Responsible advertising, built in</h2>
        <p className="btv-p">Findings fall into three kinds: potential policy issues requiring review, contextual concerns requiring human judgment, and optional creative recommendations. A story about discrimination or hardship is not treated as a violation. A suspected violation is revised and cleared before any live experiment, and simulated performance never overrides it.</p>

        <h2 className="btv-h3">Technical architecture</h2>
        <ol className="btv-pipe">{PIPE.map((p) => <li key={p}>{p}</li>)}</ol>
        <p className="btv-p"><b>Built in this site:</b> the studio, structured findings with evidence and uncertainty, audience templates, creative alternatives, the experiment planner and the economics calculator, on local demonstration data with unit tests. <b>Not built:</b> live multimodal analysis. It would call the Gemini API from a server route with a schema-validated response, use FFmpeg to extract frames and audio, keep keys server-side, enforce upload limits and delete media after analysis. Audience research and variant generation would be separate stages only where that measurably helps.</p>

        <h2 className="btv-h3">Photo credits</h2>
        <p className="btv-p">The frames are stand-in photographs of places and objects from Wikimedia Commons, graded to look like one film. They are not footage or stills from the advertisement, and they show no people.</p>
        <ul className="btv-src">{CREDITS.map((c) => <li key={c.key}><a href={c.page} target="_blank" rel="noopener noreferrer">{c.title} ↗</a> by {c.author}, <a href={c.licenseUrl} target="_blank" rel="noopener noreferrer">{c.license}</a>. Cropped and color graded.</li>)}</ul>

        <h2 className="btv-h3">Sources and limits</h2>
        <ul className="btv-src">{SOURCES.map(([t, u, n]) => <li key={u}><a href={u} target="_blank" rel="noopener noreferrer">{t} ↗</a> {n}</li>)}</ul>
      </article>
    </div></div>
  );
}
