import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const read = (path) => readFile(new URL('../' + path, import.meta.url), 'utf8');
const [home, header, kawi, layout, css, script, dictionary, vercel, sitemap] = await Promise.all([
  read('src/pages/index.astro'),
  read('src/components/SiteHeader.astro'),
  read('src/pages/kawi.astro'),
  read('src/layouts/Layout.astro'),
  read('src/styles/global.css'),
  read('src/scripts/main.ts'),
  read('src/data/i18n.ts'),
  read('vercel.json'),
  read('public/sitemap.xml'),
]);

const checks = [];
function check(name, assertion) {
  assertion();
  checks.push(name);
}

const keys = new Set([...dictionary.matchAll(/^\s*'([^']+)'\s*:/gm)].map((match) => match[1]));
for (const [label, source] of [['home', home], ['kawi', kawi], ['header', header]]) {
  for (const match of source.matchAll(/data-i18n="([^"]+)"/g)) {
    check(label + ' translation key: ' + match[1], () => assert.ok(keys.has(match[1]), 'Missing translation: ' + match[1]));
  }
}

check('home page has a single main landmark', () => assert.equal((home.match(/<main\b/g) || []).length, 1));
check('Kawi page has a single main landmark', () => assert.equal((kawi.match(/<main\b/g) || []).length, 1));
check('dynamic island reflects active page section and scroll percentage', () => {
  assert.ok(header.includes('id="island-status" aria-live="off"'));
  assert.ok(header.includes('id="island-panel-section"'));
  assert.ok(header.includes('id="island-panel-progress"'));
  assert.ok(!header.includes('OPEN TO COLLABORATION'));
  assert.ok(script.includes("querySelectorAll<HTMLElement>('[data-island-label]')"));
  assert.ok(script.includes('window.requestAnimationFrame'));
  assert.ok(script.includes('new IntersectionObserver'));
  assert.ok(script.includes("rootMargin: '-38% 0px -50% 0px'"));
  assert.ok(script.includes('window.addEventListener(\'scroll\', handleScroll, { passive: true })'));
  assert.ok(script.includes('Math.round((window.scrollY / maxScroll) * 100)'));
  assert.ok(script.includes('SCROLL ${progress}%'));
  assert.ok(script.includes('window.setTimeout(() => {'));
  assert.ok(script.includes('isScrolling = false;'));
  assert.ok(script.includes('syncContext(false);'));
  assert.ok(script.includes("event.key === 'Escape'"));
  assert.ok(script.includes("!toggle.parentElement?.contains(event.target)"));
  assert.ok(css.includes(".island-panel[hidden]{display:none}"));
  assert.ok(css.includes('@media(max-width:760px)'));
  assert.ok(css.includes('text-overflow:ellipsis'));
});
check('all homepage and Kawi sections expose a live island label', () => {
  for (const label of ['INTRO', 'PROJECTS', 'ABOUT', 'CAPABILITIES', 'JOURNEY', 'CONTACT']) {
    assert.ok(home.includes('data-island-label="' + label + '"'));
  }
  for (const label of ['OVERVIEW', 'TRAINING STATUS', 'SNAPSHOT', 'TIMELINE', 'NEXT STEPS', 'RESOURCES', 'CONTACT']) {
    assert.ok(kawi.includes('data-island-label="' + label + '"'));
  }
});
check('Kawi is featured only once on the homepage', () => {
  assert.equal(home.split('<h3>Kawi<span>.</span></h3>').length - 1, 1);
  assert.ok(!home.includes('Featured project, Kawi'));
});
check('home contains all primary section anchors', () => {
  for (const id of ['top', 'about', 'work', 'skills', 'journey', 'contact']) {
    assert.match(home, new RegExp('id="' + id + '"'));
  }
});
check('navigation has working section destinations', () => {
  for (const id of ['top', 'about', 'work', 'skills', 'journey', 'contact']) {
    assert.ok(header.includes("section: '" + id + "'"));
    assert.ok(header.includes("href: '/#" + id + "'"));
  }
});
check('Kawi detail route remains present', () => assert.match(kawi, /canonical="https:\/\/aryaseptian\.my\.id\/kawi"/));
check('sitemap indexes the homepage and Kawi dossier', () => {
  assert.ok(sitemap.includes('https://aryaseptian.my.id/'));
  assert.ok(sitemap.includes('https://aryaseptian.my.id/kawi'));
});
check('Kawi training status is honest about the scheduled pause', () => {
  assert.ok(dictionary.includes("'kawi.progress.status': { id: 'MENUNGGU SESI BERIKUTNYA', en: 'AWAITING NEXT SESSION' }"));
  assert.ok(/not live telemetry|bukan telemetry live/i.test(dictionary));
});
check('Kawi source repository is linked directly', () => {
  assert.ok(home.includes('https://github.com/aryasep-a/Kawi'));
  assert.ok(kawi.includes('https://github.com/aryasep-a/Kawi'));
});
check('all external new-tab links use noopener and noreferrer', () => {
  for (const [label, source] of [['home', home], ['kawi', kawi], ['header', header]]) {
    const links = [...source.matchAll(/<a\b[^>]*target="_blank"[^>]*>/g)].map((match) => match[0]);
    for (const link of links) assert.match(link, /rel="noopener noreferrer"/, label + ' link missing rel attributes: ' + link);
  }
});
check('obsolete X profile is absent', () => {
  assert.ok(!home.includes('x.com/'));
  assert.ok(!layout.includes('x.com/'));
});
check('SEO metadata and structured data are present', () => {
  for (const token of ['name="description"', 'rel="canonical"', 'property="og:title"', 'name="twitter:card"', 'application/ld+json']) {
    assert.ok(layout.includes(token), 'Missing SEO item: ' + token);
  }
});
check('accessibility primitives are present', () => {
  for (const token of ['class="skip-link"', 'aria-expanded="false"', 'aria-controls="mobile-nav"', 'aria-live="polite"', 'role="progressbar"']) {
    assert.ok(home.includes(token) || kawi.includes(token) || header.includes(token) || layout.includes(token), 'Missing accessibility item: ' + token);
  }
});
check('language preference and email copy handlers are present', () => {
  assert.ok(script.includes('initI18n()'));
  assert.ok(script.includes('navigator.clipboard'));
  assert.ok(script.includes('data-copy-email'));
});
check('responsive breakpoints and safe-area spacing are present', () => {
  assert.ok(css.includes('@media(max-width:760px)') || css.includes('@media (max-width: 760px)'));
  assert.ok(css.includes('@media(max-width:390px)') || css.includes('@media (max-width: 390px)'));
  assert.ok(css.includes('env(safe-area-inset-bottom)'));
});
check('reduced-motion support is present', () => assert.match(css, /prefers-reduced-motion\s*:\s*reduce/));
check('CSP and defensive HTTP headers are present', () => {
  const config = JSON.parse(vercel);
  const allHeaders = config.headers.flatMap((entry) => entry.headers);
  const value = (name) => allHeaders.find((entry) => entry.key.toLowerCase() === name.toLowerCase())?.value || '';
  assert.ok(value('Content-Security-Policy').includes("object-src 'none'"));
  assert.ok(value('Content-Security-Policy').includes("frame-ancestors 'none'"));
  assert.ok(value('X-Content-Type-Options').includes('nosniff'));
  assert.ok(value('Strict-Transport-Security').includes('max-age='));
  assert.ok(value('Referrer-Policy'));
});
console.log('Portfolio QA passed: ' + checks.length + ' checks.');
for (const name of checks) console.log('✓ ' + name);
