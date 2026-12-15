# Profile, Skills Marquee & Mobile Navigation Design

## Intent
Give visitors a clear understanding of Arya before they reach the selected projects. The hero already contains a project CTA, so the Profile section belongs immediately after the hero and before Projects.

## Goals
- Add a concise bilingual profile describing Arya as an independent developer from Tangerang, building things through practical projects since 2020.
- Bring forward verified historical experience: websites, Python bots/backend, Lua game tools, and current web/LLM/data work.
- Place a seamless right-to-left skills marquee directly below the profile.
- Improve mobile bottom navigation with recognizable inline SVG icons, clear separators, a visible active state, comfortable touch targets, and scroll-aware selection.
- Preserve current project cards, detail routes, visual system, language routes, accessibility and responsive behavior.

## Non-goals
- No project content rewrite or new project pages.
- No new dependencies or icon package.
- No production deployment or changes to production settings.
- No claims of expert-level proficiency; the marquee lists technologies and areas used in projects.

## Layout
Hero → Profile → Skills marquee → Projects → Contact.

Profile uses a compact editorial layout: section index and heading, short first-person bio, and factual metadata (Independent Developer, Since 2020, Tangerang, Open to Work). The marquee follows immediately beneath as a separate horizontal band, with duplicated content for a seamless loop.

The current Capabilities section is removed rather than duplicated. Verified current tools are retained in the ticker (Next.js, React, TypeScript, CSS, Python, PyTorch, Transformers, BPE Tokenizer, ONNX, data curation, tokenization, Playwright, SEO); historical Lua, HTML, JavaScript, MongoDB, PostgreSQL and VPS are included only where grounded by prior portfolio history.

## Mobile navigation
Keep the fixed bottom dock. Replace text glyphs with small inline SVG icons for Home, Work, Profile, and Contact. Add vertical separators between destinations, a contained active pill/background, clear pressed/focus feedback, and aria-current/accessible labels. Active destination follows scroll position with a sensible Home default. Respect safe-area insets and reduced motion. Desktop navigation gains a Profile anchor.

## Approaches
1. CSS-only marquee and small client-side IntersectionObserver navigation (chosen): no dependency, low runtime cost, accessible fallback and easy to maintain.
2. JavaScript animation plus scroll listeners: more moving parts and unnecessary for a continuous ticker.
3. External carousel/marquee library: adds dependency and bundle cost without meaningful value.

## Constraints and acceptance
- Both ID and EN copy must be complete.
- Section order must be asserted by tests: Profile precedes Work.
- Marquee must have an accessible label, duplicated decorative loop content hidden from assistive technology, and pause on hover/focus; reduced-motion disables continuous motion.
- Mobile dock must show four destinations and active state; links must resolve to real section IDs.
- No horizontal overflow at 360px and 390px.
- Keep all existing project facts and detail URLs intact.