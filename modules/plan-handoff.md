# Module: Plan Handoff — Phase 4 (Unblindfold & `/plan` Remediation Roadmap)

**TIMING GUARD (CRITICAL):** NEVER run this module until Phases 1–3 (the blindfolded customer browser simulation, `CUSTOMER_SIMULATION_REPORT.md`, and `session-ledger.mjs validate`) are **100% complete**. Lifting the blindfold early ruins human simulation accuracy.

---

## Purpose

Turn the raw, honest customer simulation evidence (`CHURN-POINT`, `BUG`, `UX`, `COPY`, `UI`, Wrong Turns, and `GAP` missing features) into an **approval-gated, engineering-grade Implementation Plan** — matching Antigravity's `/plan` workflow — **without editing a single line of application code until the user reviews and approves the plan**.

---

## Step-by-Step Phase 4 Procedure

### Step 4.1 · Lift the Blindfold & Inspect Workspace Rules
1. Confirm `CUSTOMER_SIMULATION_REPORT.md` (and `PANEL_SIMULATION_REPORT.md` if `panel` preset was run) is saved and validated.
2. Check if the target project workspace is available locally. *(If testing a third-party external website with no local source code, skip codebase file mapping and write a product/UX backlog plan instead!)*
3. Read any active workspace rules (e.g., `GEMINI.md`, design-system lint rules, security/auth rules, test commands) so **100% of proposed fixes obey the project's canonical standards**.

### Step 4.2 · Map Customer Findings to Exact Codebase Root Causes
For EVERY logged **`CHURN-POINT`**, **`BUG`**, **`high`/`medium` `UX`/`COPY`/`UI`** issue, and **`high` `GAP`** (Table Stakes missing feature):
1. Locate the exact source file(s), component(s), API route(s), and copy string(s) responsible (cite clickable `file://` links with line numbers!).
2. Identify the **true root cause** — especially grouping multiple customer symptoms that share one underlying fix (e.g., *"3 wording findings and 1 wrong-turn all come from the same sidebar/onboarding component"*).
3. For each **`GAP-NNN` (Missing Feature)**, assess:
   - Whether a partial or hidden capability already exists in the codebase (if yes, the fix is often **discoverability/UI wiring** rather than building from scratch!).
   - Rough engineering scope (`Small < 2h` · `Medium 1–2d` · `Large 3d+`) vs. customer impact.

### Step 4.3 · Write the Approval-Gated Implementation Plan Artifact
Write a clean, well-structured Markdown artifact at `<ARTIFACT_DIR>/implementation_plan.md` using `write_file` with:
```json
ArtifactMetadata: {
  "UserFacing": true,
  "RequestFeedback": true,
  "Summary": "Prioritized remediation and feature plan generated from Customer Simulator findings (Churn Points, Bugs, Plain-English Copy/UX Wins, Design Fixes, and Missing Features), ready for review before implementation."
}
```

Organize `implementation_plan.md` into these **5 crisp tracks**:

1. **Executive Summary & Impact Forecast**
   - Current baseline from the simulation: `SUS` score, final `Patience / Trust`, `Churn Points`, total `BUG` / `UX` / `COPY` / `UI` / `GAP` counts.
   - Expected lift after completing Tracks 1–3 vs. Track 4.

2. **Track 1 · Zero-Risk Quick Wins (Copy, Jargon & Micro-UX — Ship First)**
   - Every `COPY-NNN` and low-risk `UX-NNN` finding mapped to exact `file:line`, showing **Current Text → Proposed Plain-English Text** (and any missing reassurance/empty-state cue).

3. **Track 2 · Functional Bug Fixes & Churn-Point Blockers**
   - Every `CHURN-NNN` and `BUG-NNN` ordered by severity (`blocker → high → medium → low`).
   - For each: Customer quote, root cause (`file:line`), concrete fix approach, and required regression check.

4. **Track 3 · Visual, Design, Symmetry & Mobile Polish**
   - Every `UI-NNN` and high wrong-turn wayfinding fix, explicitly verifying compliance with project UI/design rules (e.g., `npm run audit:design` if present).

5. **Track 4 · Missing Features (`GAP` Roadmap & Decisions Needed)**
   - Grouped by Customer Expectation Tier (**Table Stakes** → **High-Value Wins** → **Nice-to-Have**).
   - For each top item: Customer's exact *"I wonder why it doesn't have…?"* question, proposed minimal lovable implementation, target files, effort estimate, and **Open Questions / Design Decisions** explicitly flagged for the user to approve, defer, or cut!

6. **Track 5 · Post-Fix Verification Plan (Close the Loop!)**
   - Automated checks (`typecheck`, unit/integration tests, design linter).
   - **Customer Re-Verification:** Re-run `customer-simulator` (`single-feature` preset or targeted re-test) on every fixed flow to confirm the simulated customer's wrong turns drop to `0` and Patience/Trust stays green.
   - **Optional Generate-Then-Freeze:** Offer to freeze any resolved `blocker`/`high` bug path into a permanent Playwright E2E regression test.

### Step 4.4 · Pause & Hand Control to the User
- **DO NOT edit application code yet!**
- Summarize only the **key open decisions** (never re-summarize the entire artifact), provide clickable links to:
  1. `implementation_plan.md` (with the interactive Proceed/Review flow)
  2. `CUSTOMER_SIMULATION_REPORT.md`
  3. `CUSTOMER_NOTES.md`
- Mention that the user can:
  - Click **Proceed** / reply which tracks to build (e.g., *"Approve Tracks 1 & 2, plus GAP-001 and GAP-003"*),
  - Run `/plan` if they want a deeper interactive planning pass on a specific Track 4 feature, or
  - **Interview the simulated customer in-character** about any finding before approving!
