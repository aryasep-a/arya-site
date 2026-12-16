# Portfolio Content Architecture Audit

## Intent
Make each page answer one clear question. Home introduces Arya and points visitors to selected work. Profile explains Arya's personal learning journey and current interests. Project detail pages hold the technical and documentary depth of each project.

## Why this change
The current Profile page repeats a full Kawi case study: model explanation, analogy, tokenizer, training steps, corpus statistics, progress snapshot, limitations, next steps and source links. The Kawi and kawi-corpus detail pages currently hold much less detail than the Profile page. This reverses the intended information hierarchy and makes the personal page feel like project documentation.

## Goals
- Keep Profile about the person: background, timeline, past experience, current focus and working approach.
- Mention Kawi on Profile only as a concise current project reference with a link to its case study.
- Move model architecture, tokenizer, training pipeline, dated training progress, checkpoint distinctions, evaluation caveats and unfinished work to /work/kawi.
- Move corpus purpose, upstream source groups, dataset composition/statistics, preprocessing, deduplication, decontamination, FIM, tokenization, shard format, provenance and licensing caveats to /work/kawi-corpus.
- Keep Home concise and preserve its short Kawi snapshot as a dated high-level status, not technical documentation.
- Keep Indonesian and English pages aligned.
- Preserve selected project routes, links, navigation, SEO metadata and truthful project status.
- Add regression tests that enforce content ownership across routes.

## Non-goals
- No new visual redesign or new project cards.
- No deployment in this change.
- No claims that the 100M Kawi experiment is complete or publicly released.
- No claim that Kawi-20M or kawi-tiny is the active 100M checkpoint.
- No invented dataset breakdown, benchmark, user, revenue or performance figures.

## Content ownership
- Home: identity, concise role statement, short profile preview, selected projects, high-level dated Kawi snapshot, contact.
- Profile: biography, learning timeline, historical experience, current interests and a short Kawi mention/link. No model tutorial, training metrics, corpus numbers or model-release status details.
- Kawi case study: purpose, from-scratch implementation, architecture, tokenizer, data/training pipeline, dated 14 Dec 2026 snapshot, checkpoint status, evaluation methodology and limitations.
- kawi-corpus case study: dataset scope and purpose, 12 primary parts, train+validation totals, upstream source families, processing pipeline, FIM handling, uint16 shard/tokenizer artifacts, provenance and license caveats.
- Portfolio case study: site goals, stack, architecture, navigation, accessibility, responsive behavior, SEO and deployment workflow.

## Source-of-truth constraints
- The latest documented 100M training snapshot is dated 14 Dec 2026: 8,406/10,000 steps (84.06%), approximately 4.41B/5.24B tokens and validation loss 2.3231. Label it as a historical snapshot, not live telemetry.
- The training session stopped normally at its time budget after weekly Kaggle GPU quota exhaustion; do not describe it as a crash.
- 100M training is not verified complete and there is no confirmed public 100M release.
- Kawi-20M is a public 21.7M-parameter baseline; kawi-tiny is a 2,146,624-parameter pipeline-validation checkpoint, not the main model.
- The public corpus card reports 11,729,405,914 train+validation tokens, 12,090,720 documents, 44.45 GB raw text and 12 primary parts.
- Two FIM-0 ablation-control parts (pynf-p00 and codenf-p00, approximately 2.4B tokens) are for reproducibility and are not part of the 100M pretraining mix.
- Corpus compilation license is ODC-By 1.0, while some upstream sources carry additional attribution, share-alike or gated-source terms.
- Historical bots and Roblox tools remain biography only, not active selected projects.

## Approaches considered
1. Keep the current profile layout and shorten only the Kawi copy. Rejected because it still assigns project documentation to the wrong page.
2. Move the existing Kawi blocks wholesale into project pages. Rejected because the corpus page needs its own distinct dataset narrative and the Kawi page needs model/training context, not duplicated generic text.
3. Enforce page ownership in the content model and tests, then write distinct Kawi and corpus case-study sections. Chosen because it fixes the information architecture and prevents regressions.

## Implementation decisions
- Keep the existing Next.js App Router, TypeScript, content modules and CSS design system.
- Keep shared profile biography in src/content/profile.ts; replace the large Kawi documentation object with a short current-focus entry.
- Extend src/content/projects.ts with localized, structured case-study sections and render them through ProjectDetail.
- Add Playwright assertions that Kawi technical detail and corpus statistics appear on their own routes and do not leak into Profile.
- Keep the home snapshot as a concise, dated summary.
- No deployment until CI and route-level checks are green.
