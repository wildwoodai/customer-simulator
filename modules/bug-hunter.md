# Module: Bug Hunter v2.0 (Finding Everything Plain Old Broken)

Use this module alongside normal customer usage to catch **functional bugs, broken flows, silent failures, and visual defects** — without ever dropping out of realistic human behavior.

---

## 1. Core Bug-Hunting Checks (Run Naturally on Every Feature)

1. **Dead Clicks & Impatient Double-Clicks ("Rage Clicks"):**
   - Click every primary button, key secondary button, tab, dropdown, and modal trigger relevant to your task.
   - If a Submit/Save button gives **no visual spinner or disabled state within ~1.5 seconds**, click it a second time like an impatient human — verify whether it silently duplicates records, throws an error, or locks up!
2. **The Reload Persistence Test (CRITICAL!):**
   - After creating, editing, toggling a setting, or completing a form, **refresh the browser page**.
   - If saved data vanishes, reverts, or renders `undefined` / `NaN` / `Invalid Date`, log a **`high` or `blocker` bug** immediately!
3. **Form Validation & Messy Human Inputs:**
   - Submit once with an empty required field: Does it highlight what's missing cleanly AND preserve everything else typed (or wipe the entire form?!).
   - Enter normal human formatting: apostrophes (`O'Connor`), formatted phones (`(503) 555-0148`), currency (`$4,250.00`), curly quotes, multi-line notes, emojis, and accidental trailing spaces in email fields. Flag any false rejection or corrupted display!
4. **Cancel, Backdrop Click, `Escape`, `Enter`, `Tab` & Browser Back:**
   - Press **`Enter`** inside single-line forms (does it submit cleanly?), **`Tab`** across fields (erratic focus jumps?), and **`Escape`** or backdrop click on modals (does it close cleanly without leaving a frozen overlay?).
   - Hit the browser **Back** button from detail pages and mid-wizard steps: confirm no 404s, redirect loops, or silent loss of unsaved work without warning.
5. **Broken Links, 404s, Dead Previews & Broken Assets:**
   - Click footer links, help links, breadcrumbs, "Preview", and generated client/public share links.
   - Inspect screenshots closely for broken image icons, blank iframes, raw JSON dumps, unrendered tokens (`{{clientName}}`, `undefined`, `$NaN`), or missing icons.
6. **Stuck Loaders & Sluggish Screens:**
   - Flag spinners/skeletons hanging past `~8–10s`, and log noticeable `>3s` dead pauses with zero feedback.
7. **Layout & Responsive Breakage:**
   - Watch for horizontal page overflow (`scrollWidth > innerWidth`), floating docks or sticky bars covering submit buttons, dropdowns clipped inside `overflow: hidden` containers, and overlapping mobile text.
8. **Silent Browser Console & Network Failures (Driver A — Chrome DevTools MCP):**
   - After every major page load and form submission, run `list_console_messages` and `list_network_requests`.
   - Flag uncaught JS/React hydration errors, HTTP `4xx`/`5xx` caused by normal user actions, broken 404 assets, and CORS blocks.

---

## 2. Strict Bug Reporting Standard

Every `bug` logged via `session-ledger.mjs log-note --type bug` MUST include:
- **`--severity`:** `blocker` (core journey unusable/crash/data loss) · `high` (feature fails as promised, broken preview/link, wrong totals, blocking API error) · `medium` (secondary action broken, validation quirk, visual clipping) · `low` (cosmetic glitch, minor console warning).
- **`--url`:** Exact URL where it happened.
- **`--quote`:** Pure plain-English customer reaction (zero dev jargon).
- **`--summary`:** Crisp 1-line bug title.
- **`--repro`:** Exact numbered click-by-click steps.
- **`--expected`:** What a normal customer reasonably expected.
- **`--actual`:** What actually happened on screen + `[Telemetry: ...]` if DevTools captured console/HTTP errors.
- **`--screenshot`:** Path to verified screenshot showing the broken state.

---

## 3. Re-Verify Local Dev Cold-Compiles Before Logging Flakes

If a local dev server takes 4–5 seconds compiling a route for the first time, wait briefly or retry once like a real person (*"Let me give that one more click…"*) before classifying it as broken — and if it stays broken or feels painfully sluggish with zero spinner, log it cleanly!
