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
const sitemap = read('sitemap.xml');
const robots = read('robots.txt');
const googleVerification = read('google46d3762925551069.html').trim();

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
assert.equal([...html.matchAll(/<title\b/gi)].length, 1, 'Expected exactly one title element');
assert.equal([...html.matchAll(/<meta\s+name="description"/gi)].length, 1, 'Expected exactly one meta description');
assert.equal([...html.matchAll(/<link\s+rel="canonical"/gi)].length, 1, 'Expected exactly one canonical link');
for (const selector of [
  /<meta\s+property="og:type"/g,
  /<meta\s+property="og:site_name"/g,
  /<meta\s+property="og:url"/g,
  /<meta\s+property="og:locale"/g,
  /<meta\s+property="og:locale:alternate"/g,
  /<meta\s+property="og:title"/g,
  /<meta\s+property="og:description"/g,
  /<meta\s+property="og:image"/g,
  /<meta\s+name="twitter:card"/g,
  /<meta\s+name="twitter:title"/g,
  /<meta\s+name="twitter:description"/g,
  /<meta\s+name="twitter:image"/g
]) assert.equal([...html.matchAll(selector)].length, 1, `Expected one tag matching ${selector}`);
assert.match(html, /<title>FUNTHA Network — Launcher, BinderGTAV та AI Helper<\/title>/);
assert.match(html, /<meta name="description" content="FUNTHA Network — ігрова платформа з FUNTHA Launcher, BinderGTAV та AI Helper для GTA V Legacy, Enhanced і RAGE MP\."/);
assert.match(html, /property="og:locale" content="uk_UA"/);
assert.match(html, /property="og:locale:alternate" content="en_US"/);
assert.match(html, /rel="icon" type="image\/png" href="\.\/assets\/launcher-icon\.png"/);
assert.match(html, /rel="apple-touch-icon" href="\.\/assets\/launcher-icon\.png" sizes="512x512"/);
const jsonLdMatch = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
assert.ok(jsonLdMatch, 'Missing JSON-LD');
const jsonLd = JSON.parse(jsonLdMatch[1]);
assert.ok(jsonLd['@graph'].some(item => item['@type'] === 'WebSite'));
assert.ok(jsonLd['@graph'].some(item => item['@type'] === 'Organization'));
for (const name of ['FUNTHA Network Launcher', 'BinderGTAV', 'AI Helper']) {
  assert.ok(jsonLd['@graph'].some(item => item['@type'] === 'SoftwareApplication' && item.name === name), `Missing SoftwareApplication ${name}`);
}
const aiHelperSchema = jsonLd['@graph'].find(item => item['@type'] === 'SoftwareApplication' && item.name === 'AI Helper');
assert.equal(aiHelperSchema.creativeWorkStatus, 'In development');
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
assert.match(js, /FUNTHA Network — Gaming Platform \| Launcher, BinderGTAV & AI Helper/);
assert.match(js, /FUNTHA Network is a gaming platform featuring FUNTHA Launcher, BinderGTAV and AI Helper for GTA V Legacy, Enhanced and RAGE MP\./);
assert.match(js, /description\.content = pageDescription\[currentLanguage\]/);
assert.match(js, /ogTitle\.content = pageTitle\[currentLanguage\]/);
assert.match(js, /ogDescription\.content = pageDescription\[currentLanguage\]/);
assert.match(js, /twitterTitle\.content = pageTitle\[currentLanguage\]/);
assert.match(js, /twitterDescription\.content = pageDescription\[currentLanguage\]/);
assert.match(js, /button\.addEventListener\('click', \(\) => setLanguage\(button\.dataset\.lang\)\)/);
assert.match(js, /localStorage\.setItem\('funtha-language', currentLanguage\)/);
assert.match(js, /setTheme/);
assert.match(js, /animateScrollTo/);
assert.match(js, /setActiveNavigation/);
assert.match(js, /prefers-reduced-motion/);
assert.match(css, /data-theme="light"|\[data-theme="light"\]/);
assert.match(sitemap, /<\?xml version="1\.0" encoding="UTF-8"\?>/);
assert.match(sitemap, /xmlns="http:\/\/www\.sitemaps\.org\/schemas\/sitemap\/0\.9"/);
assert.deepEqual([...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(match => match[1]), ['https://funtha.github.io/Funtha_Network/']);
assert.match(robots, /^User-agent: \*\s+Allow: \/\s+\s+Sitemap: https:\/\/funtha\.github\.io\/Funtha_Network\/sitemap\.xml\s*$/);
assert.equal(googleVerification, 'google-site-verification: google46d3762925551069.html');

for (const file of [
  'assets/brand-header-dark.png',
  'assets/brand-header-light.png',
  'assets/binder-icon.png',
  'assets/ai-helper-icon.png',
  'assets/launcher-icon.png'
]) assert.ok(existsSync(join(root, file)), `Missing asset ${file}`);
for (const asset of ['funtha-wordmark.png', 'assets/launcher-icon.png']) {
  assert.ok(existsSync(join(root, asset)), `Missing SEO image ${asset}`);
}

console.log('PASS: homepage structure, navigation, UA/EN controls, themes, release download wiring, SEO metadata, JSON-LD, sitemap, robots.txt and local assets.');
