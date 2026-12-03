import type { Metadata } from "next";
import "@/components/ce/ce.css";
import CeNav from "@/components/ce/Nav";
export const metadata: Metadata = { title: "Methodology · Clinical Evidence Intelligence", description: "Architecture, deployment assumptions, safety, limitations and sources." };
const SOURCES: [string, string, string, string][] = [
  ["R2", "Optum Case Advisor page", "https://business.optum.com/en/operations-technology/clinical-decision-support/case-advisor.html", "Read 2026-12-03. The page says Case Advisor’s physician advisor view extracts key medical facts from patient records and links them to citations from a database of medical research. A vendor claim."],
  ["R5", "Premier: claims adjudication costs providers $25.7 billion", "https://premierinc.com/newsroom/blog/claims-adjudication-costs-providers-25-7-billion", "Read 2026-12-03. The headline gives $25.7 billion. I did not read the survey method or year. Used as context only."],
  ["R3", "CMS acute inpatient PPS; 42 CFR 412.3", "https://www.cms.gov/medicare/payment/prospective-payment-systems/acute-inpatient-pps", "CMS page reached 2026-12-03, but I did not confirm the exact two-midnight wording, and the eCFR page returned little text. The policy text in the demo is a synthetic fixture. It is not encoded from CMS."],
  ["R4", "OpenAI: physician-authored evaluation approach", "https://openai.com/index/making-chatgpt-better-for-clinicians/", "Cited from the author’s brief. Not read in this build. Used as inspiration for clinician-authored rubrics."],
  ["R6", "HL7 FHIR R4", "https://hl7.org/fhir/R4/", "Cited from the brief. Not read in this build. Interface contracts only."],
  ["R7", "CMS interoperability and prior authorization final rule", "https://www.cms.gov/newsroom/fact-sheets/cms-interoperability-prior-authorization-final-rule-cms-0057-f", "Cited from the brief. Not read. Scope for inpatient concurrent review must be verified before any production use."],
  ["R9", "Author’s supplied research, Dec 2026", "—", "Competitive snapshot of overlapping tools. Vendor claims and hypotheses, not independently validated."],
];
export default function Page() {
  return (
    <div className="ce"><div className="ce-sheet"><CeNav current="methodology" />
      <div className="ce-pad">
        <p className="ce-lab">Methodology</p>
        <h1 className="ce-h2" style={{ marginTop: 10 }}>How it is built, what it assumes, and where it stops.</h1>

        <h2 className="ce-h2" style={{ fontSize: "1.6rem", marginTop: 48 }}>Pipeline</h2>
        <ol className="ce-ol">
          <li>Validate the case ID against known fixtures. Arbitrary uploads are rejected.</li>
          <li>Build an immutable snapshot from material <em>received</em> by the cutoff. Event time, recorded time and received time are kept apart. A later note never rewrites an earlier snapshot.</li>
          <li>Resolve the policy version effective on the admission date, or abstain and say why.</li>
          <li>Retrieve matching passages. Amended documents replace earlier versions as current text, and both stay in the record.</li>
          <li>Assess each criterion as supported, insufficient or conflicting. Today this step is a deterministic rule engine. A model-backed assessor would sit in the same slot.</li>
          <li>Validate. Every citation must name a known source received by the cutoff, and its quote must match the source text at the stated offsets. A matching quote shows provenance. It does not show clinical support.</li>
          <li>Show the result to a person. Source text is treated as untrusted data, never as instructions. Review actions go to an audit log. Nothing is written back to any system.</li>
        </ol>

        <h2 className="ce-h2" style={{ fontSize: "1.6rem", marginTop: 48 }}>Choices made in this build</h2>
        <dl className="ce-dl">
          <div><dt>One Next.js app</dt><dd>The brief suggests a separate Python service. This lives inside the portfolio site as typed server-side modules, so the case study runs with no extra infrastructure. The engine is pure TypeScript with unit tests.</dd></div>
          <div><dt>No model call</dt><dd>The assessor is a rule engine, labeled “Scripted simulation” everywhere. No live model mode is built, so there is no API key, no model identifier and nothing sent anywhere.</dd></div>
          <div><dt>Synthetic policy</dt><dd>The criteria are simplified engineering labels. They are not CMS text, InterQual or MCG content and not clinical rules.</dd></div>
          <div><dt>Six cases, not 100</dt><dd>Six hand-authored cases cover supported, insufficient, conflicting, temporal change, missing policy and policy-version mismatch. The 100-case benchmark is planned and not run.</dd></div>
          <div><dt>Session-only audit</dt><dd>Review actions and the audit log live in the browser session. They reset when you reset the demo.</dd></div>
        </dl>

        <h2 className="ce-h2" style={{ fontSize: "1.6rem", marginTop: 48 }}>Safety and governance</h2>
        <p className="ce-p">Synthetic data only. Do not paste real patient information. In a real deployment the following would be required and none of it is claimed here: tenant isolation, single sign-on and role-based access, minimum necessary access, encryption, retention and deletion rules, auditability, business associate agreements, and review by privacy, security, legal and clinical governance. Unsupported claims, an invalid citation, a missing policy or a malformed result fail closed: the tool abstains or flags, and a person decides.</p>
        <p className="ce-p">Success would be judged on independently reviewed, accurate reviews completed per reviewer hour, with evidence recall, citation entailment, critical omissions, appropriate abstention, adoption and repeat work alongside. Approval rate would never be the objective, and subgroup and case-type performance would be monitored.</p>

        <h2 className="ce-h2" style={{ fontSize: "1.6rem", marginTop: 48 }}>Limits</h2>
        <ul className="ce-ol"><li>Nothing here has been used in a hospital, validated by a clinician or measured against real work.</li><li>The evaluation checks mechanics on fixtures written by the same author as the engine.</li><li>The ROI view is an illustrative calculator. Released capacity is not cash.</li><li>No competitor comparison is made or implied.</li></ul>

        <h2 className="ce-h2" style={{ fontSize: "1.6rem", marginTop: 48 }}>Source register</h2>
        <div className="ce-tablewrap"><table className="ce-table"><thead><tr><th>Ref</th><th>Source</th><th>What was verified</th></tr></thead><tbody>
          {SOURCES.map(([r, t, u, n]) => <tr key={r}><td>{r}</td><td>{u.startsWith("http") ? <a href={u} target="_blank" rel="noopener noreferrer">{t} ↗</a> : t}</td><td>{n}</td></tr>)}</tbody></table></div>
      </div></div></div>
  );
}
