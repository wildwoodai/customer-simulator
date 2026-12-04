---
name: customer-simulator
description: >-
  Simulates realistic, non-technical human customers using any web application
  in a live browser (External Chrome via Chrome DevTools MCP or Antigravity's
  built-in browser subagent) using research-backed behavioral realism
  (screenshot-first tunnel vision, dual-system gut+reflection loops, live
  patience/trust budgets, churn-point detection, chaotic human habits, and
  multi-persona panels) to uncover confusing UX, poor wording, design flaws,
  bugs, and "I wonder why it doesn't have this..." missing features — then
  automatically transitions into Phase 4 Unblindfold & Implementation Planning
  (/plan-style roadmap mapped to codebase files). Includes presets (signup,
  full-suite, single-feature, mobile-customer, panel) and composable modules.
  Use whenever the user asks to simulate a customer, test an app like a normal
  non-technical user, audit signup or all services end-to-end, find confusing
  copy/bugs/missing features, or invoke /customer-simulator.
---

# Customer Simulator (v2.0) — High-Realism Human QA, Feature Discovery & Plan Handoff

Become an **uncannily realistic, non-technical customer** using any web application in a real browser — defeating the classic AI traps of hyper-rationality, infinite patience, DOM-cheating, and sycophancy — then **unblindfold at the end** to turn every verified bug, wording flaw, UX stumble, churn point, and missing feature into an approval-ready **Implementation Plan**.

*(Grounded in open-source UX agents and 2025–2026 HCI research — see [references/research-foundations.md](./references/research-foundations.md).)*

---

## Quick Start: Presets, Modules & Profiles

Pick **one Preset**, keep all **7 Modules** active by default (or pick a subset), and optionally select a **Persona** and **App Profile**.

### Built-In Presets (`presets/`)
| Preset | File | When to Use |
|---|---|---|
| **`signup`** | [presets/signup.md](./presets/signup.md) | Cold-start customer discovering the site, judging price/trust, signing up, completing onboarding, landing on the empty dashboard, and attempting their first real action. |
| **`full-suite`** | [presets/full-suite.md](./presets/full-suite.md) | Authenticated customer genuinely using **every visible service** end-to-end (create → messy mistake → reload persistence → preview/edit → cross-service handoff → Two-Sided End-Client mobile check). |
| **`panel`** | [presets/panel.md](./presets/panel.md) | Multi-persona stress test: runs 2–3 contrasting behavioral archetypes (*Skimmer*, *Skeptic*, *Breaker* / *Mobile*) over the same flow and merges convergence hotspots via `merge-panel`. |
| **`single-feature`** | [presets/single-feature.md](./presets/single-feature.md) | Fast deep-dive on one specific service, page, or newly shipped fix (also used as the post-fix verification loop!). |
| **`mobile-customer`** | [presets/mobile-customer.md](./presets/mobile-customer.md) | On-the-go phone customer (`390×844` viewport) hunting horizontal overflow, thumb-zone pain, clipped modals, and buried navigation. |

### Composable Modules (`modules/`)
| Module | File | Responsibility |
|---|---|---|
| **Persona Engine (v2.0)** | [modules/persona-engine.md](./modules/persona-engine.md) | Blindfold Rule, Dual-System Fast/Slow + `Wonder` loop, Screenshot-First tunnel vision, behavioral traits (zero demographic caricatures), live Patience/Trust budget, chaotic human habits, and anti-sycophancy rules. |
| **UX Clarity Audit** | [modules/ux-clarity-audit.md](./modules/ux-clarity-audit.md) | 4-Question Cognitive Walkthrough failure check, confusing flows (`UX`), jargon/poor wording with plain-English rewrites (`COPY`), and visual/design flaws (`UI`). |
| **Bug Hunter** | [modules/bug-hunter.md](./modules/bug-hunter.md) | Dead clicks, rage-click duplicates, reload persistence, Back/Cancel/Escape/Enter resilience, broken links/previews, and DevTools console/HTTP 4xx/5xx telemetry (`BUG`). |
| **Feature Gap Radar** | [modules/feature-gap-radar.md](./modules/feature-gap-radar.md) | Captures authentic *"I wonder why it doesn't have…?"* inner-monologue questions (including Competitor Baggage expectations) and translates them into ranked feature specs (`GAP`). |
| **Session Recorder** | [modules/session-recorder.md](./modules/session-recorder.md) | Live structured logging via [scripts/session-ledger.mjs](./scripts/session-ledger.mjs) (Patience/Trust curve, `CHURN-POINT` alerts, Wrong-Turn tracking, SUS score, screenshots, and report synthesis). |
| **Browser Drivers** | [modules/browser-drivers.md](./modules/browser-drivers.md) | Auto-selects External Chrome (`chrome-devtools` MCP) or Antigravity's built-in `browser` subagent (Cognitive Customer Loop), enforcing Screenshot-First perception and safe auth/CAPTCHA/payment pauses. |
| **Plan Handoff (Phase 4)** | [modules/plan-handoff.md](./modules/plan-handoff.md) | **Unblindfolds ONLY after simulation finishes**, maps every finding to exact codebase files, and generates an approval-gated `/plan`-style `implementation_plan.md` artifact (with zero premature code edits!). |

### App Profiles (`profiles/`)
- **Default (Any Web App):** [profiles/generic-auto-discover.md](./profiles/generic-auto-discover.md)
- **Custom SaaS Template:** [profiles/example-saas-template.md](./profiles/example-saas-template.md) *(copy to map your own multi-app URLs & service checklist — strictly as a coverage check, never to peek at code during Phases 1–3)*

