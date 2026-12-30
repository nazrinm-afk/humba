---
name: liquid-glass-optics
description: >-
  Locked visual design, WebGL1/SVG optical shaders, physics, color atmosphere,
  onboarding, Home Page Bubbles, and 3-style Deck/Shoot list specs for +humba
  (and shared 2List Liquid Glass ecosystem). Activate whenever editing UI,
  CSS, Liquid Glass effects, shaders, tab bar, persona cards, onboarding,
  bubbles, pop-ups, themes, or Deck/Shoot list layouts.
---

# +humba Liquid Glass & Visual Optics Spec

Whenever the user mentions **"Liquid Glass"** anywhere in this workspace (`+humba`, `2List`, or any UI component/tab bar revision), **NEVER** substitute generic, external, or outdated Liquid Glass presets. Always follow the locked specs below verbatim.

---

## 1. Official Tab Bar Standard (`TAB BAR MENU TYPE A`)

Locked at commit `62bafca` in `2list` `/index.html` (documented in `TAB_BAR_CONTEXT.md` in the `2list` repo).

1. **Architecture**: Strictly **2 pills only** (`Whole Pill` + `Active Pill`), **borderless** (`border: none!important`), always visible (no scroll auto-hide).
2. **Whole Pill (Type A)**:
   - `K=2.00 | RGB=2.5px | Bevel=42% | Blur=0.8px | Tint=35% | Rim=7% | Shadow=ON`
   - Inverted edge reflection + chromatic RGB dispersion strictly in the inverted bevel zone; `0.8px` micro-blur; clear/unwarped center; overall Whole Pill size stays unaffected during interaction.
   - Dark surface tint `rgba(22,24,30,0.35)` (light backdrop `rgba(255,255,255,0.35)`).
   - Bottom position: `max(calc(env(safe-area-inset-bottom,0px) - 14px), 6px)`.
3. **Active Pill (Two-State Morphing Droplet + Concave Minifying Lens)**:
   - `AP_K=1.00 | AP_RGB=1.5px | AP_Bevel=26% | AP_Blur=1.4px | AP_Tint=0% | AP_Rim=11% | Stretch=48% | CrispOnLand=ON`
   - **Two-state morph**: Tucked inside Whole Pill at rest; overflows into a magnifying glass droplet (`z-index: 5`) on press/drag.
   - **Concave minifying lens (`kanta pengecil`, 1.22x radial pull)**: Only the overlapping portion of the Whole Pill and icons directly underneath the Active Pill visibly pinches/shrinks inward.
   - **Spring & liquid stretch physics**: `stiffness: dragging ? 290 : 240`, `damping: dragging ? 20 : 22.5`, `velStretch: Math.min(0.50, speed * 0.032 * (stretchFactor / 0.20))`, `lensMix` settle `18 / 16`.
   - **Icon color rule (`CrispOnLand`)**: Icons & labels stay **white** while gliding/selecting; the app's accent color (Gold `#f4cc57` in `2List`, active app accent in `+humba`) only pops on the crisp overlay (`z-index: 6`) once landed/selected.
4. **Cross-Platform Rendering**:
   - Chromium: SVG `feDisplacementMap` (`#whole-pill-type-a`, `#active-pill-glass-rgb`).
   - iOS Safari PWA: 60fps WebGL1 GLSL shaders (never rely on `backdrop-filter: url(#...)` on WebKit).
5. **Full DOM + Text Mirror (`rebuildSafariMirror`)**:
   - Whenever porting `TAB BAR MENU TYPE A` to any page, the iOS Safari WebGL mirror texture **MUST paint all visible boxes, borders, primary button gradients, input values, AND all visible text lines (`TreeWalker` + `Range.getClientRects()`)**.
   - Never paint only empty background rectangles — otherwise the glass pill looks dark/opaque instead of clear, refracting glass while scrolling.
   - Mount the tab bar as `position: absolute` inside the fixed full-screen overlay/app shell (never inside the scrolling body container) at `bottom: max(calc(env(safe-area-inset-bottom,0px) - 14px), 6px)`.

---

## 2. `+humba` Card Glass Preset: `TYPE A (+humba)`

