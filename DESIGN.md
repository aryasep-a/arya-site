# DESIGN.md — Operator Console

## Direction
A personal operator console for an independent builder who ships AI applications, bots, backends and small-business websites. The interface should feel like a real working environment: precise, quiet, technical, experimental and legible. It is not a decorative dashboard or a generic agency template.

## Visual system
- Dark-first warm graphite: canvas `#0E0E0C`, panel `#161614`, line `#2A2A26`, primary text `#EDEAE2`, secondary text `#8F8B80`.
- One accent only: orange `#FF5B1F`. Reserve it for active links, small status indicators, a single emphasized word and the terminal cursor.
- Light mode is warm paper: canvas `#F2EEE6`, ink `#14130F`, panels derived from paper, same orange accent.
- For readable small accent text in light mode, `--accent-text` uses a darker shade of the same orange hue (`#A83A12`). The accent itself remains `#FF5B1F` for markers, borders and decorative details. This is a contrast adjustment, not a second accent color.
- Follow `prefers-color-scheme` on first visit; persist explicit user choice. Avoid gradients, glass, glow, decorative blobs and shadows as a default.
- Thin rules, square corners, compact tags and deliberate whitespace. Use a 12-column composition at wide widths and break the grid selectively.

## Typography
- Display: Bricolage Grotesque for the name and large headings.
- UI, labels, paths, indices and code: Geist Mono.
- Body: Instrument Sans.
- Italic accent: Instrument Serif, used sparingly for one or two words in large headings.
- Fonts load through `next/font/google`, which self-hosts selected font files in the build output. Only display and body fonts are preloaded; mono and serif load when needed.
- Fluid sizing uses `clamp()`; avoid tiny labels that become unreadable on 360px screens.

## Signature patterns
- Hero with oversized uppercase name and a terminal panel. Terminal content is factual: identity, location, real stack areas and project availability. Terminal text is server-rendered and typed with CSS, so reduced-motion users see complete lines without animation.
- Boot sequence is a compact, non-blocking status toast. It finishes within 420 ms, is skipped after first visit and is skipped for reduced motion.
- Command palette opens with Ctrl/Cmd+K and a visible touch-accessible button. It supports section/project navigation, theme switching and copying the email. Native dialog provides focus containment; arrow keys and Enter operate results.
- Project case files use varied editorial layouts and inline SVG architecture diagrams. Diagrams describe only the supplied components, not invented scale or metrics.
- Status panel contains availability, location and local Tangerang time. No uptime or user-count counters.
- Kawi appears as a single outbound-link card only.
- Sambal Nusa uses one warmer food-business visual treatment and is clearly labeled as a fictional sample.
- Lab tools appear as a compact log list, not large project cards.

## Layout and interaction rules
- Sections: Hero, Selected Work, Stack & Method, Services, About, Contact, Footer.
- Navigation and section numbering use mono labels. Project layouts vary in composition.
- Motion handles short reveal transitions through lazy-loaded animation features; CSS handles simple transitions and cursor blink. Respect `prefers-reduced-motion`; no parallax.
- Static content remains visible without client JavaScript. Only interactive controls are client components.
- All controls have visible focus, accessible names and keyboard operation. No icon-only social strip.
- Mobile-first at 360px; no horizontal overflow. SVG diagrams scale to their container.

## Performance decision
- The page is a single, static-first portfolio with a small global stylesheet. Next.js experimental `inlineCss` is enabled to avoid an extra render-blocking CSS request on first visit. This is a deliberate trade-off: the CSS is inlined into HTML rather than cached as a separate stylesheet. Recheck this flag when upgrading Next.js because it is experimental.
- CI runs Lighthouse in mobile mode and gates all four categories at 95+, with LCP below 2 seconds. Keep the measured report in the CI log; do not replace real measurements with estimates.

## Other decisions
- Framework: Next.js App Router, TypeScript, Tailwind CSS and Motion.
- Content lives in typed modules under `src/content`; Indonesian is the default, with English dictionary structure prepared.
- Native SVG avoids adding a chart/diagram dependency.
- Contact priority is Telegram, then email, followed by verified public profiles. WhatsApp is intentionally omitted. Service prices remain TODO until supplied.
- Project statuses and links that could not be verified are explicitly labeled. The NEXORA AI URL is owner-supplied; repository links for VelonUbot, Lauca and website-ai remain unverified.
- No Gemini Q&A widget in this release. Core portfolio performance, security and QA take priority.
