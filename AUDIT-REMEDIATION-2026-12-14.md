# Portfolio audit and remediation report

Date: 14 December 2026  
Repository: `aryasep-a/arya-site`  
Branch: `redesign/arya-ios-macos-v3`  
Base commit: `ee05d232464d13912c3a963259c5e2d533041b8a`

## Method

Reviewed Astro pages/layouts, components, TypeScript browser logic, CSS, API handler, Vercel configuration, QA script, README, and GitHub Actions. Inspected the actual GitHub Pages artifact from workflow run 3 to verify generated URLs. Production was not modified or deployed.

## Verified findings and remediation

| # | Area | Verified evidence | Remediation |
|---|---|---|---|
| 1 | Preview route detection | Built homepage was marked `data-page="kawi"`; route detection only compared pathname with `/`. | Recognize the configured Astro base path. |
| 2 | Kawi navigation | Generated links pointed to `/arya-site/work`, `/arya-site/about`, etc., dropping the hash and missing homepage anchors. | Preserve the `#` when adding the base path. |
| 3 | Homepage Kawi link | Built homepage included root-absolute `/kawi`, escaping the preview base path. | Use `BASE_URL`. |
| 4 | 404 return link | Built 404 page linked to `/`, escaping the preview base path. | Use `BASE_URL`. |
| 5 | Color contrast | `#989898` on `#f1f1ef` measured 2.55:1; `#747474` measured 4.13:1. Both fail WCAG AA 4.5:1 for normal text. | Darken tokens and test computed contrast in QA. |
| 6 | Mobile legibility | Intro metadata and baseline text dropped to 5–6 CSS px. | Raise key mobile labels to 8 CSS px. |
| 7 | Dynamic Island | Section tracking and scroll percentage used separate update paths. | Use one animation-frame-throttled geometry calculation for both states. |
| 8 | QA | Previous QA did not catch generated base-path links or calculate contrast. | Add routing, Dynamic Island, contrast, and immutable Actions checks. |
| 9 | GitHub Actions | Mutable major tags were used for some Actions. | Pin official Actions to verified full SHAs and restrict CI permissions. |
| 10 | Workflow duplication | Astro check and QA ran again inside build after separate workflow steps. | Run the build gate once. |
| 11 | Documentation | README described older UI/features and did not match current Astro structure. | Rewrite README for the current stack and deployment flow. |
| 12 | Preview SEO | Preview pages were noindex but still linked a production sitemap. | Omit sitemap discovery on preview builds. |

## Preserved

- Production Vercel configuration and domain were not changed.
- Existing `api/contrib.js` and environment-only `GH_TOKEN` were retained.
- Existing CSP, HSTS, MIME-sniffing, referrer, and permissions headers were retained.
- External new-tab links keep `noopener noreferrer`.
- Reduced-motion support, keyboard focus styling, native dialog navigation, and project content remain.

## References

- Astro base and BASE_URL: https://docs.astro.build/en/reference/configuration-reference/#base
- Astro environment variables: https://docs.astro.build/en/guides/environment-variables/
- WCAG 2.1 contrast minimum: https://www.w3.org/WAI/WCAG21/Understanding/contrast-minimum.html
- GitHub Actions SHA pinning: https://docs.github.com/en/actions/reference/security/secure-use
- OWASP HTTP headers: https://cheatsheetseries.owasp.org/cheatsheets/HTTP_Headers_Cheat_Sheet.html
- MDN dialog API: https://developer.mozilla.org/en-US/docs/Web/API/HTMLDialogElement/showModal

## Verification

The pre-remediation Astro check, QA, production build, and GitHub Pages deployment passed. The Vercel check reported a build-rate-limit failure, an external platform/account limit. This report is not closed until the remediation CI and Pages preview pass. Production deployment and final real-device visual review are excluded.
