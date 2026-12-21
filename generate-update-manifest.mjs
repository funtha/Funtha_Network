import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const owner = process.env.GITHUB_REPOSITORY?.split('/')[0] || 'funtha';
const repo = process.env.GITHUB_REPOSITORY?.split('/')[1] || 'BinderGTAV';
const eventPath = process.env.GITHUB_EVENT_PATH;
const token = process.env.GITHUB_TOKEN;

async function getRelease() {
  let tagFromEvent = '';
  if (eventPath) {
    try {
      const event = JSON.parse(readFileSync(eventPath, 'utf8'));
      tagFromEvent = String(event.release?.tag_name || '').trim();
    } catch { /* workflow_dispatch uses the latest-release API fallback below */ }
  }
  // Always fetch the full REST representation: the release webhook payload may not
  // contain the `digest` field used to verify every published asset.
  const endpoint = tagFromEvent
    ? `https://api.github.com/repos/${owner}/${repo}/releases/tags/${encodeURIComponent(tagFromEvent)}`
    : `https://api.github.com/repos/${owner}/${repo}/releases/latest`;
  const response = await fetch(endpoint, {
    headers: { Accept: 'application/vnd.github+json', 'User-Agent': 'Binder-update-channel', ...(token ? { Authorization: `Bearer ${token}` } : {}) }
  });
  if (!response.ok) throw new Error(`GitHub release lookup failed: HTTP ${response.status}`);
  return response.json();
}

const release = await getRelease();
if (release.draft || release.prerelease) throw new Error('Refusing to publish a draft or prerelease to the stable update channel.');
const tag = String(release.tag_name || '');
const version = tag.replace(/^v/i, '');
if (!/^\d+\.\d+\.\d+$/.test(version)) throw new Error(`Stable release tag must be vX.Y.Z; received ${tag || '(empty)'}.`);
const assetMap = new Map((release.assets || []).map(asset => [asset.name, asset]));
const required = {
  setup: 'Binder-Windows-x64-Setup.exe',
  inAppUpdate: 'Binder-Windows-x64-Update.exe',
  releaseManifest: 'RELEASE-MANIFEST.json'
};
const assets = {};
for (const [key, file] of Object.entries(required)) {
  const asset = assetMap.get(file);
  const digest = String(asset?.digest || '').replace(/^sha256:/i, '').toLowerCase();
  if (!asset || !asset.browser_download_url || !Number.isSafeInteger(Number(asset.size)) || Number(asset.size) <= 0 || !/^[a-f0-9]{64}$/.test(digest)) {
    throw new Error(`Release ${tag} is missing ${file}, a valid size, or a SHA-256 digest. Stable channel was not changed.`);
  }
  const url = new URL(asset.browser_download_url);
  if (url.protocol !== 'https:' || url.hostname !== 'github.com') throw new Error(`Untrusted download URL for ${file}.`);
  assets[key] = { file, url: url.href, size: Number(asset.size), sha256: digest };
}
const manifest = {
  schemaVersion: 1,
  channel: 'stable',
  tag,
  version,
  releaseUrl: release.html_url,
  publishedAt: release.published_at || null,
  name: release.name || `Binder ${version}`,
  body: String(release.body || '').slice(0, 8000),
  assets
};
const outDir = join(root, 'updates');
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'stable.json'), `${JSON.stringify(manifest, null, 2)}\n`);
console.log(`Stable update channel generated for ${tag}.`);