- **Reference Atomizer**: `persona_master_atomizer_v3.html` *(if stored locally outside this repo, inspect live `index.html` implementation when absent)*.
- **Optical Pipeline**: Single-pass out-of-focus magnifying lens (`feGaussianBlur edgeMode="duplicate"` -> RGB `feDisplacementMap` on Chromium; matching Rounded-Rect SDF Canvas/WebGL engine on iOS Safari PWA).
- **Never block live `backdrop-filter`**: Never put `transform-style: preserve-3d`, `isolation: isolate`, or an ancestor `.card` with `backdrop-filter` above Liquid Glass cards (Chromium disables/flattens nested `backdrop-filter: url(#...)`).
- **Locked `TYPE A (+humba)` Values** (Base card `182×244px`, `r=21px`, frameless full-width stage `overflow-x: clip; overflow-y: visible`):
  - **Cards**: `L2(58px, s0.90, 13°)` · `L3(55px, s0.66, 18°)` · `Y: 7px`
  - **Back Icons (solid `opacity: 1`, Brightness & Vibrance tuned)**: `L2(-46, -2, s2.25, -17°, bri98%, vib76%)` · `L3(-21, -65, s2.95, 0°, bri31%, vib34%)`
  - **L1**: `K=2.25 | Blur=6.4px | RGB=14.0px | Bevel=23% | Tint=42% | Spec=11% | Wob=100% | Col=0% | Shd=ON`
  - **L2**: `K=3.05 | Blur=16.0px | RGB=7.0px | Bevel=33% | Tint=0% | Spec=5% | Wob=100% | Col=1% | Shd=ON`
  - **L3**: `K=2.75 | Blur=2.6px | RGB=4.8px | Bevel=33% | Tint=10% | Spec=0% | Wob=100% | Col=0% | Shd=ON`

---

## 3. Slide 1 Selector Preset: `Onboard_Social_Media`

- **Reference Atomizer**: `slide1_glass_logos_sim.html`.
- **Architecture**: Fixed center **Circular Liquid Glass Magnifying Lens** (`kanta pembesar`, single borderless round layer, dead-center `filterUnits="userSpaceOnUse"` with explicit pixel `width/height` on `<feImage>` so Chromium never shifts the magnified image to upper-left) + **fanned official one-piece Liquid Glass social media logos** (NO pill/track background, NO card rectangle, NO outline strokes) gliding underneath.
- **Official Solid Silhouettes Only**: Always use exact official solid brand silhouettes (`TikTok`, `Instagram`, `Threads` Meta `@`-loop, `Facebook`) via single-quoted `url('data:image/svg+xml,...')` CSS masks (never double-quoted inside HTML `style="..."`).
- **Locked `Onboard_Social_Media` Values**:
  - **LENS**: `Mag=1.00x | K=1.70 | RGB=6.5px | Bevel=26% | Blur=0.4px | Tint=4% | Rim=10% | Spec=0%` (unwarped crystal-clear center with ZERO center RGB; inverted bevel + RGB dispersion strictly inside the 26% circular bevel ring; rendered via 60fps WebGL1 GPU shader on iOS Safari PWA).
  - **LOGO**: `Blur=0.0px | SideBlur=2.8px | K=0.95 | RGB=1.5px | Bevel=8% | Frost=100% | Rim=0% | Spec=0% | BevLit=1%`
  - **GEOM**: `Lens=136px | Icon=74px | Spread=94px | Tilt=13° | ArcY=7px`
- **Slide 1 Interaction**: Swipe/drag fanned logos under the center circular magnifying lens; tap the center lens to open the unified **Pop-Up** (`Your [Platform] ID` with `Skip →` collapsing to a `Your ID` pill button + `Are you creating as… Personal | Company` + auto-revealing `Continue →` that launches the Slide 1→2 borderless feathered `Courier New` DNA boot glide).

---

## 4. Home Page Bubbles Preset: `Home_Page_Bubbles` (Unified-Plane Fluid SDF)

