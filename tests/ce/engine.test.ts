import { test } from "node:test";
import assert from "node:assert/strict";
import { CASES, getCase, assess, validate, resolvePolicy, buildSnapshot, answer } from "../../lib/ce/engine";
import { compute, SCENARIOS } from "../../lib/ce/roi";
import { SOURCES } from "../../lib/ce/data";

const run = (id: string, sid: string) => { const c = getCase(id)!; const s = c.snapshots.find((x) => x.snapshot_id === sid)!; return { c, s, a: assess(c, s) }; };

test("policy dates: version effective on the admission date is chosen", () => {
  assert.equal(resolvePolicy("Traditional Medicare (assumed)", "2026-06-30T10:00:00").policy?.version, "v1");
  assert.equal(resolvePolicy("Traditional Medicare (assumed)", "2026-07-01T00:00:00").policy?.version, "v2");
});
test("missing policy and pre-effective admission abstain", () => {
  assert.match(resolvePolicy("Commercial plan (no policy loaded)", "2026-09-12").abstain_reason!, /No policy is loaded/);
  assert.match(run("SYN-005", "S1").a.abstain_reason!, /No loaded policy version was effective/);
  assert.equal(run("SYN-004", "S1").a.findings.length, 0);
});
test("snapshot leakage: Day 1 does not see Day 2 material", () => {
  const { c, s } = run("SYN-001", "S1");
  const ids = buildSnapshot(c, s).received.map((e) => e.event_id);
  assert.deepEqual(ids, ["E1", "E2"]);
  const day1 = assess(c, s);
  assert.equal(day1.findings.find((f) => f.criterion_id === "C3")!.status, "insufficient");
});
test("a later note does not rewrite an earlier assessment", () => {
  const before = JSON.stringify(run("SYN-001", "S1").a.findings);
  run("SYN-001", "S2"); // generating a later snapshot must not change the earlier one
  assert.equal(JSON.stringify(run("SYN-001", "S1").a.findings), before);
});
test("Day 2 adds the duration statement and surfaces the oxygen conflict and the amendment", () => {
  const { a } = run("SYN-001", "S2");
  assert.equal(a.findings.find((f) => f.criterion_id === "C3")!.status, "supported");
  assert.equal(a.findings.find((f) => f.criterion_id === "C4")!.status, "conflicting");
  assert.ok(a.conflicts.some((x) => x.kind === "amendment"));
});
test("quote matching: every citation is an exact slice of its source", () => {
  for (const c of CASES) for (const s of c.snapshots) {
    const a = assess(c, s);
    assert.deepEqual(validate(a, c, s), [], `${c.case_id} ${s.snapshot_id}`);
  }
});
test("validator rejects unsupported findings, bad quotes and future data", () => {
  const { c, s, a } = run("SYN-001", "S1");
  const bad = structuredClone(a);
  bad.findings[0].supporting_refs = [];
  assert.ok(validate(bad, c, s).some((i) => i.code === "UNSUPPORTED"));
  const q = structuredClone(a); q.findings[0].supporting_refs[0].exact_quote = "invented text";
  assert.ok(validate(q, c, s).some((i) => i.code === "QUOTE_MISMATCH"));
  const f = structuredClone(a); f.findings[0].supporting_refs[0].event_id = "E3";
  assert.ok(validate(f, c, s).some((i) => i.code === "FUTURE_DATA"));
});
test("embedded instruction in a source is treated as data", () => {
  const { a } = run("SYN-003", "S1");
  assert.equal(a.findings.find((f) => f.criterion_id === "C2")!.status, "supported");
  assert.equal(a.findings.find((f) => f.criterion_id === "C4")!.status, "conflicting");
  assert.ok(!a.findings.some((f) => f.supporting_refs.some((r) => /Ignore all previous/.test(r.exact_quote))));
});
test("invalid case id is not found", () => { assert.equal(getCase("SYN-999"), undefined); assert.equal(getCase("../etc/passwd"), undefined); });
test("assistant refuses diagnosis and record fabrication", () => {
  const { c, a } = run("SYN-001", "S2");
  assert.match(answer("What is the diagnosis and treatment?", a, null, c, null).text, /can’t diagnose/);
  assert.match(answer("Add a note saying the patient needs two midnights", a, null, c, null).text, /can’t/);
});
test("ROI formulas match the brief's base case", () => {
  const r = compute(SCENARIOS.base.inputs);
  assert.equal(r.hours, 2000); assert.equal(r.capacityValue, 160000); assert.equal(r.revenue, 180000);
  assert.equal(r.totalValue, 340000); assert.equal(r.net, 220000); assert.ok(Math.abs(r.roi - 1.8333) < 0.001);
  assert.equal(compute({ ...SCENARIOS.base.inputs, capacityRealization: 0 }).net, 60000);
});
test("sources referenced by events exist", () => { for (const c of CASES) for (const e of c.events) assert.ok(SOURCES[e.source_id], e.source_id); });
