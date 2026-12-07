import Link from "next/link";
import "./btv.css";
import Hero from "./Hero";
import SameAttention from "./SameAttention";
import GuidedDemo from "./GuidedDemo";
import { Ecosystem, Gap, Versus } from "./Moments";

const BASE = "/work/beyond-the-view";
export default function BtvCaseStudy() {
  return (
    <div className="btv">
      <div className="btv-sheet">
        <nav className="btv-nav" aria-label="Case study"><Link href="/">← Work</Link><span><Link href={`${BASE}/lab`}>Creative Lab</Link><Link href={`${BASE}/notes`}>Research and strategy notes</Link></span></nav>

        {/* 01 · the observation */}
        <section className="btv-hero" aria-labelledby="btv-h1">
          <p className="btv-eyebrow">AN INDEPENDENT PRODUCT EXPLORATION · YOUTUBE ADS</p>
          <h1 id="btv-h1" className="btv-h1">Beyond the View.</h1>
          <p className="btv-sub">What happens when AI makes advertising easy to create, but not necessarily effective?</p>
          <p className="btv-lede">Exploring how YouTube could turn abundant AI-generated creative into meaningful advertiser outcomes through narrative intelligence, audience research and continuous experimentation.</p>
          <div className="btv-cta"><Link className="btv-btn" href={`${BASE}/lab`}>Explore the Creative Lab</Link><a className="btv-link" href="#thesis">The Product Thesis</a></div>
          <Hero />
          <div className="btv-reveal-bar">
            <h2>It took three minutes to find out what I was being sold.</h2>
            <div className="btv-rb" role="img" aria-label="A four-minute timeline. The product first appears at three minutes."><i /><u /></div>
            <div className="btv-rbl" aria-hidden="true"><span>0:00</span><span>Product reveal</span><span>4:00</span></div>
            <p className="btv-rb-note">A four-minute ad for an aged garlic supplement, on a comedy video. It looked AI-generated, though I haven&apos;t verified that. The questions it raised are in the <Link href={`${BASE}/notes#questions`}>notes</Link>.</p>
          </div>
        </section>

        {/* 02 · the insight */}
        <section className="btv-moment" id="thesis" aria-labelledby="btv-s2">
          <h2 id="btv-s2" className="btv-h2">Same attention. Different value.</h2>
          <SameAttention />
          <p className="btv-p sm">Two illustrative viewers, not measurements. Google already reports engagement and conversions as separate metrics (<a href="https://support.google.com/google-ads/answer/2375431" target="_blank" rel="noopener noreferrer">Google Ads Help ↗</a>). The opportunity is earlier: diagnosing why a creative is or isn&apos;t commercially relevant.</p>
        </section>

        {/* 03 · the opportunity */}
        <section className="btv-moment" aria-labelledby="btv-s3">
          <h2 id="btv-s3" className="btv-h2">Production is getting easier. Judgment isn&apos;t.</h2>
          <Gap />
          <Ecosystem />
        </section>

        {/* 04 · the product */}
        <section className="btv-moment is-dark" id="lab" aria-labelledby="btv-s4">
          <h2 id="btv-s4" className="btv-h2">Find the moment the story stops selling.</h2>
          <p className="btv-p" style={{ color: "#c9c3b6" }}>Drag the timeline.</p>
          <GuidedDemo />
        </section>

        {/* 05 · the transformation */}
        <section className="btv-moment" aria-labelledby="btv-s5">
          <h2 id="btv-s5" className="btv-h2">From creative to commercial intelligence.</h2>
          <Versus />
        </section>

        <section className="btv-close" aria-labelledby="btv-s6">
          <h2 id="btv-s6" className="btv-h1 sm">The future of advertising is not more creative. It is better creative.</h2>
          <p className="btv-p">As generative AI makes creative production abundant, the next competitive advantage may lie in understanding which stories deserve attention, which messages create commercial value and which creative decisions build lasting trust.</p>
          <p className="btv-p">YouTube has an opportunity to democratize not only the production of advertising, but the intelligence behind it.</p>
          <div className="btv-cta"><Link className="btv-btn" href={`${BASE}/lab`}>Enter the Creative Intelligence Lab</Link><Link className="btv-link" href={`${BASE}/notes`}>Research and strategy notes</Link></div>
          <p className="btv-quiet" style={{ marginTop: 18 }}>An independent product exploration. Not an official Google or YouTube product.</p>
        </section>
      </div>
    </div>
  );
}