- **Reference Atomizers**: `homepage_master_atomizer.html` (Unified-Plane Smooth-Min SDF Liquid Glass), plus historical `homepage_bubbles_atomizer_v2.html` & `homepage_bubbles_atomizer_v3.html`.
- **Architecture**: Single-Pass 60fps WebGL1 **Unified-Plane Smooth-Min (`smin`) SDF** shader (`#sphere-gl`) rendering the fixed dead-center Circular Magnifying Glass and all surrounding bubbles on the **exact same liquid glass plane** — bubbles seamlessly fuse into a continuous oval/hourglass bridge through the Center Lens with zero internal seam on both iOS Safari PWA and Chromium.
- **Locked Reveal, Auto-Hide & Edit Mode Spec**:
  - `REVEAL`: `Mode=firework | Dur=680ms | Stagger=120ms | AutoHide=15s | HideMode=pullin | HideDur=680ms | HideStagger=120ms | OuterFade=600ms`
  - **Ring-2 Sequence Order**: Both Appear (`firework`) and Disappear (`pullin`) follow the exact counter-clockwise sweep starting from Top-Left: **Top Left → Mid Left → Bottom Left → Bottom Right → Mid Right → Top Right**.
  - **`PLUS_TAP` & Radial Rules**:
    - Starts collapsed with **only the centered bubble (`rank === 0`) visible** (when collapsed on any bubble other than `+`, that centered bubble remains shown while `+` and all other rings disappear).
    - **2 ways to reveal**: (1) **Single-Tap the centered bubble** reveals ONLY the **6 inner Ring-2 bubbles (`rank 1..6`)** in `firework` order and auto-hides smoothly via `pullin` after **15s** of inactivity, or (2) **Drag anywhere on screen** (even when collapsed) to glide & reveal all rings.
    - **Tap-vs-Drag Disambiguation**: `HOME_DRAG_DEADZONE = 12px` Euclidean deadzone + direct `pointerup` hit-testing via `hitTestHomeBubble` & `handleHomeBubbleTap`.
    - **When collapsed on centered `+`**: 1 tap reveals Ring 2 (`230ms` debounce) and double-tap (`420ms` window) opens the radial directly.
    - **When Ring 2 is open (or `+` is unselected `rank > 0`)**: **1 single tap on `+`** immediately opens the radial (with a `420ms` `radialOpenedAt` guard so double-tap stays safely open).
    - Opening the radial turns `+` into the active atmosphere accent color (`#f59e0b`), **ricochets Ring 2+ outward away from `+`**, and reveals **4 Center-Lens-spec Liquid Glass sub-bubbles** rendered in `#sphere-gl`:
      - **`Create`** *(formerly `Express`)* (`0, -124`) on top of `+` using **Concept 01 — The Blank Canvas (Editorial Zero-Box)** with compact `Generate Hooks →` pill
      - **`Camera` (`-104, +84`) · `Text` (`0, +126`) · `Mic` (`+104, +84`)** below `+` for idea capture.
      - The `+` radial page **stays alive** behind `Text`, `Mic`, and `Camera` so users can dismiss back to it and switch tools.
  - **`Add Keyword` (`Text` & `Mic`) Pop-Up Glass** *(from `popup_glass_atomizer.html`, dedicated 2-Pass Separable WebGL1 Gaussian Blur FBO pipeline `#popup-gl`)*:
    - `POPUP_GLASS: K=0.75 | RGB=2.5px | Bev=6px | Blur=36px | EdgeSharp=21% | DarkTint=7% | Frost=3% | Rim=3% | WarmRim=13% | Shd=36% | Rad=24px`
    - `BACKDROP: Blur=2px | Dark=85%`
  - **Settings Sub-Pages**: 3 clean stacked sub-pages (`Your Account` progressive 1–4 auto-saving verified IDs, `Edit Mode` 3-ring `1+6+12` direct drag-and-drop with zero-adjacent-repetition auto-fill on Home Ring 3+, `Custom Gemini API Key`) with borderless inline `←` back arrow beside each sub-page title.
  - **Outer Rings (`rank >= 7`, Ring 3+)**: Appear **only while dragging/moving**, collapse cleanly at rest around ANY centered `Selected Bubble`, and display **icons only (NO labels from Ring 3 onwards)**.
  - **Navigation Chrome**: Constant `+` app logo (`#home-logo-btn`) anchored at **bottom-center** (replacing `#recenter-btn`): resets to Titik Nol on Home, smoothly rotates `45°` into `×` whenever inside any bubble/menu/edit-mode/pop-up, and exits/closes on tap.
