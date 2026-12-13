import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
const read=p=>readFile(new URL('../'+p,import.meta.url),'utf8');
const [home,header,kawi,notFound,layout,css,script,vercel,ci,pages]=await Promise.all([
read('src/pages/index.astro'),read('src/components/SiteHeader.astro'),read('src/pages/kawi.astro'),read('src/pages/404.astro'),
read('src/layouts/Layout.astro'),read('src/styles/global.css'),read('src/scripts/main.ts'),read('vercel.json'),
read('.github/workflows/ci.yml'),read('.github/workflows/github-pages-preview.yml')]);
const checks=[];const check=(name,fn)=>{fn();checks.push(name);};
check('Astro preview base path is recognized',()=>{assert.ok(header.includes("const home = routePath === '/' || routePath === basePath;"));});
check('Kawi section links preserve anchor hashes',()=>{assert.ok(header.includes("BASE + value.slice(1)"));assert.ok(!header.includes("BASE + value.slice(2)"));});
check('homepage and 404 internal links respect BASE_URL',()=>{assert.ok(home.includes('href={BASE + "kawi"}'));assert.ok(!home.includes('href="/kawi"'));assert.ok(notFound.includes('href={BASE}'));assert.ok(!notFound.includes('href="/"'));});
check('brand and Dynamic Island are centered together',()=>{assert.ok(header.includes('class="toolbar-brand"'));assert.ok(header.indexOf('class="toolbar-brand"')<header.indexOf('id="island-toggle"'));});
check('Dynamic Island has deterministic scroll state',()=>{for(const x of ['const active=():HTMLElement','window.requestAnimationFrame','SCROLL ${percent}%','window.setTimeout(()=>'])assert.ok(script.includes(x));const islandLogic=script.slice(script.indexOf('function initStatusHub'),script.indexOf('function initReveal'));
assert.ok(!islandLogic.includes('new IntersectionObserver'));});
check('preview omits production sitemap discovery',()=>{assert.ok(layout.includes('{!isPreviewBuild && <link rel="sitemap"'));});
check('reduced motion and keyboard focus support remain',()=>{assert.ok(css.includes('prefers-reduced-motion:reduce'));assert.ok(css.includes(':focus-visible'));assert.ok(script.includes("event.key==='Escape'"));});
function lum(h){const c=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4);return .2126*c[0]+.7152*c[1]+.0722*c[2];}
function color(n){const m=css.match(new RegExp('--'+n+':\\s*(#[0-9a-fA-F]{6})'));assert.ok(m);return m[1];}
function ratio(a,b){const [x,y]=[lum(a),lum(b)].sort((p,q)=>q-p);return(x+.05)/(y+.05);}
check('muted/faint colors meet WCAG AA 4.5:1',()=>{const bg=color('canvas');assert.ok(ratio(color('muted'),bg)>=4.5);assert.ok(ratio(color('faint'),bg)>=4.5);});
check('security headers remain configured',()=>{const cfg=JSON.parse(vercel),h=cfg.headers.flatMap(x=>x.headers),v=n=>h.find(x=>x.key.toLowerCase()===n.toLowerCase())?.value||'';assert.ok(v('Content-Security-Policy').includes("object-src 'none'"));assert.ok(v('X-Content-Type-Options').includes('nosniff'));assert.ok(v('Strict-Transport-Security').includes('max-age='));});
check('GitHub Actions actions are pinned to immutable SHAs',()=>{for(const wf of [ci,pages]){const refs=[...wf.matchAll(/^\s*(?:-\s*)?uses:\s*[^@]+@([^\s#]+)/gm)].map(m=>m[1]);assert.ok(refs.length);for(const ref of refs)assert.match(ref,/^[0-9a-f]{40}$/);}});
check('Kawi canonical and section anchors remain present',()=>{assert.match(kawi,/canonical="https:\/\/aryaseptian\.my\.id\/kawi"/);for(const id of ['top','work','about','skills','journey','contact'])assert.ok(home.includes('id="'+id+'"'));});
console.log('Portfolio QA passed: '+checks.length+' checks.');for(const c of checks)console.log('✓ '+c);
