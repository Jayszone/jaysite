// The AdTube workflow as a block diagram. Blue = AdTube intelligence steps. Red = steps that happen on YouTube. No interface, no thumbnails.
const Ic = ({ k }: { k: string }) => {
  const p = { width: 26, height: 26, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round" } as const;
  if (k === "idea") return <svg {...p}><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3Z" /></svg>;
  if (k === "create") return <svg {...p}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 9h18M8 5v4M16 5v4" /></svg>;
  if (k === "understand") return <svg {...p}><circle cx="11" cy="11" r="6" /><path d="m20 20-4.2-4.2" /></svg>;
  if (k === "improve") return <svg {...p}><circle cx="9" cy="8" r="3" /><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M17 5l1 2 2 .5-1.5 1.5.4 2.2L17 10.2 15.1 11.2l.4-2.2L14 7.5l2-.5Z" /></svg>;
  if (k === "test") return <svg {...p}><rect x="3" y="5" width="18" height="14" rx="4" /><path d="M10 9.5v5l4.5-2.5Z" /></svg>;
  return <svg {...p}><path d="M4 12a8 8 0 0 1 14-5.3M20 12a8 8 0 0 1-14 5.3M18 3v4h-4M6 21v-4h4" /></svg>;
};
const S = [
  { n: "01", k: "idea", t: "Product or idea", d: "Start with a product URL, creative brief or existing ad.", c: "bl" },
  { n: "02", k: "create", t: "Create", d: "Generate a creative brief, script and storyboard.", c: "bl" },
  { n: "03", k: "understand", t: "Understand", d: "Analyze narrative, product visibility, messaging and potential concerns.", c: "bl" },
  { n: "04", k: "improve", t: "Improve", d: "Refine the creative using audience perspectives and AI suggestions.", c: "bl" },
  { n: "05", k: "test", t: "Test on YouTube", d: "Run creative experiments against real campaign goals.", c: "rd" },
] as const;
export default function Workflow() {
  return (
    <figure className="wf">
      <ol className="wf-row" aria-label="How AdTube works, steps one to five, then a feedback loop">
        {S.map((s, i) => (
          <li key={s.n} className={`wf-step ${s.c}`}>
            <div className="wf-node"><span className="wf-ic"><Ic k={s.k} /></span><small>{s.n}</small><b>{s.t}</b><span className="wf-d">{s.d}</span></div>
            {i < S.length - 1 && <span className="wf-arrow" aria-hidden="true" />}
          </li>
        ))}
      </ol>
      <div className="wf-loop">
        <svg className="wf-loopline" viewBox="0 0 1000 56" preserveAspectRatio="none" aria-hidden="true"><path d="M900 0 V34 Q900 46 888 46 H112 Q100 46 100 34 V6" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="6 6" /><path d="M94 14 100 3 106 14" fill="none" stroke="currentColor" strokeWidth="2" /></svg>
        <div className="wf-learn"><span className="wf-ic"><Ic k="learn" /></span><small>06</small><b>Learn</b><span className="wf-d">Use campaign outcomes to improve future creative.</span></div>
      </div>
    </figure>
  );
}
