# Preset: `panel` — Multi-Persona Customer Panel (2–3 Contrasting Humans)

**Goal:** Defeat the **"synthetic variance collapse"** pitfall found in 2026 synthetic-user research by running **2 to 3 contrasting behavioral archetypes** across the same target journey, then merging their runs to expose **Universal Friction** (issues that tripped up multiple humans!) versus archetype-specific edge cases.

**Recommended Modules:** All 7 (including `session-recorder` `merge-panel` and Phase 4 `plan-handoff`).

---

## Default 3-Persona Panel Roster

Unless the user picks a custom roster, run these **3 sharply contrasting archetypes** from [modules/persona-engine.md](../modules/persona-engine.md):

| Panelist | Archetype | Viewport | What They Uniquely Catch |
|---|---|---|---|
| **Panelist 1** | **Maya Chen — Busy Solo Owner (`Skimmer`)** | Desktop `1440×900` | First-impression clarity, jargon, everyday workflow ergonomics, competitor-baggage missing features. |
| **Panelist 2** | **David Morales — Small Business Owner (`Skeptic`)** | Desktop `1440×900` | Hidden pricing contradictions, trust/cancellation fears, unclear permissions, scary "Send/Charge" consequences. |
| **Panelist 3** | **Jordan Patel (`Impatient Mobile`)** *OR* **Sam Rivera (`Everyday Breaker`)** | Mobile `390×844` *(or Desktop for Breaker)* | Mobile cutoff/overflow, low-patience churn triggers, double-click duplicates, Back/Refresh data loss, messy input bugs. |

*(For a fast 2-person panel, pair **Skimmer** + **Skeptic** or **Skimmer** + **Mobile/Breaker**.)*

---

## Execution Protocol

1. **Choose the Shared Journey Scope:**
   - Typically either **`signup`** (all 3 panelists test cold landing → signup → onboarding → first action) OR **`single-feature`** / **`core-top-5-services`** (all 3 test the exact same 3–5 critical tasks so their wrong-turns, Patience/Trust drops, and SUS scores are directly comparable!).
2. **Create a Panel Parent Directory:**
   - `<ARTIFACT_DIR>/customer-panel-<YYYYMMDD-HHMM>/`
   - Subfolders: `panelist-1-skimmer/`, `panelist-2-skeptic/`, `panelist-3-mobile-breaker/`.
3. **Run Each Panelist Cleanly & Independently (Blindfolded!):**
   - Run sequentially (reusing clean fresh browser tabs/sessions so cookies/storage don't bleed across personas) OR via independent subagents if testing read-only/isolated flows.
   - Each panelist initializes its own `session.json` with `session-ledger.mjs init`, runs the full Dual-System + Screenshot-First loop, logs `log-note` + `log-turn` + `log-service` + `set-scores`, and renders its individual `CUSTOMER_SIMULATION_REPORT.md`.
   - **No Cross-Contamination:** Panelist 2 MUST NOT "remember" where Panelist 1 found a hidden button! Each starts genuinely blind!
4. **Merge Into a Unified Cross-Persona Panel Report:**
   ```bash
   node <SKILL_DIR>/scripts/session-ledger.mjs merge-panel \
     --sessions "<PANEL_DIR>/panelist-1-skimmer/session.json,<PANEL_DIR>/panelist-2-skeptic/session.json,<PANEL_DIR>/panelist-3-mobile-breaker/session.json" \
     --out "<PANEL_DIR>/PANEL_SIMULATION_REPORT.md"
   ```
   - Inspect the **Convergence Hotspots** table: any screen/area where **2 or more panelists** hit friction, bugs, or wrong turns becomes a **Tier-1 Priority** in Phase 4!
5. **Proceed to Phase 4 (`modules/plan-handoff.md`):**
   - Lift the blindfold and build `implementation_plan.md` prioritizing multi-persona convergence blockers first!
