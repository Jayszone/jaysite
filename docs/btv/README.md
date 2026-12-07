# Beyond the View

An independent product exploration of a creative intelligence studio for YouTube advertising. Not an official Google or YouTube product.

- Story page: `components/btv/BtvCaseStudy.tsx` at `/work/beyond-the-view`. The studio: `components/btv/Lab.tsx` and `Tabs.tsx` at `/work/beyond-the-view/lab`.
- Data and logic (pure TypeScript, unit tested): `lib/btv/data.ts` (reconstructed scenes, observations, archetype templates, variants, sources), `econ.ts` (campaign economics), `experiment.ts` (experiment planner).
- Run: `npm run dev`. Tests: `node --import tsx --test tests/btv/btv.test.ts`.

## What is real and what is not
- Curated demonstration: prepared observations on a reconstruction made from the author's memory. No model runs. Audience answers are templates over the reconstructed timeline.
- Live analysis: **not built.** The mode lets a user play their own video locally and add notes. The video never leaves the browser. Multimodal analysis (Gemini video understanding, FFmpeg frame extraction, schema-validated output, server-side key, upload limits, deletion) is the next step and would need an API key.
- Economics: all inputs hypothetical.
