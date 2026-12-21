# FUNTHA Network — BinderGTAV project website

Bilingual static GitHub Pages site for BinderGTAV, a FUNTHA Network project. The page also introduces AI Helper as an upcoming search-focused project. Publish this archive directly to the repository root (`main` → `/(root)`).

## Files

Upload the contents of this folder directly to the website repository root (`main` → `/(root)`). The active page uses root-level `index.html`, `site.css`, `site.js`, `site-config.js`, the FUNTHA logo files and the three generated artwork files. The `assets/` folder contains the Binder app logo used in the page preview.

## GitHub Pages

Open repository **Settings → Pages** and select **Deploy from a branch → main → /(root)**.

## FUNTHA Network projects

- BinderGTAV releases remain configured through `funtha/BinderGTAV`.
- The upcoming AI Helper code repository is planned as `funtha/Helper`; the website introduces the project without linking to a repository that is not yet ready.

## Release assets and update flow

The site reads the latest public, non-draft, non-prerelease GitHub Release from `funtha/BinderGTAV`. Each stable release must use a unique SemVer tag such as `v3.0.6`, matching the technical app version, and include BOTH exact assets:

- `Binder-Windows-x64-Setup.exe` — linked by the website for first installation and deliberate manual repair/reinstall.
- `Binder-Windows-x64-Update.exe` — consumed by the installed Binder app for in-app updates. The website does not launch or link this package.

The website checks that both files are present and shows their availability separately. If Setup is missing, the download button stays unavailable. If Update is missing, the Setup download remains available but the page warns that in-app updates are not ready for that release.

Inside Binder, the app checks the same GitHub Releases repository, downloads the exact Update asset, verifies its SHA-256 digest and embedded version, and waits for the user to choose **Apply update**. Routine in-app updates must not run `Setup.exe`. The updater package is applied by the app's helper process; user data is kept separately from the application executable.

After publishing a new release, the website refreshes its release information automatically (up to the five-minute cache interval). No website redeploy is required for every app version.

## Local preview

Open `index.html` in a browser. GitHub release information requires an internet connection and a public repository.

## Stable update channel (manifest-first)

The website now reads `updates/stable.json` as the stable channel manifest and cross-checks it against the GitHub `releases/latest` API response before enabling the Setup download. It verifies the release tag, exact asset names, SHA-256 digests, file sizes, and release download URLs. If any item disagrees, the download button is disabled rather than silently serving an inconsistent package.

The `RELEASE-MANIFEST.json` asset is required alongside both EXEs. `.github/workflows/publish-update-manifest.yml` regenerates `updates/stable.json` after a stable GitHub Release is published. The workflow refuses drafts, prereleases, missing assets, missing sizes, or missing SHA-256 digests. It also supports a manual run from **Actions → Publish Binder stable update channel → Run workflow**.

The public channel URL for the desktop app is:

`https://funtha.github.io/Funtha_Network/updates/stable.json`

For a release, attach these exact assets:

- `Binder-Windows-x64-Setup.exe`
- `Binder-Windows-x64-Update.exe`
- `RELEASE-MANIFEST.json`

The generated website manifest includes version, release URL, download URLs, sizes, and SHA-256 hashes. The page displays the two executable hashes and only enables the installer download when the website manifest and GitHub API metadata agree.

### First deployment

1. Upload the full archive contents to the root of `funtha/Funtha_Network`, including `.github/`, `updates/`, `scripts/`, `robots.txt`, and `sitemap.xml`.
2. Confirm GitHub Pages is set to `main` → `/(root)`.
3. Open **Settings → Actions → General** and ensure the workflow is allowed to write repository contents (the workflow requests `contents: write`).
4. Run the workflow manually once to sync the current stable release into `updates/stable.json`.