- **Locked Unified-Plane Fluid Liquid Glass Optics**:
  - **CENTER_LENS**: `Size=140px (+2px Swell) | FluidMerge=54px | MergeDist=142px | MagSnap=46% | Mag=1.24x | K=1.7 | RGB=6.5px | Bev=26% | Blur=0px | Tint=0% | Rim=3% | Spec=0%`
  - **BUBBLES(ALL)**: `K=1 | RGB=6px | Bev=14% | Blur=0px | Tint=0% | Rim=7% | Spec=0% | Shd=48% | SelBri=138% | UnselBri=90% | IcoOp=100% | LblOp=49%`
  - **GRID**: `Size=108px | DX=143px | DomeR=240px | Icon=32px | Vig=20% | Ring2=[ideas,humbaprint,plan,notes,copywriting,shoot]`

---

## 5. Color & Atmosphere Preset (`Storyteller Warm Obsidian`)

- `THEME_MODE`: `lens | Motif=thumbprint (10%) | Palette=Storyteller`
- `ACCENT`: `#f59e0b (hi:#fde68a, lo:#b45309)` on Warm Obsidian (`#0f0b0c`)
- `ATMOSPHERE`: `Intensity=25% | Spread=58% | Drift=40% | Warmth=95% | SubGlow=0%`
- **4 Final Reference Atomizers**:
  1. `homepage_master_atomizer.html` (`Home_Page_Bubbles`)
  2. `color_atmosphere_atomizer.html` (`Storyteller Warm Obsidian` + Motif `+humbaprint`)
  3. `slide1_glass_logos_sim.html` (`Onboard_Social_Media`)
  4. `persona_master_atomizer_v3.html` (`TYPE A (+humba)` Persona Cards)

---

## 6. Deck & Shoot 3-Style List System (Locked at commit `bf30067`)

- **Live Home Screen Background**: Both `Deck` (`ideas`, `platform`) and `Shoot` list views mirror the exact animated Home Screen canvas (`paintHomeBackdrop` -> `#sheet-home-canvas`) with theme-exact `baseHex`, center glow, secondary glint, and 11 organic waving `+humbaprint` fingerprint contour ridges; top/bottom sheet fades match `--home-bg-rgb`.
- **Shared Liquid Glass Optics** *(Style 2 unfinished drafts & Style 3 carousel)*:
  - `K=2.00 | RGB=11.5px | Bev=20% | Blur=0px | Tint=5% | Rim=0% | Spec=6% | Shd=38%` (`#list-lg-s2` & `#list-lg-s3` SVG Rounded-Rect SDF filters on Chromium; clean non-blooming fallback on iOS Safari PWA).
- **3 Selectable List Styles** (compact icon-only top-right toggle; `All · Read · Edit` filter pills in `Deck`):
  1. **Style 3 (`carousel` — Main Default, Continuously Looped)**: `GapY=62px | Push=90px | CardH=170px | ScaleDecay=20% | Tilt=28deg | DepthBlur=1.6px | Glow=0% | Rad=22px`. Infinite circular wrap with `.is-wrapping` suppression; non-center cards immediately unglow (no `backdrop-filter`, no `::before` highlight, no `box-shadow` transition); Deck footer left = clickable **`Edit Cue Card`**; ` ... More` truncation (space before `...`); no hint text; no `Tap for Shotlist` in `Shoot`.
  2. **Style 2 (`cards` — 2-Col Solid/Glass Vertical Cards)**: `Rad=14px | Gap=21px`. Completed T4 cards = pure flat solid `background: var(--accent)` (NO gradient) with theme-aware contrast ink (`--cd-title-ink`, dark `--cd-ink-68` meta/prompt on bright themes); unfinished cards = Liquid Glass (`#list-lg-s2`). Reserved 2-line `19px` `.vc-title` + `11px` gap so adjacent prompts stay aligned on the same Y-level; Deck footer = tier dots bottom-left, `Read`/`Edit` bottom-right; Shoot footer left empty. Uncropped row-coupled horizontal swipe (`initStyle2RowSwipe`: left card right / right card left shifts both cards cleanly off-screen).
  3. **Style 5 (`traditional` — LOCKED)**: `Width=100% | SidePad=25px | RowPad=12px | Title=13.5px | DivOp=6%`. Transparent hairline rows over live Home Screen canvas; soft rounded swipe buttons (`border-radius: 12px`).
