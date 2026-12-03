# Assumptions and defaults
- Lives inside the existing Next.js portfolio, not a separate FastAPI service. The engine is typed server-side-capable TypeScript; reason: no extra infrastructure and one deploy.
- The assessor is a deterministic rule engine labeled “Scripted simulation”. No model call, no OPENAI_API_KEY, no model identifier. Live mode is unbuilt.
- Policy text is a synthetic fixture with simplified criteria. Not CMS, InterQual or MCG content.
- Six hand-authored cases; the 100-case benchmark is planned and not run. Gold labels were written by the same author as the engine, so fixture scores are expected to be perfect and show little.
- Audit log and review actions are held in browser session storage and reset with the demo.
- The ROI inputs are the brief's base case plus two invented scenarios, all illustrative. Capacity value is shown separately from cash.
- No FHIR or payer integration; interface contracts are described, not built.
- Not built: the REST API suggested in the brief, Postgres/pgvector, embeddings, stale-analysis and failed-analysis UI states, streaming chat.
