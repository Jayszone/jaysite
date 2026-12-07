import { VARIANTS } from "./data";
export type ExpInput = { objective: "conversions" | "awareness"; budget: number; variants: string[]; split: number; metric: string; guardrails: string[]; originalCleared: boolean };
export const GUARDRAILS = ["Negative ad feedback", "Viewer satisfaction", "Policy compliance", "Content abandonment"];
export function plan(i: ExpInput) {
  const sel = VARIANTS.filter((v) => i.variants.includes(v.id));
  const hyp = i.objective === "awareness" ? "Introducing the product earlier improves brand lift without lowering viewer satisfaction." : "Introducing the product earlier improves product awareness and incremental conversions without lowering viewer satisfaction.";
  const primary = i.objective === "awareness" ? "Incremental brand lift" : "Incremental conversions per dollar";
  const control = i.originalCleared ? "Original narrative, cleared by policy review" : null;
  const arms = [...(control ? [control] : []), ...sel.map((v) => `Variant ${v.id} · ${v.name}`)];
  const share = arms.length ? Math.floor((100 / arms.length) * 10) / 10 : 0;
  const blockers: string[] = [];
  if (!i.originalCleared) blockers.push("The original creative has unresolved review items. It cannot run live, even as a control, until a reviewer clears it. Compare against a cleared baseline instead.");
  if (!sel.length) blockers.push("Select at least one alternative.");
  if (arms.length < 2) blockers.push("An experiment needs at least two arms.");
  if (!i.guardrails.includes("Policy compliance")) blockers.push("Policy compliance is required as a guardrail.");
  return { hypothesis: hyp, primary, supporting: i.metric, arms, share, budgetPerArm: arms.length ? Math.round(i.budget / arms.length) : 0, guardrails: i.guardrails,
    holdConstant: ["Audience targeting", "Bidding strategy", "Flight dates", "Placements, where practical"], blockers, ready: blockers.length === 0,
    note: "This is a plan, not a result. No outcome is simulated, and nothing here is causal evidence." };
}
