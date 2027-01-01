---
name: humba-ai-engine
description: >-
  Locked +humba AI Script Generation, 4-Tier Master Priority List, 9 Hidden
  Sub-Stats, Platform-Native Playbook, Module Learning Blueprint v2.0, and
  +humbaprint onboarding/generation specs. Activate whenever editing Gemini
  prompts, geminiGenerate calls, +humbaprint fields, Deck/Create/Plan
  workflows, or Module Learning logic.
---

# +humba AI Script Engine & Module Learning Spec

Whenever designing or modifying `+humba`'s AI prompts, `+humbaprint` fields, `Deck` / `Create` / `Plan` workflows, or **Module Learning**, enforce both the **4-Tier Master Priority List (Living Spec v1.0)** and **Blueprint v2.0** below (Blueprint v2.0 strictly builds on top of — never overrides — the 4-Tier Master Priority List and the `3×3` 9 Hidden Sub-Stats).

---

## 1. Master Priority List (Living Spec v1.0)

Ordered from highest-impact non-negotiables to fine-tuning:

### Tier 1 — Hard Constraints & Voice Anchor (Non-Negotiable)
1. **Language & Guardrails (`Do Not Say`)**: Output language / natural everyday register and strict taboos/exclusions override everything else.
2. **POV & Role Identity**:
   - **Personal**: Equipped Persona(s) (`Affiliate · UGC · Creator · Agent · Educator · Storyteller`) driven by the `3×3` **9 Hidden Sub-Stats** (`Self-Presence`, `Relatability`, `Narrative Flow` | `Authority`, `Trust`, `Practicality` | `Urgency`, `Brand Structure`, `CTA Directness`).
   - **Company**: **No Persona cards** — driven by `Position (Owner | Staff)` POV (`Owner` = founder/solo voice, `Staff` = team voice).
3. **Studied Voice DNA** *(when present)*: Extracted rhythm, slang, phrasing, and pacing from `Upload` clips, `Study Inspo`, or user's own account acts as the top style anchor.

### Tier 2 — Soul, Flavor & Factual Grounding (Human vs. Generic AI)
4. **Gene Pool (`Pool` Tab)**: Honeycomb trait/niche/hobby bubbles (~7–8 editable words, e.g. `warm`, `cheerful`, `kampung`, `gold`, `craft`) shaping tone, metaphors, and everyday voice across both Personal & Company.
5. **Identity, Niche, Product / Services & USP** *(+ Brand Name & Business Location if physical)*: Concrete factual grounding to prevent generic or hallucinated claims.
6. **Story Dump / Idea Input** (`Deck → T1 Story` + `Review` flag): The specific message or story for that single video.

### Tier 3 — Structure & Production Mechanics
7. **Content Type / Review Placement**:
   - **Company Content Types** (in `Deck → T2 Setup` & `Plan`): `Promo · Showcase · Expert · Culture` (where `Culture` uses a lightweight **Shot & Scene Breakdown** mode rather than a long spoken script, while still appearing in `Plan`).
   - **Review Placement**: `Direct · Beginning · Middle · End`.
8. **Target Duration & Video Style**: Duration (`15s · 30s · 60s · 90s+`) sets word budget; Style (`Visual + Text · Voiceovers · On Camera: Full Script / Bullet Points · AI Video`) sets output format (and auto-switches `Shoot` into 9:16 AI Scene Prompts when `AI Video` is active).
9. **Selling Style & Hook Vibe**: `Value / Story · Soft-Sell · Direct Sell` and `Auto · Problem · Curiosity · Story`.

### Tier 4 — Audience Calibration & Finishing Touches
10. **Target Audience**: `Local vs Global`, `Age (IN–OUT)`, and `Gender`.
11. **Default CTA**: Explicit closing CTA (falls back to Persona `ctaStyle` if blank).
12. **Weekly Posting Rhythm**: Governs 30-day `Plan` content-mix scheduling rather than single-script phrasing.

### Module Learning Live Tuning Knobs
Future **Module Learning** adjusts only the 3 highest-leverage adaptive levers rather than mutating all 12 items:
1. **9 Hidden Sub-Stats** (`#2`),
2. **Gene Pool Weights** (`#4`),
3. **Hook Vibe & Duration/Pacing** (`#8–#9`).

