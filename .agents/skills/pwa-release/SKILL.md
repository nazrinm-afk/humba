---
name: pwa-release
description: >-
  Pre-commit, service-worker cache-busting, syntax validation, and iOS PWA
  sanity checklist for shipping +humba updates safely to GitHub Pages,
  Netlify, or Firebase Hosting. Activate before committing, pushing, or
  deploying changes to index.html or sw.js.
---

# +humba PWA Release & QA Checklist

Run through these checks before committing or deploying updates to `+humba`:

## 1. Validate `index.html` JavaScript & Tag Integrity
Run the bundled validator script:
```sh
node .agents/hooks/check-index-js.mjs
```
Confirm:
- Balanced `<style>` / `</style>` and `<script>` / `</script>` tags.
- Zero JavaScript syntax errors across all `<script>` blocks (including `<script type="module">`).

## 2. Bump Service Worker Cache Version (`sw.js`)
Whenever `index.html`, `manifest.json`, or `icon.svg` changes:
- Increment `CACHE_NAME` in `sw.js` (e.g. `thumba-pwa-vYYYYMMDD-NN`), otherwise iOS Safari standalone PWAs may continue serving stale cached assets.

## 3. Verify iOS Standalone PWA Guardrails
Ensure no recent CSS edit accidentally introduced:
- `height: 100%`, `overflow: hidden`, or `height: var(--visual-height)` on `html`, `body`, `#app`, or `#sheet-backdrop`.
- `transform-style: preserve-3d`, `isolation: isolate`, or ancestor `backdrop-filter` wrapping Liquid Glass cards.

## 4. Security & Secret Scan
Verify no hardcoded API keys (`AIza...`), Firebase admin credentials, or tokens exist in the working tree:
```sh
git diff --cached
```
(The `.agents/hooks.json` `PreToolUse` hook will also automatically block commits/pushes containing `AIza...` patterns.)
