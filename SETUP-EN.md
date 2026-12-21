# Binder website — deployment and installation (English)

## Publish the website

1. Upload the contents of this archive directly to the root of `funtha/Funtha_Network`. Do not upload the ZIP itself or place the files in a nested folder.
2. Keep the existing update-channel files in place:
   - `.github/workflows/publish-update-manifest.yml`
   - `scripts/generate-update-manifest.mjs`
   - `updates/stable.json`
3. In GitHub, open **Settings → Pages** and keep **Deploy from a branch → main → /(root)**.
4. GitHub Pages publishes the website at `https://funtha.github.io/Funtha_Network/`.

## Install Binder

1. Choose **Download Windows installer** on the website.
2. Open the downloaded `Binder-Windows-x64-Setup.exe`.
3. Follow the installer prompts and launch Binder when setup finishes.

The website installer is for a first installation or manual repair. If Binder is already installed, use the in-app update prompt. Do not run `Binder-Windows-x64-Update.exe` manually; it is intended for Binder's built-in updater.

Back up your `.binder` profiles before a manual reinstall. Do not delete the existing Binder data folder as part of an update.

## Stable update channel — keep unchanged

The website cross-checks `updates/stable.json` against the latest public stable GitHub Release. The manifest generator and workflow validate the release tag, exact asset filenames, download URLs, file sizes and SHA-256 digests. The installer button remains disabled when any required value does not match.

Each stable release must include these exact assets:

- `Binder-Windows-x64-Setup.exe` — first installation or manual repair.
- `Binder-Windows-x64-Update.exe` — used only by the in-app updater.
- `RELEASE-MANIFEST.json` — release integrity manifest.

After publishing a stable release, the **Publish Binder stable update channel** workflow updates `updates/stable.json`. If required, run it manually from **Actions → Publish Binder stable update channel → Run workflow**.

**Do not rename the three release assets, move the manifest, or change the update-channel URL** (`https://funtha.github.io/Funtha_Network/updates/stable.json`) without updating and testing the Binder updater at the same time.