---

## 2. Blueprint v2.0 (Module Learning, 4-Step Deck/Create & Zero-Friction `+humbaprint`)

1. **Silent Ever-Learning Engine (`A + B`)**:
   - **A (Silent Edit Diff)**: Compares AI output (`aiSnapshot`) against user edits in `hook`, `body`, `cta`, `caption` and stores lightweight style/brevity preference lessons.
   - **B (Hook Selection & Script Retention)**: Learns from which of the 5 Hooks the user picks, which `Content Depth` is kept, and which active `Gene Pool` words stay associated with crafted scripts.
   - Tunes clamped deltas (`±15`) on top of the base **9 Hidden Sub-Stats** (or `Company Owner|Staff` tone), **Gene Pool Weights**, **Hook Vibe & Duration/Point-Pacing**, and **Content Depth & Platform-Native Preference**.
2. **Voice Anchor vs. Inspo Separation**:
   - **`Your Account` (`Your ID`)**: Used strictly for the creator's own voice, phrasing, and delivery (even on low-view accounts).
   - **`Inspo Account` & `Inspo Video` (Upload, 0 KB stored)**: Gemini Video studies pacing, hook timing, and shot breakdown cleanly as structural inspiration, fused with the creator's own voice.
3. **Platform-Native Playbook (`TikTok · Instagram · Threads · Facebook` — 4 platforms only, YouTube removed app-wide)**:
   - Scripts and copywriting captions work hand-in-hand with distinct per-platform treatment:
     - **TikTok**: ultra-fast 1.5s visual/spoken hook + crisp straight-to-point caption
     - **Instagram**: save/share-worthy structure + scannable micro-story
     - **Threads**: raw conversational thought-starter, non-ad voice
     - **Facebook**: fuller narrative context + clear direct action
4. **Content DNA, Fact Grounding & Point-Budgeting**:
   - **3 Content Depths**: `Straightforward` (fast benefits), `Breakdown` (explain each ingredient/feature one-by-one), `Perspective` (big-picture life impact & comparison vs. old way / alternatives).
   - **3 Fact Sources**: `Snap Pamphlet` (0 KB Gemini Vision OCR), user quick story/product highlights, and `AI Product Research` (Search Grounding + high-performing staple angles in that niche).
   - **Duration Point Budgets**:
     - `Auto (Follow Story)`: Dynamically scales word budget to match a **Long Story Dump** (~85–108% of input words, ~2.3 words/sec spoken pace) so voice-dictated or long stories stay whole from start to end without forcing `Part 1 / Part 2` splits.
     - `15s`: `1–2` core pts
     - `30s`: `3–4` pts
     - `60s`: `5–6` pts (enriching sparse feature lists with big-picture perspective/comparison value instead of filler)
     - `90s+`: `6–8` layered pts
   - **Inclusive Prompting Behavior Detection (Silent — zero nagging "prompt too short" pop-ups)**:
     1. **Short Spark** (topic/product name only, ≤15 words): expand seamlessly using `+humbaprint` + niche angles.
     2. **Command / Brief** (e.g., *"Buatkan saya skrip paid review untuk..."* / *"Write me a script..."*): obey the directive without echoing command phrasing into spoken dialogue.
     3. **Bullet Outline** (multi-line `-` / `•` / `1.` list): keep every bullet in sequence and flesh into natural spoken beats.
     4. **Long Story Dump** (voice-dictated or typed narrative, ≥100 words): preserve **100% of the story arc (start → climax → ending)** — never amputate the second half (when paired with a short fixed duration, compress wording cleanly instead of dropping plot beats).
     5. **Silent Production-Cue Separation (No Meta-Leakage)**: Automatically separates **Story Substance** (what viewers hear) from **Production / Visual Directives** (e.g., *"nak buat animasi"*, *"animasi stickman"*, *"3D Pixar"*, *"video AI"*, *"gaya podcast"*). Strictly prohibits leaking production/medium cues into spoken hooks, script dialogue, CTA, or captions (unless the topic is literally a tutorial about creating that medium). Channels all extracted visual/art-style directives directly into `[Visual: ...]` beat cues and `Shoot` / 9:16 AI Scene Prompts (`generateShootPlanAI`) using the original prompt context (`raw`/`story`/`notes`).
     6. **Natural Beat vs. Expand Fidelity**: Mirrors the creator's true rhythm from mic dictation or bullets — if the user naturally included a side-explanation after a specific beat (e.g. a favorite clean mosque in Ipoh after stopping for Subuh), keep it as a crisp follow-up Expand beat right below that beat without forcing explanations onto brief beats. For fast chronological sequences (`Beat → Beat → Beat`), keep it faithful beat-by-beat without inventing/padding fake personal explanations on every stop.
