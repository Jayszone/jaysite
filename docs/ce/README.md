# Clinical Evidence Intelligence

An independent portfolio experiment. Synthetic data only. Not affiliated with Optum or OpenAI. No clinical validation, no deployment, no measured savings.

## Where things are
- Pages: `app/work/clinical-evidence-intelligence/` (overview via `components/ce/ClinicalCaseStudy.tsx`, plus `/workspace`, `/evaluation`, `/methodology`)
- Engine (pure TypeScript, no model call): `lib/ce/engine.ts`; fixtures in `lib/ce/data.ts`; types in `lib/ce/types.ts`; ROI math in `lib/ce/roi.ts`
- Evaluation: gold labels `evals/ce/gold.ts`, runner `scripts/ce-eval.ts`, output `evals/ce/results/latest.json`
- Tests: `tests/ce/engine.test.ts`

## Run
```
npm install
npm run dev            # http://localhost:3000/work/clinical-evidence-intelligence
npm run test:ce        # 12 unit tests
npm run eval:ce        # rewrites evals/ce/results/latest.json
```
No API key is needed. There is no live model mode in this build.

## Demo script
1. Overview: scrub the four moments in the hospital cutaway. Each links into the workspace in that state.
2. Workspace, SYN-001, Day 1: C3 (expected duration) is insufficient. Nothing later has leaked in.
3. Day 2: C3 becomes supported by the progress note. C4 (oxygen) is conflicting, and the ED note amendment appears next to the original.
4. Open any citation: the exact quote is highlighted in the original source.
5. Day 3: the clarification is cited but the conflict stays flagged. Pick an action and give a rationale. It lands in the audit log.
6. Try SYN-004 and SYN-005: the assessment abstains and says why. Try the assistant: ask it to diagnose and it declines.