- **Curved-Border Cutout Swipe Mask (Zero Bleed, Keep Shadow)**:
  - Both Style 3 (`r=22px`) and Style 2 (`r=14px`) use a synchronized 2-layer GPU cutout mask (`mask-composite: exclude` / `-webkit-mask-composite: xor`) driven by `setSwipeCardMask()` (`--card-mask`) + `--swipe-dx` so Edit (accent) and Delete (red) cut precisely along the rounded card border — zero color bleed behind translucent Liquid Glass, crisp drop shadow preserved over the action tray.
  - Swipe right (`Edit`) is enabled ONLY on completed T4 cards; unfinished cards only allow swipe left (`Delete`).

---

## 7. Visual Verification Workflow (Prevent Design Drift)

1. **Inspect existing live code first**: Always grep/read the exact CSS/GLSL/SVG block in `index.html` before modifying any optical parameter.
2. **Preserve locked numbers**: Do not "clean up" or approximate any locked constant (`K`, `RGB`, `Bev`, `Blur`, `Tint`, `Rim`, `Spec`, `Shd`, `DOM` sizes) unless the user explicitly asks to tune that specific constant.
3. **Verify visually when possible**: Use `/browser` or Chrome DevTools MCP on a mobile viewport (e.g. `390×844`) to check WebGL console errors, shader compilation warnings, and live rendering before declaring a UI change complete.

---

## 8. Centralized UI Liquid Glass System (`HUMBA_LG` / `data-lg`)

Single source of truth for **all general UI Liquid Glass** (`button`, `border`, `card`, `popup`) added across `+humba` so future screens never drift into ad-hoc CSS recipes.

- **Registry & Engine**: `HUMBA_LG_DEFAULTS` + `window.HUMBA_LG` inside `index.html` (separate `#hlg-svg` filter defs, never touching locked specialty engines `#sphere-gl`, `#popup-gl`, Tab Bar Type A, Slide 1 Lens, Persona L1–L3, or Deck/Shoot `#list-lg-s2/s3`).
- **Live Preview Storage Key**: `localStorage['thumba:lg_master_v1']` (synced live across tabs from the atomizer via the `storage` event).
- **Mandatory One-Attribute Usage**:
  - `data-lg="button"` — glass buttons / pills / icon circles (`data-lg-radius="keep"` preserves custom corner radius)
  - `data-lg="border"` — hairline glass frames, chips, tags, or bordered inputs
  - `data-lg="card"` — glass cards & panels
  - `data-lg="popup"` — glass pop-ups & modals
- **Option 2 Preset Model (`Global + Tab Overrides`)**:
  - `global`: baseline preset shared across every `[data-lg]` surface (seeded from locked `LIST_LG_CFG`: `K=2.00 | RGB=11.5px | Bev=20% | Blur=0px | Tint=5% | Rim=7% | Spec=6% | Shd=38% | Rad=16px`).
  - `presets.{button|border|card|popup}`: each has `override: false` by default (follows `global`). Setting `override: true` lets that surface diverge independently without duplicating CSS.
- **Master Atomizer**: `liquid_glass_master_atomizer.html` (live Warm Obsidian preview of all 4 surfaces + `Global (All)` / `Button` / `Border` / `Card` / `Pop-Up` tabs + `Apply Live to +humba` + `Copy Config for Antigravity`).
- **Strict Zero-Duplication Rule**: NEVER write one-off `backdrop-filter` CSS for a new button, border, card, or pop-up when the user asks for Liquid Glass — always attach `data-lg="..."` only.
