# customer-simulator

> **Turn any AI coding agent into a realistic, non-technical customer using your web app in a real browser — catching confusing UX, jargon, design flaws, broken flows, abandonment points, and *"I wonder why it doesn't have this…"* missing features, then automatically unblindfolding into a codebase-mapped `/plan` remediation roadmap.**

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Zero Dependencies](https://img.shields.io/badge/dependencies-zero%20(Node%2020%2B)-brightgreen.svg)](scripts/session-ledger.mjs)
[![Works With](https://img.shields.io/badge/works%20with-Antigravity%20%7C%20Claude%20Code%20%7C%20Codex%20%7C%20Cursor-informational.svg)](#installation)

---

## Why This Skill Exists (The Problem With Standard AI QA)

When you ask an AI coding agent to "test my app like a user," standard LLMs fail in four predictable ways documented across 2025–2026 HCI research:

1. **Hyper-Rationality & DOM Cheating:** Standard browser agents read the entire accessibility tree and take mathematically optimal click paths — finding buried buttons and hidden menus that real humans completely miss.
2. **Infinite Patience:** AIs politely retry a broken or confusing screen 8 times until they succeed. Real paying customers hit frustration and close the tab.
3. **Sycophancy ("Too Polite"):** Frontier models default to flattering summaries (*"Overall, a very clean and intuitive app!"*) that hide real buyer skepticism, pricing confusion, and trust anxiety.
4. **Engineer Blindness:** Because the coding agent can read your source code, it unconsciously fills in missing explanations, forgives developer jargon (`slug`, `OAuth`, `webhook`, `CNAME`, `400 payload`), and never asks *"Wait… I wonder why it doesn't let me duplicate this invoice?"*

**`customer-simulator`** solves all four with a modular, reusable **Agent Skill** + **zero-dependency behavioral ledger CLI (`scripts/session-ledger.mjs`)** that enforces a strict **Blindfold Rule** during live browser testing, simulates authentic non-technical human cognition, and lifts the blindfold **only at the end** to turn verified evidence into an approval-gated implementation plan.

---

## How It Works (4-Phase Architecture)

```text
  Your Prompt (URL + Preset + Persona)
         │
         ▼
  ┌─────────────────────────────────────────────────────────────────────┐
  │ Phase 0–1 · Configure & Initialize Live Session Ledger              │
  │  • Pick Preset (signup | full-suite | panel | single-feature |      │
  │    mobile-customer) + Behavioral Archetype + Browser Driver         │
  │  • Initialize persistent session.json + CUSTOMER_NOTES.md           │
  │  • Patience = 100/100 · Trust = 100/100 · BLINDFOLD ON              │
  └──────────────────────────────┬──────────────────────────────────────┘
                                 ▼
  ┌─────────────────────────────────────────────────────────────────────┐
  │ Phase 2 · Dual-System Live Browser Simulation (STRICT BLINDFOLD)    │
  │  • System 1 (Fast Gut): Screenshot-First above-the-fold perception  │
  │    BEFORE reading DOM; hunt by intuition & track Wrong Turns        │
  │  • Real Usage: Messy human data, reload persistence, Back/Cancel,   │
  │    Enter/Tab/Escape, rage-click slow buttons, End-Client mobile view│
  │  • System 2 (Reflect + Wonder): 4-Question Cognitive Walkthrough,   │
  │    Patience/Trust drain, CHURN-POINT alerts (<= 25), and            │
  │    "I wonder why it doesn't have…?" Missing Feature Radar           │
  │  • Zero codebase peeking · Safe human pause at SSO/CAPTCHA/payment  │
  └──────────────────────────────┬──────────────────────────────────────┘
                                 ▼
  ┌─────────────────────────────────────────────────────────────────────┐
  │ Phase 3 · Score, Report, Validate & Optional Customer Interview     │
  │  • Record Clarity, Design, Reliability, Completeness & SUS (0–100)  │
  │  • Render prioritized CUSTOMER_SIMULATION_REPORT.md (+ Panel Merge) │
  │  • Optional in-character Q&A grounded in saved session memory       │
  └──────────────────────────────┬──────────────────────────────────────┘
                                 ▼
  ┌─────────────────────────────────────────────────────────────────────┐
  │ Phase 4 · Unblindfold & Implementation Plan (/plan Handoff)         │
  │  • Lift blindfold ONLY NOW; map CHURN / BUG / UX / COPY / UI / GAP  │
  │    findings to exact codebase file:line targets & workspace rules   │
  │  • Output approval-gated implementation_plan.md (4 Tracks + Re-Test)│
  │  • ZERO code edits until you review and approve                     │
  └─────────────────────────────────────────────────────────────────────┘
```

---

## Presets & Composable Modules

### Presets (`presets/`)
| Preset | File | What It Does |
|---|---|---|
| **`signup`** | [presets/signup.md](presets/signup.md) | 7-stage cold-start customer journey: above-the-fold landing impression, pricing/trust clarity, clicking Sign Up/Trial, auth gate (pauses safely for SSO/CAPTCHA/payment), onboarding wizard, empty-workspace "now what?" test, first real action, and reload persistence. |
| **`full-suite`** | [presets/full-suite.md](presets/full-suite.md) | End-to-end utilization of **every visible service** in the app (wayfinding → real data creation → mistakes/Cancel/Back → reload persistence → edit/preview/share → cross-service handoff → **Two-Sided End-Client `390×844` mobile check** → settings/billing audit). |
| **`panel`** | [presets/panel.md](presets/panel.md) | Runs 2–3 contrasting behavioral archetypes (*Skimmer*, *Skeptic*, *Impatient Mobile / Breaker*) independently over the same flow and merges them via `merge-panel` to highlight **Multi-Persona Convergence Hotspots**. |
| **`single-feature`** | [presets/single-feature.md](presets/single-feature.md) | Focused deep-dive on one specific service, flow, or newly shipped fix (also used as the post-fix verification loop). |
| **`mobile-customer`** | [presets/mobile-customer.md](presets/mobile-customer.md) | On-the-go smartphone simulation (`390×844`) catching horizontal overflow, tiny thumb targets, buried menus, and clipped modals. |

*(Presets can be chained — e.g., `signup` followed immediately by `full-suite`.)*

### Modules (`modules/`)
All 7 modules are enabled by default and can be toggled or combined freely:

| Module | File | Role |
|---|---|---|
| **Persona Engine** | [modules/persona-engine.md](modules/persona-engine.md) | Blindfold Rule, Dual-System Fast/Slow + `Wonder` loop, 5 trait-parameterized archetypes (zero demographic stereotypes), Competitor Baggage, chaotic non-linear habits, live Patience/Trust budgets, anti-sycophancy, and post-session customer interview. |
| **UX Clarity Audit** | [modules/ux-clarity-audit.md](modules/ux-clarity-audit.md) | 5-second above-the-fold test, 4-Question Cognitive Walkthrough failure check, confusing flows (`UX`), jargon/poor wording with plain-English rewrites (`COPY`), and visual/design flaws (`UI`). |
| **Bug Hunter** | [modules/bug-hunter.md](modules/bug-hunter.md) | Dead clicks, impatient rage-click duplicate checks, mandatory reload persistence tests, messy human input validation, Back/Cancel/`Escape`/`Enter`/`Tab` checks, broken previews/404s, and silent DevTools console/HTTP 4xx–5xx capture (`BUG`). |
| **Feature Gap Radar** | [modules/feature-gap-radar.md](modules/feature-gap-radar.md) | 9 customer inner-monologue triggers (*"I wonder why it doesn't have…?"*) capturing missing features ranked as *Table Stakes*, *High-Value Wins*, or *Nice-to-Have* (`GAP`) with a strict anti-bloat filter. |
| **Browser Drivers** | [modules/browser-drivers.md](modules/browser-drivers.md) | Auto-selects **External Chrome (`chrome-devtools` MCP)** when attached (direct control + console/network telemetry) or **Antigravity's built-in `browser` subagent** out of the box via a Cognitive Customer Loop — enforcing Screenshot-First perception and safe login/CAPTCHA/payment pauses. |
| **Session Recorder** | [modules/session-recorder.md](modules/session-recorder.md) | Live structured logging to disk via `scripts/session-ledger.mjs` so zero details, quotes, or screenshots are lost across long runs. |
| **Plan Handoff** | [modules/plan-handoff.md](modules/plan-handoff.md) | Phase 4 unblindfolding: traces findings to exact codebase files, checks repo rules, and produces an approval-gated `implementation_plan.md` across 4 tracks + post-fix re-verification. |

---

## Installation

Requires **Node.js 20+** (zero `npm install` needed — `scripts/session-ledger.mjs` uses only Node built-in modules).

### Antigravity (Global — Reusable Across All Projects)
```bash
git clone https://github.com/wildwoodai/customer-simulator.git \
  ~/.gemini/config/skills/customer-simulator
```

### Antigravity (Project-Specific / Checked Into Repo)
```bash
git clone https://github.com/wildwoodai/customer-simulator.git \
  .agents/skills/customer-simulator
```

### Claude Code / Codex / Cursor / Open Agent Skills CLI
```bash
# Global Claude Code skill directory
git clone https://github.com/wildwoodai/customer-simulator.git \
  ~/.claude/skills/customer-simulator

# Or via the Agent Skills CLI
npx skills add wildwoodai/customer-simulator
```

### Verify Your Install (Self-Test)
```bash
node ~/.gemini/config/skills/customer-simulator/scripts/session-ledger.mjs --self-test
```
Expected output ends with:
```json
{
  "status": "self_test_v2_passed",
  "singleReportChecks": 14,
  "panelReportChecks": 5
}
```

---

## How to Use It

Invoke `customer-simulator` directly in plain English with your target URL (local dev server, staging, or production) and desired preset:

### 1. Test Cold-Start Sign-Up & Onboarding
> *"Use `customer-simulator` with the `signup` preset on `http://localhost:3000` as a non-technical small business owner. At the end, unblindfold and draft the implementation plan."*

### 2. Test Every Service in Your Entire App End-to-End
> *"Use `customer-simulator` with the `full-suite` preset on `http://localhost:3000`. Use every single service with realistic messy customer data, inspect any client-facing preview links on mobile, log every bug/confusing label/missing feature, and create the Phase 4 plan."*

### 3. Chain Sign-Up → Full-Suite in One Session
> *"Run `customer-simulator` chaining `signup` then `full-suite` on staging (`https://staging.example.com`). Pause whenever you hit Google SSO or Stripe Checkout so I can complete it in the browser."*

### 4. Run a Multi-Persona Customer Panel (Catch Universal Blockers)
> *"Run `customer-simulator` with the `panel` preset on `http://localhost:3000/signup` using Skimmer, Skeptic, and Impatient Mobile personas, then merge the panel report and plan fixes for every convergence hotspot."*

### 5. Quick Targeted Deep-Dive or Audit-Only Mode
> *"Run `customer-simulator` with `single-feature` on our Invoicing screen (`audit-only`, no code plan yet)."*

### 6. Interview the Simulated Customer Afterward
After the report renders, ask follow-up questions grounded in the customer's session log:
> *"Stay in character as Maya — why did you drop Trust to 45 on the billing page, and what single change would have made you subscribe today?"*

### Optional: Add a Custom App Profile
Copy [profiles/example-saas-template.md](profiles/example-saas-template.md) to `profiles/<your-app>.md` to list your local ports, staging URLs, and expected service checklist (used strictly for post-discovery coverage tracking — never to cheat the Blindfold Rule).

---

## Session Ledger CLI (`scripts/session-ledger.mjs`)

Every simulation writes real-time structured artifacts into a dedicated run folder (`session.json`, `CUSTOMER_NOTES.md`, `CUSTOMER_SIMULATION_REPORT.md`, and `screenshots/`):

```bash
# 1. Start a session
node scripts/session-ledger.mjs init \
  --out ./runs/sim-01 --preset full-suite --url http://localhost:3000 \
  --persona "Maya Chen — Solo Studio Owner (Skimmer)" --patience 75 --trust 90

# 2. Log findings live (automatically updates Patience/Trust & triggers churnAlert <= 25)
node scripts/session-ledger.mjs log-note \
  --session ./runs/sim-01/session.json \
  --type missing_feature --severity high --area "Invoicing" --url http://localhost:3000/billing \
  --quote "I wonder why it doesn't let me duplicate last week's wedding invoice?" \
  --summary "Customer expects one-click duplication for recurring packages." \
  --missing-feature "Duplicate Invoice & Save-as-Package Template action."

# 3. Track Hunt-by-Intuition wrong turns
node scripts/session-ledger.mjs log-turn \
  --session ./runs/sim-01/session.json \
  --task "Upload logo" --goal "Add logo to invoices" \
  --first-guess "Invoicing header" --actual-location "Settings -> Brand" \
  --wrong-turns 2 --steps 4 --outcome completed

# 4. Record service coverage & final scores (including System Usability Scale 0-100)
node scripts/session-ledger.mjs log-service \
  --session ./runs/sim-01/session.json --service "Invoicing" --status friction \
  --summary "Works end-to-end, but Send button causes anxiety and duplicate is missing."

node scripts/session-ledger.mjs set-scores \
  --session ./runs/sim-01/session.json \
  --clarity 7 --design 8 --reliability 6 --completeness 7 --sus 68 \
  --would-buy maybe --verdict "Promising, but needs clearer send previews and fewer wrong turns."

# 5. Render prioritized report (with Phase 4 /plan Handoff Manifest) & validate
node scripts/session-ledger.mjs render-report --session ./runs/sim-01/session.json
node scripts/session-ledger.mjs validate --session ./runs/sim-01/session.json

# 6. Merge multi-persona panel runs
node scripts/session-ledger.mjs merge-panel \
  --sessions ./runs/p1/session.json,./runs/p2/session.json,./runs/p3/session.json \
  --out ./runs/PANEL_SIMULATION_REPORT.md
```

---

## Repository Structure

```text
customer-simulator/
├── SKILL.md                              # Main skill entry point & 4-phase workflow
├── README.md                             # Project overview, setup, and usage guide
├── LICENSE                               # MIT License
├── presets/
│   ├── signup.md                         # Cold-start sign-up & onboarding preset
│   ├── full-suite.md                     # All-services end-to-end utilization preset
│   ├── panel.md                          # Multi-persona convergence panel preset
│   ├── single-feature.md                 # Single-service deep-dive & re-verification preset
│   └── mobile-customer.md                # Phone viewport (390×844) journey preset
├── modules/
│   ├── persona-engine.md                 # Blindfold Rule, Dual-System loop, 5 archetypes, anti-sycophancy
│   ├── ux-clarity-audit.md               # 5-second test, 4-Question Cognitive Walkthrough, copy/design rubric
│   ├── bug-hunter.md                     # Broken flows, rage-clicks, reload persistence, DevTools telemetry
│   ├── feature-gap-radar.md              # 9 "I wonder why it doesn't have…?" triggers & anti-bloat filter
│   ├── browser-drivers.md                # External Chrome MCP + Built-In Browser Subagent (Screenshot-First)
│   ├── session-recorder.md               # Live ledger commands & screenshot discipline
│   └── plan-handoff.md                   # Phase 4 unblindfold & approval-gated /plan roadmap
├── profiles/
│   ├── generic-auto-discover.md          # Default zero-config profile for any web app
│   └── example-saas-template.md          # Template for custom multi-app SaaS checklists
├── references/
│   └── research-foundations.md           # Open-source lineage & 2025–2026 HCI paper citations
├── resources/
│   └── report-template.md                # Output report structure reference
└── scripts/
    └── session-ledger.mjs                # Zero-dependency Node CLI ledger, panel merger & self-test
```

---

## Research Foundations & Open-Source Inspiration

See [references/research-foundations.md](references/research-foundations.md) for full details. Key influences include:
- **`neuhai/UXAgent`** (Northeastern HAI Lab + Amazon, CHI '25) — Dual-System reactive/reflective loop, `Wonder` thought stream, SUS scoring, `--wait-for-login`, and post-study interviews.
- **Zhong et al., *Synthetic Cognitive Walkthrough* (CHI '26, arXiv:2512.03568) & *PerceptUI* (2026)** — Defeating LLM hyper-rationality via bounded rationality and Cognitive Walkthrough failure-point alignment.
- **`BarganConstantin/agent-skills` (`first-user-audit`)** & **`de6eling/user-testing-agent`** — Contrasting behavioral archetypes (*Impatient*, *Skeptic*, *Mobile*, *Breaker*) and patience/reading-depth budgets.
- **`garrytan/gstack` (`/qa`, `/qa-only`)** & **`alexop/explore-qa`** — Flat-file session persistence and strict separation of blind audit vs. codebase remediation.
- **2025–2026 Synthetic User & Sycophancy Benchmarks** (*When Synthetic Users Fail*, *SycEval*, *Mind the Accuracy–Approval Gap*) — Replacing demographic stereotypes with behavioral traits and enforcing anti-sycophancy guardrails.

---

## License

[MIT](LICENSE) © 2026 Wildwood AI