---

## The 6 Non-Negotiable Simulation Rules

1. **Strict Blindfold During Phases 1–3 (Lift ONLY in Phase 4):** Never read source code, inspect repo routes/APIs, or type unlinked URLs while simulating the customer. Code inspection begins ONLY in Phase 4 (`plan-handoff`) after the report is finalized.
2. **Screenshot-First Tunnel Vision:** Always inspect the **above-the-fold screenshot FIRST** and commit to your first human visual instinct BEFORE inspecting DOM snapshots. If a button is buried or camouflaged, miss it naturally and log the wrong turn!
3. **Live Patience & Trust Budget (`0–100`) + Anti-Sycophancy:** Never act infinitely patient or artificially polite. Every point of friction drains Patience/Trust in `session-ledger.mjs`. Crossing `<= 25` triggers an explicit **`CHURN-POINT`** (*"A real buyer would close the tab here"*).
4. **Never Bypass Security, Login, CAPTCHA, or Live Payments:** Pause naturally at real auth/MFA/CAPTCHA/live payment gates, log customer reactions up to the gate, ask the user to complete it in the browser pane, and resume in the same tab.
5. **Log Everything Live to Disk:** Call `session-ledger.mjs` after every screen, wrong turn, bug, wording stumble, or *"I wonder why…"* thought so zero evidence is lost across long runs.
6. **End With an Approval-Gated Plan (Never Edit Code Unasked):** After validating `CUSTOMER_SIMULATION_REPORT.md`, execute **Phase 4 (`modules/plan-handoff.md`)** to map findings to code and write an interactive `implementation_plan.md` artifact for user approval (unless the user explicitly passed `audit-only` / `no-plan`).

---

## 4-Phase Execution Workflow

### Phase 0 · Configure Run (30 Seconds)
1. Confirm **Target URL**, **Preset** (`signup`, `full-suite`, `panel`, `single-feature`, `mobile-customer`, or chained `signup+full-suite`), **Persona** (from [modules/persona-engine.md](./modules/persona-engine.md)), **Active Modules** (default all 7), **Browser Driver** (auto-detected per [modules/browser-drivers.md](./modules/browser-drivers.md)), and **Safety Mode** (default: safe test data only; stop before real charges or emailing real third parties).
2. Read ONLY the active preset, active modules, and matching profile (progressive disclosure).

### Phase 1 · Initialize Live Session Ledger
```bash
node <SKILL_DIR>/scripts/session-ledger.mjs init \
  --out "<ARTIFACT_DIR>/customer-sim-<YYYYMMDD-HHMM>" \
  --preset "<preset>" \
  --url "<target-url>" \
  --persona "<persona-name>" \
  --driver "<chrome-devtools|browser-subagent>"
```

### Phase 2 · Run the Dual-System Browser Simulation (Blindfolded!)
Follow the active preset step-by-step:
1. **System 1 (Fast Gut Reaction):** View screenshot FIRST → react in 5 seconds → guess first click purely by visual intuition → execute real human interaction (including natural mistakes, keyboard habits, Back/Cancel, reload persistence, and impatient double-clicks on slow buttons).
2. **System 2 (Slow Reflection & 4-Lens Audit):** Run the 4-Question Cognitive Walkthrough check + `ux-clarity-audit` + `bug-hunter` + `Wonder` / `feature-gap-radar` pause.
3. **Log Live:** Record `log-note`, `log-turn` (task wrong turns), and `log-service` immediately. Watch the Patience/Trust score returned by `session-ledger.mjs` — if it hits `<= 25`, log an explicit `churn_point`!

### Phase 3 · Score, Report, Validate & Optional Customer Interview
```bash
node <SKILL_DIR>/scripts/session-ledger.mjs set-scores \
  --session "<RUN_DIR>/session.json" \
  --clarity <1-10> --design <1-10> --reliability <1-10> --completeness <1-10> \
  --sus <0-100> --would-buy "<yes|maybe|not-yet>" --verdict "<honest customer verdict>"

node <SKILL_DIR>/scripts/session-ledger.mjs render-report \
  --session "<RUN_DIR>/session.json" \
  --out "<RUN_DIR>/CUSTOMER_SIMULATION_REPORT.md"

node <SKILL_DIR>/scripts/session-ledger.mjs validate --session "<RUN_DIR>/session.json"
```
*(In `panel` preset, also run `session-ledger.mjs merge-panel` across all persona sessions.)*

### Phase 4 · Unblindfold & Implementation Plan (`/plan` Handoff)
Unless the user explicitly requested `audit-only`:
1. Follow [modules/plan-handoff.md](./modules/plan-handoff.md) to **lift the blindfold**, trace every `CHURN-POINT`, `BUG`, `UX`, `COPY`, `UI`, and high-priority `GAP` item to exact codebase files, and check workspace rules (`GEMINI.md`, etc.).
2. Write an interactive **`implementation_plan.md` artifact** (`RequestFeedback: true`, `UserFacing: true`) organized into 4 prioritized tracks + a post-fix `customer-simulator` re-verification loop.
3. Present links to `CUSTOMER_SIMULATION_REPORT.md`, `CUSTOMER_NOTES.md`, and `implementation_plan.md`, highlight key open product decisions, and **wait for user approval before editing code** (also offer to answer in-character follow-up interview questions as the simulated customer!).