5. **Unified 4-Step Dot-Only `Deck` & `Create` Engine** *(formerly `Express`)*:
   - **4 Dots Only** (no text step labels `1. Story / 2. Setup / 3. Script`): Both Deck cards and inside `idea-detail` show 4 dots (`●○○○` → `●●●●` = Story · Setup · 5 Hooks · Script).
   - After Step 1 (`Story`), user gets two frictionless choices (no repeated `Skip` buttons): **`Create Script`** (jumps straight to **Step 3: 5 Hooks**) or **`Input More Data`** (**Step 2: Setup** → Platform, Depth, Duration, Style, Pamphlet / Inspo Video → **Step 3: 5 Hooks**).
   - **Hook-First Workflow**: Both `Deck` and Home radial **`Create`** (styled as **Concept 01 — The Blank Canvas**, zero boxes, inline underlined switcher, compact `Generate Hooks →` button) generate **5 distinct Hooks** (`Curiosity · Story · Fact · Bold · Value`) first so the selected hook locks the script trajectory and trains Module Learning before crafting Step 4 (`Script`).
   - **T4 `+` Dual Action (`Expand` vs `Beat` Option C)**:
     - **`Expand`**: On-demand human-touch AI elaboration inserted right below the beat above — uses **everyday analogies/relatable math** for informational/product beats (e.g., *RM100 → harga beberapa cawan kopi*) and **natural human reactions/vibe riffs** for personal story beats (e.g., *4 pagi → "Pukul 4 pagi ni pagi betul weh, semalam kita orang tak tidur."* — never stiff textbook/karangan prose). Logs silent `expandClicks` in Module Learning.
     - **`Beat` (Option C)**: Inserts a blank editable box with a compact **`✨ AI`** button inside — user can type manually, tap `✨ AI` while blank to generate a fresh non-duplicate beat (e.g., a 6th distinct fact), or type 2–3 rough keywords and tap `✨ AI` to polish into a full natural beat.
   - **Card 4 (`T4`) `Show / Hide Visual` Toggle**: Non-destructive toggle on Card 4 (also synced to Read/Teleprompter mode) that hides/shows paired `[Visual: ...]` lines without deleting stored cues, keeping Step 1 uncluttered.
   - **`AI Video` 4th Style & Auto-Switched `Shoot` Mode**: Lives in `+humbaprint → Content Defaults`, CueDeck/Create style cycler, and Step 2 Setup (`idea-detail`) alongside `Visual + Text · Voiceovers · On Camera`. Selecting `AI Video` automatically turns the `Shoot` bubble (`generateShootPlanAI`) into copy-paste-ready **9:16 AI Scene Prompts** (Veo/Kling/Sora/Runway) with 1-click Copy.
6. **Zero-Friction `+humbaprint` & `1/4 → 4/4` Indicator**:
   - Onboarding & `+humbaprint` replace `Max 5 words` with **1 sentence** (*"I create content about..."*) and **remove manual `Brand / Topic / Story` buttons**.
   - AI uses live Google Search Grounding to auto-detect real-world brands (e.g. `Public Gold`); ONLY if an unlisted/new business name (e.g. `Dinding Putih`) is not found online does AI ask **1 polite inline clarifying question** instead of guessing.
   - Replaces `Not really ↻` with **`More Angles +`** (keeps already-selected angles and replaces only unselected chips, up to 10 max).
   - Non-compulsory `1/4 → 4/4` completion state renders as a subtle **4-segment Amber Gold arc** around the Home `+humbaprint` bubble and a soft clickable **`+humbaprint not complete`** note below the Home top `+` logo (automatically hides once `4/4` is reached, including naturally after 3+ scripts via Module Learning).

