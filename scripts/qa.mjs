import assert from 'node:assert/strict';
import { readFile, access } from 'node:fs/promises';

const read = (path) => readFile(new URL('../' + path, import.meta.url), 'utf8');
const [home, header, kawi, notFound, layout, css, script, vercel, ci, astro] = await Promise.all([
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
]);

const checks = [];
const check = (name, fn) => {
  fn();
  checks.push(name);
};

check('homepage sections stay addressable', () => {
  for (const id of ['top', 'work', 'about', 'skills', 'journey', 'contact']) {
    assert.ok(home.includes(`id="${id}"`));
  }
});

check('internal routes are root-relative', () => {
  assert.ok(home.includes('href="/kawi"'));
  assert.ok(kawi.includes('canonical="https://aryaseptian.my.id/kawi"'));
  assert.ok(notFound.includes('href="/"'));
  assert.ok(!astro.includes('GITHUB_PAGES'));
});

check('navigation, language, and copy controls remain', () => {
  assert.ok(header.includes('id="lang-switch"'));
  assert.ok(header.includes('id="mobile-nav"'));
  assert.ok(script.includes("event.key === 'Escape'"));
  assert.ok(script.includes('aryasep.anggara@gmail.com'));
  assert.ok(css.includes('prefers-reduced-motion: reduce'));
  assert.ok(css.includes(':focus-visible'));
});

function lum(hex) {
  const channels = [1, 3, 5].map((index) => parseInt(hex.slice(index, index + 2), 16) / 255);
  const linear = channels.map((value) => (value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4));
  return 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2];
}
function color(name) {
  const match = css.match(new RegExp('--' + name + ':\\s*(#[0-9a-fA-F]{6})'));
  assert.ok(match, name);
  return match[1];
}
function ratio(a, b) {
  const [lighter, darker] = [lum(a), lum(b)].sort((left, right) => right - left);
  return (lighter + 0.05) / (darker + 0.05);
}

check('text colors meet WCAG AA 4.5:1', () => {
  const paper = color('paper');
  const ink = color('ink');
  assert.ok(ratio(ink, paper) >= 4.5);
  assert.ok(ratio(color('moss'), paper) >= 4.5);
  assert.ok(ratio(color('muted'), paper) >= 4.5);
  assert.ok(ratio(color('moss-lite'), ink) >= 4.5);
  assert.ok(ratio(paper, ink) >= 4.5);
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

check('GitHub Actions are pinned and Pages is not a second host', () => {
  const refs = [...ci.matchAll(/uses:\s*[^@\s]+@([^\s#]+)/g)].map((match) => match[1]);
  assert.ok(refs.length >= 2);
  for (const ref of refs) assert.match(ref, /^[0-9a-f]{40}$/);
  assert.equal(pagesWorkflow, false);
});

check('document shell keeps canonical metadata', () => {
  assert.ok(layout.includes('https://aryaseptian.my.id'));
  assert.ok(layout.includes('application/ld+json'));
  assert.ok(layout.includes('rel="canonical"'));
});

console.log('Portfolio QA passed: ' + checks.length + ' checks.');
for (const name of checks) console.log('✓ ' + name);
