# FUNTHA Network website replacement

This package converts the existing `funtha/Funtha_Network` GitHub Pages site from a Binder-first landing page into the approved FUNTHA Network platform homepage.

## Files to replace

Copy the package contents into the **root** of `funtha/Funtha_Network` on the `main` branch and overwrite matching files:

- `index.html` — new FUNTHA Network homepage, navigation, project descriptions, FAQ, SEO metadata.
- `site.css` — approved dark/light responsive visual design.
- `site.js` — Ukrainian/English switching, saved theme, mobile navigation, smooth scrolling, navigation highlight, Launcher release lookup and direct download.
- `site-config.js` — points the Launcher download card to `funtha/Launcher` releases.
- `scripts/verify-site.mjs` — site-specific validation script for this new page.
- `README.md` — updated deployment and release instructions.
- `assets/brand-header-dark.png` and `assets/brand-header-light.png` — correct F + FUNTHA NETWORK logo for dark/light themes.
- `assets/launcher-icon.png` — Launcher application icon.
- `assets/binder-icon.png` — BinderGTAV icon.
- `assets/ai-helper-icon.png` — AI Helper icon.

The package adds those five files under `assets/`; it does not delete or overwrite the existing `assets/binder-logo.png`.

## Keep these existing files unchanged

Do not delete or replace `.nojekyll`, `robots.txt`, `sitemap.xml`, `google46d3762925551069.html`, `funtha-mark.png`, `funtha-wordmark.png`, `funtha-wordmark.svg`, `updates/stable.json`, `.github/workflows/publish-update-manifest.yml`, or `scripts/generate-update-manifest.mjs` as part of this website visual replacement. The existing Binder update-channel resources are separate from the Launcher website download card.

Existing other documentation files may remain in the repository.

## Launcher download behaviour

The download card reads the latest stable release from:

`https://api.github.com/repos/funtha/Launcher/releases/latest`

It searches the release assets for one unambiguous uploaded Windows installer whose filename contains `setup`, `installer`, or `install` and ends in `.exe` or `.msi`. The selected installer must also have a positive file size and a GitHub asset `digest` in `sha256:<64 lowercase hex characters>` format. If there are multiple installer candidates, it selects one only when there is a single clearly named x64/Win64/Windows-64/AMD64 candidate. Otherwise the button stays disabled.

When an installer passes the release metadata checks, the button points directly to the asset's official `browser_download_url` under `https://github.com/funtha/Launcher/releases/download/...`; it does **not** open the GitHub release page. The page requires GitHub to publish the asset size and SHA-256 digest before enabling the link; the browser does not re-hash the downloaded EXE itself. A draft, prerelease, missing release, missing installer, ambiguous installer, or source/API error leaves the download unavailable and displays an appropriate status.

Recommended release asset name:

`FUNTHA-Network-Setup-x64.exe`

The release must be published (not draft/prerelease). The repository currently has no published stable release, so the download card will correctly show that the installer is not yet available until the first installer asset is published.

## Local verification

From the repository root run:

```bash
node scripts/verify-site.mjs
```

Then open `index.html` locally. Release discovery requires an internet connection and the public `funtha/Launcher` repository.

## GitHub Pages

Keep GitHub Pages configured as **Deploy from a branch → `main` → `/(root)`**. In this setting, `index.html` must sit directly in the repository root; do not put the replacement files inside a folder named `root`, `docs`, or `FUNTHA_Network_Replacement`. The archive is intentionally flat: its top-level `index.html`, `site.css`, `site.js`, and `site-config.js` are the files to copy directly into the repository root. All local page resources use `./` relative paths, which is required for the project site URL `https://funtha.github.io/Funtha_Network/`. This package does not change repository settings or publish anything by itself.