---

## 3. Gemini API & Security Hygiene

- All Gemini calls flow through `geminiGenerate` in `index.html` (or a future Firebase Cloud Function proxy).
- **NEVER** hardcode a Gemini/Google API key (`AIza...`) in source code. Keep client keys strictly in device-local storage (`thumba:gemini_api_key`) until migrated to a backend proxy.
- When changing model IDs or request payloads, verify the current model availability and API schema via live docs first.

---

## 4. Reference Video Dataset Protocol (`Module Video 1, 2, 3...`)

Whenever the user uploads or points to a new `Module Video <N>` folder for Module Learning research:

1. **Continuous Numbering Before Analysis**:
   - First scan all existing `Module Video *` folders in the workspace to find the highest existing `Video <K>` number (e.g., `Module Video 1` ends at `Video 28`, so `Module Video 2` starts at `Video 29`, and so on continuously).
   - **BEFORE** running any video analysis, rename all un-numbered files (long TikTok download IDs, `ScreenRecording_*`, `export_*`, etc.) sequentially to `Video <K>.<ext>`, preserving each file's original extension (`.mp4`, `.MP4`, `.mov`, `.MOV`). Never re-number files already named `Video <K>.<ext>`.
2. **Uncut & Multi-Video Detection**:
   - During analysis, always inspect the **true logical start and end** of each video rather than assuming the file is cleanly trimmed.
   - Explicitly flag: (a) screen-recording loop tails at the start (e.g. `0:00–0:04` previous loop), (b) trailing trim tails at the end, and (c) multi-video FYP screen recordings (listing exact timestamps for each embedded video so the user can trim or split them cleanly).
3. **Report Links & Traceability**:
   - Always label every row and reference with its renamed `Video <K>` name and clickable `file://` link (URL-encoded) so the user can easily revise videos inside the project folder directly alongside the analysis.
4. **Direct Ground-Truth Video Verification (Anti-Eviction Rule)**:
   - NEVER batch multiple videos per `run_workflow` `flash` subagent — `read_file` in `flash` subagents can silently drop video bytes (`omitted: unavailable`) or evict earlier media mid-loop, causing hallucinated descriptions. Always verify/read videos **directly in the main agent** (or inspect only compressed lightweight MP4s, max 1–2 videos per turn) and confirm exact TikTok `@handle` watermark + opening hook before logging results.
5. **Shot & Scene Pacing Analysis**:
   - Always estimate `Scene Count`, `Shot Count`, `Avg Shot Duration`, and `Shot-to-Point Rhythm` (e.g., *1-shot continuous*, *1 scene = 1 point*, *rapid B-roll cuts*) for every studied video.
6. **Real-World Landscape Mindset**:
   - Treat `Module Video <N>` as a realistic late-2026 social media snapshot (mix of high-engagement and low-engagement posts), NOT "best videos to blindly copy" — note craft and retention cues objectively.
7. **Language-Agnostic & Neutral Register Guardrail (International App)**:
   - Reference videos (`Module Video 1, 2, 3...`) are studied strictly for **universal content mechanics** (structure, beat-maps, pacing, retention mechanics, shot-to-point density, and human-touch specificity) — NEVER as a language or dialect standard (`+humba` is an international app).
   - Unless the user explicitly selects/types a regional dialect in `+humbaprint`, default Malay MUST be **neutral conversational KL Bahasa Melayu** (no unrequested regional slang such as Kedah `"habaq"` or Kelantanese), default English MUST be **neutral international/US everyday English** (no Malaysian/Singlish bleed), and any other language strictly follows `+humbaprint`'s `outputLanguage` + `Target Audience` (`Local` location vs `Global`).
   - Enforce a strict script-cleanliness guardrail prohibiting stray foreign/CJK characters (e.g., `高原`) inside Latin-script outputs.
