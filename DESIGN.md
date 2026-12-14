# DESIGN.md — Operator Console

## Direction
A personal operator console for an independent builder who ships AI applications, bots, backends and small-business websites. The interface should feel like a real working environment: precise, quiet, technical, experimental and legible. It is not a decorative dashboard or a generic agency template.

## Visual system
- Dark-first warm graphite: canvas `#0E0E0C`, panel `#161614`, line `#2A2A26`, primary text `#EDEAE2`, secondary text `#8F8B80`.
- One accent only: orange `#FF5B1F`. Reserve it for active links, small status indicators, a single emphasized word and the terminal cursor.
- Light mode is warm paper: canvas `#F2EEE6`, ink `#14130F`, panels derived from paper, same orange accent.
- Follow `prefers-color-scheme` on first visit; persist explicit user choice. Avoid gradients, glass, glow, decorative blobs and shadows as a default.
- Thin rules, square corners, compact tags and generous but deliberate whitespace. Use 12-column composition at wide widths and break the grid selectively.

## Typography
- Display: Bricolage Grotesque for the name and large headings.
- UI, labels, paths, indices and code: Geist Mono.
- Body: Instrument Sans.
- Italic accent: Instrument Serif, used sparingly for one or two words in large headings.
- Load through `next/font/google`, which self-hosts the selected font files in the build output. If a font cannot be fetched during build, use a metrically sensible local/system fallback and document it here.
- Fluid sizing uses `clamp()`; avoid tiny labels that become unreadable on 360px screens.

## Signature patterns
- Hero with oversized uppercase name and a terminal panel. Terminal content is factual: identity, location, real stack areas and project availability. Boot animation must finish within 1.2 seconds, be skipped after first visit, and be skipped for reduced motion.
- Command palette opened with Ctrl/Cmd+K and a visible touch-accessible button. Supports section navigation, project navigation, theme switching and copying the email. Full keyboard support and focus management are required.
- Project case files use varied editorial layouts and inline SVG architecture diagrams. Diagrams describe only the supplied/verified architecture, not invented scale or metrics.
- Status panel contains only availability, location and local Tangerang time. No uptime or user-count counters.
- Kawi appears as a single outbound link card only.
- Sambal Nusa may use one warmer food-business visual treatment, clearly labeled as a fictional sample.
- Lab tools appear as a compact log list, not large project cards.

## Layout and interaction rules
- Sections: Hero, Selected Work, Stack & Method, Services, About, Contact, Footer.
- Navigation and section numbering use mono labels. Project layouts must vary in composition.
- Use Motion for short, purposeful transitions; respect `prefers-reduced-motion`. Avoid parallax and perpetual animation except a subtle terminal cursor.
- Static content must remain visible and navigable without client JavaScript. Lazy-load optional interactive UI.
- All controls need visible focus, accessible names and keyboard operation. No icon-only social strip.
- Mobile-first at 360px; no horizontal overflow. Keep diagrams readable by allowing a bounded internal SVG viewBox, not page-level horizontal scrolling.

## Design decisions
- Framework is Next.js App Router, TypeScript and Tailwind CSS as requested. Static pages and data remain server-rendered by default.
- Content lives in typed data modules under `src/content`; i18n uses locale dictionaries with Indonesian as the default and English prepared but not required to be fully translated in this phase.
- Use `motion` only for interaction that benefits from it; CSS handles simple transitions and cursor blink.
- Use native SVG for architecture diagrams to avoid chart/diagram dependencies.
- Keep contact email visible; WhatsApp and service prices remain explicit TODOs until supplied.
- Do not add the optional Gemini Q&A widget unless core build, accessibility and performance checks are complete and a safe server-side rate limit can be implemented.
