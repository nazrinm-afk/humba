# Workspace Rules — +humba (Standalone PWA · Shared Liquid Glass Ecosystem with 2List)

> **Context Architecture:** Detailed specs live in modular `.agents/skills/` (loaded on demand via progressive disclosure) to stay well below Antigravity's 24 KB per-file rule cap. Always activate the relevant skill before editing specialized subsystems.

## Mandatory Skill Routing (Load Before Editing)
- **UI, CSS, Shaders, Liquid Glass, Onboarding, Bubbles, Themes, Deck/Shoot Lists** → Activate **`liquid-glass-optics`** (`.agents/skills/liquid-glass-optics/SKILL.md`).
  - **Strict Override:** Whenever the user mentions **"Liquid Glass"**, NEVER use generic/external Liquid Glass recipes — use ONLY the locked specs in `liquid-glass-optics`.
- **Gemini Prompts, `+humbaprint`, `Deck` / `Create` / `Plan`, 9 Hidden Sub-Stats, Module Learning** → Activate **`humba-ai-engine`** (`.agents/skills/humba-ai-engine/SKILL.md`).
- **Committing, Releasing, or Editing `sw.js` / Deployment** → Activate **`pwa-release`** (`.agents/skills/pwa-release/SKILL.md`).

---

## Core Always-On Guardrails

### 1. Supported Platforms
- Strictly **4 platforms only** app-wide: `TikTok · Instagram · Threads · Facebook` (YouTube is removed app-wide).

### 2. Full-Screen iPhone Standalone PWA Dimensions (Match `2List`)
- **NEVER** set `height: 100%`, `overflow: hidden`, or `height: var(--visual-height)` on `html`, `body`, `#app`, or `#sheet-backdrop` — on iOS `black-translucent` standalone PWAs this shrinks the viewport by ~59px and leaves a dead black bar at the bottom.
- Always use `min-height: 100%; min-height: 100dvh;` on `html, body`, and `height: 100dvh; min-height: 100vh;` on top-level full-screen shells (`#app`, `#sheet-backdrop`). Reserve `--visual-height` strictly for keyboard-aware `dialog` `max-height`.

### 3. Optical & Rendering Safety
- **Never block live `backdrop-filter`**: Never place `transform-style: preserve-3d`, `isolation: isolate`, or an ancestor `.card` with `backdrop-filter` above Liquid Glass cards (Chromium disables/flattens nested `backdrop-filter: url(#...)`).
- **iOS Safari PWA**: Never rely on `backdrop-filter: url(#...)` on WebKit — use the 60fps WebGL1 GLSL shaders (`#sphere-gl`, `#popup-gl`, `rebuildSafariMirror`).

### 4. Service Worker & Security Hygiene
- Whenever updating `index.html`, remember to bump `CACHE_NAME` in `sw.js` before release so iOS standalone PWAs fetch the latest build.
- **NEVER** hardcode Gemini/Google API keys (`AIza...`) in source files. Use device-local storage (`thumba:gemini_api_key`) or a backend proxy (e.g., Firebase Cloud Functions).

---

## Behavioral Rule — Verify Live UI Before Instructing
- Never guess menu names, button labels, URLs, or disabled/enabled states from memory for **any** app or web console — including Google sister products (**Antigravity App**, **Google Cloud Console**, **Google AI Studio**, **Gemini**, **Firebase Console**) as well as **GitHub**, **Netlify**, **`+humba`**, and **`2List`**.
- **Always verify first**: inspect live `index.html` for own apps, read `antigravity-guide` / live `antigravity.google/docs/*.md` for Antigravity, prefer CLI/plugin commands over manual UI clicks when available, and use `search_web` for Google Cloud Console / Firebase Console / AI Studio / external web consoles before giving step-by-step instructions. If uncertain, say so upfront instead of guessing.
