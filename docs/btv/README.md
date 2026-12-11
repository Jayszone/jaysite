# Views That Don’t Sell

An independent product exploration of a creative intelligence studio for YouTube advertising. Not an official Google or YouTube product.

- Story page (five sections: Tension, What went wrong, Bigger problem, AdTube, Taking it forward): `components/btv/BtvCaseStudy.tsx` at `/work/beyond-the-view`. AdTube concept interface: `AdTubeHero.tsx`; guided demo: `Guided.tsx` and `Stages.tsx`. Research and strategy notes at `/work/beyond-the-view/notes`. The studio (Brief → Create → Understand → Improve → Test): `Studio.tsx` and `Create.tsx` at `/work/beyond-the-view/studio`.
- Data and logic (pure TypeScript, unit tested): `lib/btv/data.ts` (reconstructed scenes, observations, archetype templates, variants, sources), `create.ts` (template-based brief, script and storyboard drafting, flags health wording; not a model), `econ.ts` (campaign economics), `experiment.ts` (experiment planner).
- Run: `npm run dev`. Tests: `node --import tsx --test tests/btv/btv.test.ts`.

## What is real and what is not
- Curated demonstration: prepared observations on a reconstruction made from the author's memory. No model runs. Audience answers are templates over the reconstructed timeline.
- Live analysis: **not built.** The mode lets a user play their own video locally and add notes. The video never leaves the browser. Multimodal analysis (Gemini video understanding, FFmpeg frame extraction, schema-validated output, server-side key, upload limits, deletion) is the next step and would need an API key.
- Economics: all inputs hypothetical.

## Imagery
All frames are original SVG illustrations in `components/btv/Art.tsx` (faceless silhouettes, no real people or brands). They are representative, not stills from any ad. To use photographic frames you have rights to, replace the SVG for a scene with an `<img>` in `Art.tsx`.
