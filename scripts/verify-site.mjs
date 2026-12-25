import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = file => readFileSync(join(root, file), 'utf8');
const html = read('index.html');
const css = read('site.css');
const js = read('site.js');
const config = read('site-config.js');

for (const id of ['home', 'projects', 'features', 'ai-helper', 'about', 'downloads', 'benefits', 'community', 'faq']) {
  assert.match(html, new RegExp(`id=["']${id}["']`), `Missing section ${id}`);
}
for (const href of ['#home', '#projects', '#features', '#about', '#downloads', '#faq']) {
  assert.ok(html.includes(`href="${href}"`), `Missing navigation anchor ${href}`);
  assert.match(html, new RegExp(`id=["']${href.slice(1)}["']`), `Broken navigation anchor ${href}`);
}
assert.match(html, /href="\.\/site\.css"/);
assert.match(html, /src="\.\/site-config\.js"/);
assert.match(html, /src="\.\/site\.js"/);
assert.match(html, /rel="canonical" href="https:\/\/funtha\.github\.io\/Funtha_Network\/"/);
assert.match(html, /application\/ld\+json/);
assert.match(html, /data-ua=/);
assert.match(html, /data-en=/);
assert.match(html, /id="themeToggle"/);
assert.match(html, /id="launcherDownloadButton"/);
assert.match(html, /id="launcherReleaseRetry"/);
assert.doesNotMatch(html, /data:image\/[^;]+;base64,/);
assert.match(config, /launcherOwner:\s*"funtha"/);
assert.match(config, /launcherRepo:\s*"Launcher"/);
assert.match(config, /api\.github\.com\/repos\/funtha\/Launcher\/releases\/latest/);
assert.match(js, /window\.FUNTHA_CONFIG\?\.launcherReleaseApi/);
assert.match(js, /browser_download_url/);
assert.match(js, /sha256:\[a-f0-9\]\{64\}/);
assert.match(js, /installer\.digest/);
assert.match(js, /expectedAssetPathPrefix/);
assert.match(js, /setLanguage/);
assert.match(js, /setTheme/);
assert.match(js, /animateScrollTo/);
assert.match(js, /setActiveNavigation/);
assert.match(js, /prefers-reduced-motion/);
assert.match(css, /data-theme="light"|\[data-theme="light"\]/);

for (const file of [
  'assets/brand-header-dark.png',
  'assets/brand-header-light.png',
  'assets/binder-icon.png',
  'assets/ai-helper-icon.png',
  'assets/launcher-icon.png'
]) assert.ok(existsSync(join(root, file)), `Missing asset ${file}`);

console.log('PASS: FUNTHA Network homepage structure, navigation anchors, bilingual controls, themes, release download wiring, SEO and all local assets.');
