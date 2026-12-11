import { test } from "node:test";
import assert from "node:assert/strict";
import { sceneAnswers, SCENE_QS, SCENES, DURATION, MARKERS, sceneAt, interpret, PRESETS, QUESTIONS, VARIANTS } from "../../lib/btv/data";
import { calc, DEFAULTS, breakEvenReach } from "../../lib/btv/econ";
import { plan, GUARDRAILS } from "../../lib/btv/experiment";

test("scenes are contiguous and cover the whole advertisement", () => {
  assert.equal(SCENES[0].start, 0); assert.equal(SCENES[SCENES.length - 1].end, DURATION);
  for (let i = 1; i < SCENES.length; i++) assert.equal(SCENES[i].start, SCENES[i - 1].end);
  assert.equal(sceneAt(181).id, "S5"); assert.equal(sceneAt(0).id, "S1");
});
test("the product first appears at the marker and no earlier scene shows it", () => {
  const first = SCENES.find((s) => s.product !== "none")!;
  assert.equal(first.start, MARKERS.firstProduct);
  assert.ok(SCENES.filter((s) => s.start < MARKERS.firstProduct).every((s) => s.product === "none"));
});
test("every observation has evidence, uncertainty and a kind", () => {
  for (const s of SCENES) for (const o of s.obs) { assert.ok(o.evidence && o.uncertainty && ["fact", "interpretation", "hypothesis"].includes(o.kind), o.id); }
});
test("archetype answers cover every question and name the product timing", () => {
  for (const p of PRESETS) { const r = interpret(p); for (const q of QUESTIONS) assert.ok(r[q].length > 20); assert.match(r["When does the product become understandable?"], /3:00/); }
});
test("economics: base case", () => {
  const a = calc(DEFAULTS[0]);
  assert.equal(Math.round(a.paidViews), 333333); assert.equal(Math.round(a.exposure), 33333);
  assert.equal(Math.round(a.purchases), 133); assert.equal(Math.round(a.revenue), 5333);
  assert.equal(Math.round(a.contribution), 5333 * 0.6 - 10500 < 0 ? Math.round(5333.33 * 0.6 - 10500) : 0);
  const b = calc(DEFAULTS[1]);
  assert.ok(b.contribution > a.contribution && b.cac < a.cac);
});
test("economics: zero views gives no purchases and an infinite CAC, not a crash", () => {
  const z = calc({ ...DEFAULTS[0], cpv: 0 }); assert.equal(z.purchases, 0); assert.equal(z.cac, Infinity);
});
test("a creative cheaper to make is not cheaper to acquire customers with, when the product is seen less", () => {
  const cheap = calc({ ...DEFAULTS[0], creativeCost: 0 });
  assert.ok(cheap.cac > calc(DEFAULTS[1]).cac);
});
test("experiment plan blocks an uncleared original and never invents results", () => {
  const base = { objective: "conversions" as const, budget: 10000, variants: ["A", "C"], split: 50, metric: "Customer acquisition cost", guardrails: GUARDRAILS, originalCleared: false };
  const p = plan(base);
  assert.ok(!p.arms.some((a) => a.startsWith("Original")));
  assert.ok(p.blockers.some((b) => /cannot run live/.test(b)));
  assert.equal(plan({ ...base, originalCleared: true }).arms[0], "Original narrative, cleared by policy review");
  assert.ok(!plan({ ...base, guardrails: ["Viewer satisfaction"] }).ready);
  assert.match(p.note, /not a result/);
});
test("variants never put the product next to a medical event", () => {
  for (const v of VARIANTS) { assert.ok(v.claims.length >= 3); assert.ok(!/cardiac|emergency/i.test(v.script.map((s) => s[1]).join(" "))); }
});

test("every participant answers every scene question before and after the product appears", () => {
  for (const id of ["shopper", "curious", "price", "low"]) for (const t of [0, 100, 190, 230]) { const a = sceneAnswers(id, t)!; for (const q of SCENE_QS) assert.ok(a[q].length > 5, `${id} ${t} ${q}`); }
  assert.notEqual(sceneAnswers("shopper", 10)!["What is unclear?"], sceneAnswers("shopper", 190)!["What is unclear?"]);
});

import { draft, EMPTY, healthFlags } from "../../lib/btv/create";
test("create: draft names the product in the first beat, scales to duration and never invents benefits", () => {
  const d = draft({ ...EMPTY, product: "Reusable bottle", audience: "Commuters", duration: 15 });
  assert.equal(d.beats[0].t, "0:00"); assert.ok(d.beats[0].text.includes("Reusable bottle")); assert.equal(d.beats.length, 4);
  assert.ok(d.script.every(([, t]) => !/cure|heals|prevents/i.test(t))); assert.equal(d.blocked, false);
});
test("create: health-claim words are flagged for review", () => {
  assert.deepEqual(healthFlags("supports heart health and helps prevent disease").sort(), ["disease", "heart", "prevent"].sort());
  assert.equal(draft({ ...EMPTY, product: "garlic for circulation" }).blocked, true);
});

test("economics: both campaigns share one conversion rate, so B differs only by exposure and creative cost", () => {
  assert.equal(DEFAULTS[0].conversion, DEFAULTS[1].conversion);
  const a = calc(DEFAULTS[0]), b = calc(DEFAULTS[1]);
  assert.equal(Math.round(b.cac), 28); assert.equal(Math.round(b.revenue), 18667); assert.equal(Math.round(b.contribution), -1800);
  assert.equal(Math.round(b.contribution - a.contribution), 5500);
});
test("economics: break-even exposure reaches zero contribution", () => {
  const r = breakEvenReach(DEFAULTS[1])!; assert.ok(r > 0.35 && r < 0.5);
  assert.ok(Math.abs(calc({ ...DEFAULTS[1], reachProduct: r }).contribution) < 1);
  assert.equal(breakEvenReach({ ...DEFAULTS[1], cpv: 0 }), null);
});
