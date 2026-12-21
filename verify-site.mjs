import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = file => readFileSync(join(root, file), 'utf8');
const config = read('site-config.js');
const js = read('site.js');
const html = read('index.html');
const css = read('site.css');
const readme = read('README.md');
const setup = read('SETUP-RU.txt');
const manifest = JSON.parse(read('updates/stable.json'));
const workflow = read('.github/workflows/publish-update-manifest.yml');
const generator = read('scripts/generate-update-manifest.mjs');

assert.match(config, /githubOwner:\s*"funtha"/);
assert.match(config, /githubRepo:\s*"BinderGTAV"/);
assert.match(config, /stableManifestUrl:\s*"\.\/updates\/stable\.json"/);
assert.match(js, /releases\/latest/);
assert.match(js, /validateStableManifest/);
assert.match(js, /compareAsset/);
assert.match(js, /normalizeTrustedReleaseUrl/);
assert.match(js, /Funtha_Network/);
assert.match(js, /SHA-256/);
assert.match(js, /refreshReleaseButton/);
assert.match(html, /id="setupAssetStatus"/);
assert.match(html, /id="updateAssetStatus"/);
assert.match(html, /id="manifestAssetStatus"/);
assert.match(html, /id="setupDigest"/);
assert.match(html, /id="updateDigest"/);
assert.match(html, /rel="canonical" href="https:\/\/funtha\.github\.io\/Funtha_Network\/"/);
assert.match(html, /application\/ld\+json/);
assert.match(html, /FUNTHA Network/);
assert.match(html, /src="\.\/funtha-wordmark\.png"/);
assert.match(html, /href="\.\/site\.css"/);
assert.match(html, /src="\.\/site\.js"/);
assert.match(html, /href="\.\/funtha-mark\.png"/);
assert.match(html, /id=\"ai-helper\"/);
assert.match(html, /data-i18n=\"navAIHelper\"/);
assert.match(js, /aiHelperCardText/);
assert.match(css, /\.release-integrity/);
assert.match(readme, /updates\/stable\.json/);
assert.match(setup, /updates\/stable\.json/);
assert.match(workflow, /release:[\s\S]*types: \[published\]/);
assert.match(workflow, /contents: write/);
assert.match(generator, /Binder-Windows-x64-Setup\.exe/);
assert.match(generator, /Binder-Windows-x64-Update\.exe/);
assert.match(generator, /RELEASE-MANIFEST\.json/);
assert.match(generator, /releases\/tags\/\$\{encodeURIComponent\(tagFromEvent\)\}/);
assert.match(js, /releases\/download\/\$\{tag\}\/\$\{expectedName\}/);
assert.match(workflow, /workflow_dispatch/);

assert.equal(manifest.schemaVersion, 1);
assert.equal(manifest.channel, 'stable');
assert.equal(manifest.tag, `v${manifest.version}`);
for (const [key, file] of [['setup', 'Binder-Windows-x64-Setup.exe'], ['inAppUpdate', 'Binder-Windows-x64-Update.exe'], ['releaseManifest', 'RELEASE-MANIFEST.json']]) {
  const asset = manifest.assets[key];
  assert.equal(asset.file, file);
  assert.match(asset.url, /^https:\/\/github\.com\/funtha\/BinderGTAV\/releases\/download\//);
  assert.match(asset.sha256, /^[a-f0-9]{64}$/);
  assert.ok(Number.isSafeInteger(asset.size) && asset.size > 0);
}

for (const file of ['assets/binder-logo.png', 'assets/funtha-wordmark.svg', 'funtha-wordmark.svg', 'funtha-mark.png', 'funtha-wordmark.png', 'site.css', 'site.js', 'hero-generated.webp', 'teaser-generated.webp', 'ai-brain-generated.webp', '.nojekyll', 'robots.txt', 'sitemap.xml', '.github/workflows/publish-update-manifest.yml', 'updates/stable.json']) {
  assert.ok(existsSync(join(root, file)), `Missing website asset: ${file}`);
}
assert.match(js, /applyLanguage\('en', false\)/);
assert.match(js, /const translations = \{\s*en:/);
assert.match(js, /\n    uk:/);
assert.doesNotMatch(js, /\n\s*ru:/);
console.log('PASS: stable manifest validation, GitHub release cross-checks, automatic manifest workflow, SEO, bilingual UI, and local assets.');
