# Design direction — Arya portfolio refresh

## Product intent
A personal developer portfolio, not a blog, dashboard, SaaS shell, or one-page résumé. Visitors should understand identity, current focus, verified work, and contact paths quickly. Project depth belongs on separate pages.

## Visual system
- Original macOS/iOS-inspired language: restrained translucent macOS menu bar/window chrome on desktop; compact iOS-like floating navigation on mobile. Do not copy Apple UI assets or reproduce a literal operating system.
- Neutral silver/graphite palette with automatic light/dark color scheme. One muted slate-blue accent. No saturated orange, multi-accent gradients, or decorative color blocks.
- Clear typography hierarchy, readable line-height, consistent contrast, no clipped/overlapping text, generous spacing, short copy.
- Soft glass surfaces, fine borders, subtle depth, restrained shadows. Avoid card overload and blog/editorial styling.
- The hero shows the animated chibi companion GIF (Arya's vinyl character with the kitten) inside a rounded card. Lightweight CSS accents and scroll-driven section reveals respect reduced-motion preferences. No fake live telemetry.
- Smooth anchor scrolling, active focus states, keyboard navigation, and full reduced-motion support.

## Information architecture
- Home /: identity, concise positioning, current Kawi snapshot, exactly three selected projects, compact verified capability labels, contact.
- Project details: /work/kawi, /work/kawi-corpus, /work/portfolio. Each page contains a short summary, evidence-backed facts, technical outline, and source links.
- Legacy /kawi redirects to /work/kawi so existing links do not break.
- English home /en and English project routes remain available.
- No blog, fake activity feed, fake metrics, pricing, testimonials, invented clients, or profile photo.

## Content rules
- Kawi figures (8,406/10,000 steps, 84.06%, ~4.41B/5.24B tokens, validation loss 2.3231) are a dated 14 Dec 2026 snapshot, not live telemetry. The 100M experiment is not complete/released.
- Kawi-20M is a public baseline, not an Instruct model. kawi-tiny is a 2.15M-parameter pipeline-validation checkpoint, not a usable 100M model.
- kawi-corpus figures (11,729,405,914 train+validation tokens, 12,090,720 docs, 44.45 GB raw text) come from the dataset card checked 15 Dec 2026.
- Only Kawi, kawi-corpus, and Arya Portfolio are selected work. Historical bot/game work may appear only as concise past experience if necessary.
- Email is a copy action, never a mailto link or visible page text. Keep it out of JSON-LD and split the address inside the client copy action to reduce simple scraping. Label the social profile X/Twitter.
- No service pricing or invented performance/business metrics.

## Interaction and implementation
- Next.js App Router, TypeScript, React, custom CSS, CSS scroll-driven animations.
- Animated GIF hero companion rather than a heavy WebGL runtime; server components by default and client components only for animation/copy interactions.
- Static generation for project detail pages, route metadata, canonical URLs, sitemap and robots.
- Desktop and mobile layouts are distinct where useful, not simply scaled.
- Test responsive widths 360, 768, 1280, 1440; links, redirects, copy email, keyboard operation, reduced motion, contrast, no horizontal overflow, and no browser errors.
