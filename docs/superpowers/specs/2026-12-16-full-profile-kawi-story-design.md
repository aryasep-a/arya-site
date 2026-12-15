# Full Profile & Kawi Story Page Design

## Intent
The home page is a quick introduction, not the full biography. Visitors who do not know software engineering should be able to understand who Arya is, how his path developed, what Kawi is, what has actually been built, and what remains unfinished.

## Experience
- Home Profile preview stays compact (two short paragraphs, key facts) and links to a dedicated /profile page.
- The profile page is a readable narrative with a plain-language TL;DR at the top, then a personal journey timeline, the kinds of things Arya has built, a plain-language Kawi explainer, a transparent progress snapshot, limitations and next steps, and source links.
- Provide complete Indonesian and English routes: /profile and /en/profile.
- Existing project detail pages remain the deeper technical case studies; the profile page explains the story and context without duplicating the entire technical dossier.

## Narrative content and factual boundaries
- Journey: 2020 HTML/CSS beginnings; JavaScript practice; 2022–2023 Python/Telegram bot work; 2023 onward automation/Go learning; 2024–2025 databases, VPS and Lua/Luau/Roblox tools; 2025 study of model concepts; 2026 hands-on Kawi work.
- Historical bots and Roblox tools are presented as past experience, not currently maintained active projects or public case studies.
- Kawi is a bilingual Indonesian-English decoder-only language-model experiment built from scratch in PyTorch, without pretrained weights or distillation.
- Explain simply: corpus is the reading material, tokenizer breaks text into reusable pieces, model learns patterns during pretraining, evaluation checks how well it learned.
- Kawi's own training corpus is public as kawi-corpus: 11,729,405,914 train+validation tokens, 12,090,720 documents, 44.45 GB raw text, 12 primary parts. Make clear this is dataset scale, not tokens already learned by the model.
- Latest documented 100M training snapshot is 14 Dec 2026: 8,406/10,000 steps (84.06%), about 4.41B/5.24B tokens processed, validation loss 2.3231. Clearly label as dated report, not live telemetry.
- Explain that the 100M training session stopped normally at its time budget after the weekly Kaggle GPU quota ran out; it was not a model crash. The next session was planned after quota reset on 20 Dec 2026.
- The public 21.7M Kawi-20M is an earlier baseline, and kawi-tiny (2.1M parameters) is only a pipeline validation checkpoint; neither is the active 100M checkpoint.
- Do not claim 100M training complete, public 100M release, completed SFT/instruct training, or a production-ready chat assistant. State current limitations and roadmap clearly.
- Avoid claims of revenue, users, uptime, professional tenure, or expert proficiency.

## Visual structure
1. Breadcrumb/back-to-home.
2. Page title and a warm first-person introduction.
3. TL;DR panel: who I am, what I build, what I am focused on.
4. Timeline with short chapters, each with year, plain-language story, and tools as secondary metadata.
5. "What I have built" cards: web, bots/backend (historical), game tools (historical), AI/LLM (current), with active/historical labels.
6. Kawi explainer: everyday analogy and simple five-step flow (collect/clean text → split into tokens → train model → test → improve).
7. Progress snapshot, limits, and next milestones.
8. Sources and relevant project links.

## Approaches
1. Dedicated editorial profile route with structured content data (chosen): easiest to read, share, localize, and maintain; separates personal story from technical project detail.
2. Expand the home page into a long biography: rejected because it recreates the crowded landing page the owner wants to avoid.
3. Embed the story inside Kawi project details only: rejected because it leaves the broader personal journey hidden and makes the Kawi project the only way to understand the person.

## Constraints
- Keep Next.js App Router, React, TypeScript, CSS design system, and existing bilingual route convention.
- No new dependencies.
- Preserve existing project cards, detail URLs, and the Home Profile summary.
- Add direct links from home preview to /profile and from profile to Kawi/corpus case studies.
- All dates and progress numbers must be visibly qualified as historical snapshots.
- Mobile reading layout must avoid dense text walls and horizontal overflow.
