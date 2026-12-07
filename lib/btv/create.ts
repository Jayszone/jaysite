// Template-based creative drafting for the AdTube studio demo. This is NOT model output. It turns a brief into a structure
// (brief summary, script outline, storyboard) so the workflow is real, and every line says what must be verified.
export type Brief = { url: string; product: string; objective: "conversions" | "awareness"; audience: string; duration: 15 | 30 | 60; tone: "warm" | "direct" | "playful" | "informative" };
export const EMPTY: Brief = { url: "", product: "", objective: "conversions", audience: "", duration: 30, tone: "warm" };
const HEALTH = /\b(heart|cardio|circulation|cure|cures|treat|treats|prevent|prevents|disease|cholesterol|blood pressure|diabetes|cancer|immune|detox|lose weight|weight loss)\b/i;
export const healthFlags = (text: string) => [...new Set((text.match(new RegExp(HEALTH.source, "gi")) ?? []).map((x) => x.toLowerCase()))];
const TONE = { warm: "Warm and human. Real moments, plain words.", direct: "Direct and confident. Say what it is first.", playful: "Light and playful. A small joke, then the point.", informative: "Calm and informative. Facts, shown clearly." } as const;
const ART = ["product", "table", "time", "offer"] as const;
export function draft(b: Brief) {
  const name = b.product.trim() || "[Product name]";
  const aud = b.audience.trim() || "[Intended audience]";
  const d = b.duration, at = (f: number) => { const s = Math.round(d * f); return `0:${String(s).padStart(2, "0")}`; };
  const flags = healthFlags(`${b.product} ${b.audience}`);
  const beats: { t: string; art: string; text: string; product: boolean }[] = [
    { t: at(0), art: ART[0], text: `Name the product in the first seconds: ${name}.`, product: true },
    { t: at(0.25), art: ART[1], text: `Show it in use by ${aud}. ${TONE[b.tone]}`, product: true },
    { t: at(0.55), art: ART[2], text: "One plain reason to consider it. [Substantiate and verify before use.]", product: true },
    { t: at(0.8), art: ART[3], text: b.objective === "conversions" ? "Offer and a clear call to action." : "Brand sign-off and one thing to remember.", product: true },
  ];
  const script: [string, string][] = beats.map((x) => [x.t, x.text]);
  return {
    summary: `A ${d}-second ${b.tone} ad for ${name}, aimed at ${aud}, built to ${b.objective === "conversions" ? "drive conversions" : "build awareness"}.`,
    tone: TONE[b.tone], beats, script, flags, source: b.url.trim() ? `From ${b.url.trim()}. Not fetched. Details must be checked against the page.` : "No product URL given.",
    note: "Demonstration output from templates, not a model. Real script and storyboard generation isn’t configured here, and no video is generated.",
    blocked: flags.length > 0,
  };
}
