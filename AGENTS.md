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
- **NEVER** hardcode Gemini/Google API keys (`AIza...`) in source files. Keep client keys in device-local storage (`thumba:gemini_api_key`) during R&D.

### 5. 100% Free R&D & BYOS Storage Policy
- **Strictly Free During R&D:** Never make purchasing decisions, link billing, or provision paid cloud services without first explaining costs and options and getting explicit user approval.
- **Storage Architecture (BYOS):** During R&D, keep data in `localStorage`. When cloud sync is added later, follow the `2List` Bring-Your-Own-Storage model (**user's own Google Sheets** in their Google Drive) rather than paid centralized databases unless explicitly requested.

### 6. Code Hygiene & Zero-Regression Rule
- Keep code clean, readable, and minimal without bloat. When editing an area, safely clean up redundant or unused lines left behind in that area — while **NEVER** breaking or altering locked Liquid Glass optics, design aesthetics, or working app behavior.

---

## Behavioral Rule — Verify Live UI Before Instructing
- Never guess menu names, button labels, URLs, or disabled/enabled states from memory for **any** app or web console — including Google sister products (**Antigravity App**, **Google Cloud Console**, **Google AI Studio**, **Gemini**, **Firebase Console**) as well as **GitHub**, **Netlify**, **`+humba`**, and **`2List`**.
- **Always verify first**: inspect live `index.html` for own apps, read `antigravity-guide` / live `antigravity.google/docs/*.md` for Antigravity, prefer CLI/plugin commands over manual UI clicks when available, and use `search_web` for Google Cloud Console / Firebase Console / AI Studio / external web consoles before giving step-by-step instructions. If uncertain, say so upfront instead of guessing.

---

## Trigger Automation — `+humba` v1 → Figma Handoff Reminder
- **During v1 development:** Stay 100% code-first in Antigravity — do not suggest or open Figma workflows unless the user explicitly asks.
- **Trigger phrases:** Whenever the user says `"Okay, version 1 is ready"`, `"version 1 is ready"`, `"v1 siap"`, `"version 1 dah siap"`, or clearly declares that **`+humba` v1 is complete/ready**:
  - Proactively remind the user of their v1 → Figma plan and ask whether they want to connect `+humba` to Figma now, offering the two exact options:
    1. **Runnable Code Layer (`send_code_to_figma`)** — import the exact live `+humba` code into Figma so they can click through and decide directly.
    2. **Editable Design Layers (`generate_figma_design`)** — capture live screens from `localhost` into editable Figma frames for visual review & v2 redesign.
  - Wait for the user's choice before running any Figma import.

---

## Trigger Automation — Centralized Liquid Glass (`data-lg` & Master Atomizer)
- **Applying Liquid Glass to UI elements** (e.g. `"button ni nak liquid glass"`, `"card/border/popup ni jadikan liquid glass"`, `"letak liquid glass kat sini"`):
  - **STRICTLY FORBIDDEN** to invent ad-hoc/generic `backdrop-filter` CSS or rewrite new glass styles from scratch.
  - **ONLY** attach the centralized `+humba` attribute `data-lg="button" | "border" | "card" | "popup"` (powered by `HUMBA_LG_DEFAULTS` + `window.HUMBA_LG` in `index.html`). Never alter the global glass optics unless the user explicitly asks to edit them.
- **Editing Liquid Glass** (e.g. `"I want to edit my liquid glass"`, `"nak edit liquid glass"`, `"buka liquid glass atomizer"`):
  - Immediately open/serve `liquid_glass_master_atomizer.html` so the user can adjust `Global (All)` or per-surface (`Button`, `Border`, `Card`, `Pop-Up`) sliders live.
  - Once the user confirms or pastes their chosen values, update ONLY the single `HUMBA_LG_DEFAULTS` block in `index.html` (and record the updated spec in `.agents/skills/liquid-glass-optics/SKILL.md`) so every `[data-lg]` element across the entire app updates at once.
