"use client";
import { useState } from "react";

// Ecosystem map. Every product shown exists today. Every link to AdTube is a PROPOSED integration. Badges are simple colored monograms, not official logos.
type Item = { k: string; n: string; d: string; why: string; m: string; c: string };
const G: { id: string; t: string; pos: string; items: Item[] }[] = [
  { id: "research", t: "Research", pos: "tl", items: [
    { k: "trends", n: "Google Search and Trends", d: "Market demand and consumer interests.", why: "Could feed what audiences care about into the creative brief.", m: "G", c: "#4285F4" },
    { k: "yti", n: "YouTube Insights", d: "Cultural trends and creator intelligence.", why: "Could show which themes resonate before a story is written.", m: "▶", c: "#FF0033" },
    { k: "mc", n: "Merchant Center", d: "Product information and catalogs.", why: "Could pre-fill product facts, so claims start from real data.", m: "M", c: "#188038" } ] },
  { id: "generate", t: "Generate", pos: "tr", items: [
    { k: "gem", n: "Gemini", d: "Creative reasoning, scripts and multimodal analysis.", why: "Could read an ad over time and draft scripts.", m: "✦", c: "#4285F4" },
    { k: "nb", n: "Nano Banana", d: "Product imagery and storyboards.", why: "Could draw storyboard frames from a brief.", m: "N", c: "#E37400" },
    { k: "veo", n: "Veo", d: "Video generation and creative variants.", why: "Could turn an approved storyboard into video variants.", m: "V", c: "#4285F4" },
    { k: "lyria", n: "Lyria", d: "Music and soundtracks.", why: "Could add original music to a draft.", m: "♪", c: "#188038" } ] },
  { id: "measure", t: "Measure and learn", pos: "bl", items: [
    { k: "adsm", n: "Google Ads measurement", d: "Campaign performance reporting.", why: "Could return real outcomes to the creative that earned them.", m: "A", c: "#4285F4" },
    { k: "ga4", n: "Google Analytics 4", d: "What people do after the click.", why: "Could show on-site behavior tied back to creative.", m: "◔", c: "#E37400" },
    { k: "lift", n: "Brand Lift and Conversion Lift", d: "Lift studies on YouTube campaigns.", why: "Could check whether a creative change caused a lift.", m: "↑", c: "#188038" },
    { k: "exp", n: "Campaign experimentation", d: "Controlled tests of ad variants.", why: "Could run the tests AdTube designs.", m: "⚗", c: "#FF0033" } ] },
  { id: "produce", t: "Produce and distribute", pos: "br", items: [
    { k: "flow", n: "Google Flow", d: "Creative editing and cinematic production.", why: "Could carry a storyboard into editing and production.", m: "F", c: "#4285F4" },
    { k: "asset", n: "Google Ads Asset Studio", d: "Creative asset management.", why: "AdTube would add research and validation, not replace it.", m: "S", c: "#E37400" },
    { k: "ads", n: "Google Ads", d: "Campaign deployment and experimentation.", why: "Could receive approved creative and launch tests.", m: "A", c: "#4285F4" },
    { k: "yt", n: "YouTube", d: "Advertising distribution and creator partnerships.", why: "Where the creative runs and viewers respond.", m: "▶", c: "#FF0033" } ] },
];
const ALL = G.flatMap((g) => g.items);
export function Ecosystem() {
  const [k, setK] = useState<string>("asset");
  const it = ALL.find((x) => x.k === k)!;
  return (
    <div className="eco">
      <div className="eco-map">
        <svg className="eco-lines" viewBox="0 0 1000 560" preserveAspectRatio="none" aria-hidden="true">
          <path d="M300 130 C 400 130, 420 250, 440 270" /><path d="M700 130 C 600 130, 580 250, 560 270" /><path d="M300 430 C 400 430, 420 310, 440 290" /><path d="M700 430 C 600 430, 580 310, 560 290" />
          <path className="fb" d="M300 520 C 120 520, 70 330, 130 250 C 170 200, 340 230, 440 280" />
        </svg>
        <div className="eco-core"><small>Proposed intelligence layer</small><b>AdTube</b><span>Research · narrative · validation</span></div>
        {G.map((g) => (
          <section key={g.id} className={`eco-g ${g.pos}`} aria-label={g.t}>
            <h4>{g.t}</h4>
            <ul>{g.items.map((x) => <li key={x.k}><button aria-pressed={k === x.k} onClick={() => setK(x.k)} onMouseEnter={() => setK(x.k)} onFocus={() => setK(x.k)}><i style={{ background: x.c }} aria-hidden="true">{x.m}</i><span><b>{x.n}</b><em>{x.d}</em><u className="why">{x.why}</u></span></button></li>)}</ul>
          </section>
        ))}
        <p className="eco-fb" aria-hidden="true">↺ Performance feedback returns to AdTube</p>
      </div>
      <div className="eco-detail g-fade" key={k} aria-live="polite"><i style={{ background: it.c }} aria-hidden="true">{it.m}</i><div><b>{it.n}</b> <span className="g-pill f">Existing Google product</span> <span className="g-pill h">Proposed integration</span><p>{it.why}</p></div></div>
      <div className="eco-legend" aria-label="Legend"><span><i className="a" />Existing Google products</span><span><i className="b" />Proposed AdTube integrations</span><span><i className="c" />Future opportunities (creators, below)</span></div>
      <p className="eco-infra">Infrastructure: Google Cloud and Vertex AI</p>
    </div>
  );
}
const Chip = ({ children }: { children: React.ReactNode }) => <span className="rv-chip">{children}</span>;
export function Revenue() {
  return (
    <div className="rv">
      <div className="rv-core"><b>AdTube</b></div>
      <svg className="rv-lines" viewBox="0 0 1000 70" preserveAspectRatio="none" aria-hidden="true"><path d="M500 0 V20 C 500 40, 250 30, 250 70" /><path d="M500 0 V20 C 500 40, 750 30, 750 70" /></svg>
      <div className="rv-cols">
        <article className="rv-b"><small>Revenue opportunity 01</small><h4>AI creation</h4><p>Premium image and video generation, advanced creative research and high-volume production.</p><div><Chip>Gemini</Chip><Chip>Nano Banana</Chip><Chip>Veo</Chip><Chip>Flow</Chip></div></article>
        <article className="rv-b"><small>Revenue opportunity 02</small><h4>Advertising distribution</h4><p>Campaign spending, repeat advertiser investment and potentially improved advertiser retention.</p><div><Chip>Google Ads</Chip><Chip>YouTube</Chip></div></article>
      </div>
      <p className="rv-insight">Basic creative intelligence could reduce barriers for new advertisers, while premium production capabilities and stronger advertiser outcomes could create additional monetization opportunities.</p>
      <p className="g-quiet">Subscriptions, generation credits and premium features are possible monetization experiments, not existing AdTube pricing. The two streams are not additive in any measured way.</p>
    </div>
  );
}
export function Creators() {
  const flow = ["Brand brief", "Creator partnership", "AI-assisted production", "Campaign deployment", "Performance feedback"];
  return (
    <div className="cr">
      <div className="cr-two">
        <article><b>Small businesses and advertisers</b><span>Create, research and validate advertising campaigns.</span></article>
        <article className="fut"><b>YouTube creators</b><span>Develop sponsored content and collaborate with brands using Google’s creative AI tools.</span></article>
      </div>
      <ol className="cr-flow" aria-label="Future workflow">{flow.map((f) => <li key={f}>{f}</li>)}</ol>
      <p className="g-quiet">Future opportunity. Not part of the initial release.</p>
    </div>
  );
}
