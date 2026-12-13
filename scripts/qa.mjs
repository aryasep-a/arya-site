import assert from 'node:assert/strict';
import { readFile, access } from 'node:fs/promises';

const read = (path) => readFile(new URL('../' + path, import.meta.url), 'utf8');
const [home, header, kawi, notFound, layout, css, script, vercel, ci, astro, pkg] = await Promise.all([
  read('src/pages/index.astro'),
  read('src/components/SiteHeader.astro'),
  read('src/pages/kawi.astro'),
  read('src/pages/404.astro'),
  read('src/layouts/Layout.astro'),
  read('src/styles/global.css'),
  read('src/scripts/main.ts'),
  read('vercel.json'),
  read('.github/workflows/ci.yml'),
  read('astro.config.mjs'),
  read('package.json'),
]);

const checks = [];
const check = (name, fn) => { fn(); checks.push(name); };

check('homepage sections stay addressable', () => {
  for (const id of ['top', 'work', 'about', 'skills', 'journey', 'contact']) assert.ok(home.includes(`id="${id}"`), id);
});
check('internal routes stay on the canonical origin', () => {
  assert.ok(home.includes('href="/kawi"'));
  assert.ok(kawi.includes('canonical="https://aryaseptian.my.id/kawi"'));
  assert.ok(notFound.includes('href="/"'));
  assert.ok(!astro.includes('GITHUB_PAGES'));
});
check('header keeps language, navigation, and live status controls', () => {
  for (const marker of ['id="lang-switch"', 'id="mobile-nav"', 'id="status-hub"', 'id="status-page"', 'id="status-section"', 'id="status-percent"', 'id="status-progress"']) assert.ok(header.includes(marker), marker);
  assert.ok(header.includes('aria-expanded="false"'));
  assert.ok(script.includes("event.key === 'Escape'") || script.includes("dialog.addEventListener('close'"));
  assert.ok(script.includes('requestAnimationFrame'));
  assert.ok(script.includes("notfound: { id: 'TIDAK ADA', en: 'NOT FOUND' }"));
  assert.ok(script.includes('window.addEventListener(\'scroll\''));
});
check('email copy remains available without a public email link', () => {
  assert.ok(home.includes('data-copy-email'));
  assert.ok(script.includes('aryasep.anggara@gmail.com'));
  assert.ok(!home.includes('mailto:'));
});
check('mobile and desktop motion respects reduced-motion preferences', () => {
  assert.ok(css.includes('prefers-reduced-motion: reduce'));
  assert.ok(css.includes(':focus-visible'));
  assert.ok(css.includes('ambient-drift'));
  assert.equal((css.match(/:root \\{/g) || []).length, 1, 'single source of design tokens');
});
function lum(hex) {
  const channels = [1, 3, 5].map((index) => parseInt(hex.slice(index, index + 2), 16) / 255);
  const linear = channels.map((value) => value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4);
  return 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2];
}
function color(name) {
  const matches = [...css.matchAll(new RegExp('--' + name + ':\\s*(#[0-9a-fA-F]{6})', 'g'))];
  assert.ok(matches.length, name);
  return matches.at(-1)[1];
}
function ratio(a, b) {
  const [lighter, darker] = [lum(a), lum(b)].sort((left, right) => right - left);
  return (lighter + .05) / (darker + .05);
}
check('core text colors meet WCAG AA contrast', () => {
  const paper = color('paper');
  const ink = color('ink');
  assert.ok(ratio(ink, paper) >= 4.5);
  assert.ok(ratio(color('accent'), paper) >= 4.5);
  assert.ok(ratio(color('muted'), paper) >= 4.5);
  assert.ok(ratio(color('accent-soft'), ink) >= 4.5);
});
check('security headers remain configured', () => {
  const config = JSON.parse(vercel);
  const headers = config.headers.flatMap((entry) => entry.headers);
  const value = (name) => headers.find((header) => header.key.toLowerCase() === name.toLowerCase())?.value || '';
  assert.ok(value('Content-Security-Policy').includes("object-src 'none'"));
  assert.ok(value('X-Content-Type-Options').includes('nosniff'));
  assert.ok(value('Strict-Transport-Security').includes('max-age='));
  assert.ok(value('X-Frame-Options').includes('DENY'));
});
const pagesWorkflow = await access(new URL('../.github/workflows/github-pages-preview.yml', import.meta.url)).then(() => true, () => false);
check('GitHub Actions are SHA-pinned and Pages is not a parallel host', () => {
  const refs = [...ci.matchAll(/uses:\s*[^@\s]+@([^\s#]+)/g)].map((match) => match[1]);
  assert.ok(refs.length >= 2);
  for (const ref of refs) assert.match(ref, /^[0-9a-f]{40}$/);
  assert.equal(pagesWorkflow, false);
});
check('Astro and Vercel build settings are explicit and aligned', () => {
  assert.ok(astro.includes("site: 'https://aryaseptian.my.id'"));
  assert.equal(JSON.parse(vercel).buildCommand, 'npm run build');
  assert.equal(JSON.parse(vercel).outputDirectory, 'dist');
  assert.ok(pkg.includes('"build": "npm run test && astro build"'));
});
check('SEO metadata and structured data remain present', () => {
  assert.ok(layout.includes('https://aryaseptian.my.id'));
  assert.ok(layout.includes('application/ld+json'));
  assert.ok(layout.includes('rel="canonical"'));
});

console.log('Portfolio QA passed: ' + checks.length + ' checks.');
for (const name of checks) console.log('✓ ' + name);
