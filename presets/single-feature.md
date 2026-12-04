# Preset: `single-feature` — Deep-Dive Single Service or Flow Audit

**Goal:** Run a fast, thorough, non-technical customer deep-dive on **one specific service, page, or workflow** (for example: *Invoicing*, *Form Builder*, *Social Scheduler*, *Client Portal*, or *Checkout*) — ideal right after shipping a feature or fixing bugs from a prior run.

**Recommended Modules:** All 6 (or any user-requested subset).

---

## Deep-Dive Protocol (6 Focused Steps)

1. **Entry & Wayfinding Test:**
   - Start from the app's home/dashboard (not directly from a deep URL unless the user asked to test a direct share link) and try to **find** the target feature via normal navigation. Log if the label or path is unclear.
2. **First-5-Second Impression & Visual Polish:**
   - Screenshot the screen and evaluate clarity, copy, button hierarchy, contrast, alignment, and clutter.
3. **Happy-Path Real-World Task:**
   - Complete the core user goal end-to-end with realistic messy human inputs (names with apostrophes, formatted phones/currency, multi-line notes).
   - Verify visual confirmation feedback, then **reload the page** to prove persistence.
4. **Edge Cases, Mistakes & Recovery:**
   - Test empty/invalid required fields, Cancel/Close modal, browser Back button, editing an existing item, duplicating/deleting (if supported), and clicking secondary tabs/buttons/filters.
5. **External Output / Preview Check:**
   - If this feature generates a client view, email preview, shareable link, embed, or download, inspect the actual output as the end recipient!
6. **"I Wonder Why It Doesn't Have This…" Intensive Pass:**
   - Run all 9 triggers from [modules/feature-gap-radar.md](../modules/feature-gap-radar.md) specifically against this single feature to surface every natural missing capability a paying user would expect here.

Log wrong turns with `log-turn`, log the target service with `log-service`, record scores (including `--sus`) with `set-scores`, render the focused report with `render-report`, and transition to **Phase 4 (`modules/plan-handoff.md`)** unless running in `audit-only` or post-fix re-verification mode.
