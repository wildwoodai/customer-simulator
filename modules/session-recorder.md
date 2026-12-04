# Module: Session Recorder v2.0 (Live Ledger, Patience/Trust, Wrong Turns & Reporting)

Never rely on working memory across a multi-screen browser session. Persist every observation, metric, and screenshot live via [scripts/session-ledger.mjs](../scripts/session-ledger.mjs).

---

## 1. Run Directory Structure

Default location: `<ARTIFACT_DIR>/customer-sim-<YYYYMMDD-HHMM>/`

```text
customer-sim-20261203-1030/
├── session.json                    # Structured state (notes, patience/trust trajectory, turns, services, SUS)
├── CUSTOMER_NOTES.md               # Live chronological think-aloud diary & running findings log
├── CUSTOMER_SIMULATION_REPORT.md   # Prioritized report + Phase 4 /plan handoff manifest
└── screenshots/                    # Verified screenshots captured throughout the run
```

---

## 2. Live CLI Commands

### A. Initialize Before First Click
```bash
node <SKILL_DIR>/scripts/session-ledger.mjs init \
  --out "<RUN_DIR>" \
  --preset "<signup|full-suite|panel|single-feature|mobile-customer|signup+full-suite>" \
  --url "<starting-url>" \
  --persona "<archetype & persona name>" \
  --driver "<chrome-devtools|browser-subagent>" \
  --patience 100 --trust 100
```

### B. Log Every Finding, Thought, Churn Point & Delight Immediately
```bash
node <SKILL_DIR>/scripts/session-ledger.mjs log-note \
  --session "<RUN_DIR>/session.json" \
  --type "<bug|confusion|wording|design|missing_feature|churn_point|thought|delight>" \
  --severity "<blocker|high|medium|low|info>" \
  --area "<Screen or Service>" \
  --url "<exact-url>" \
  --quote "<Plain-English first-person human reaction — ZERO dev jargon>" \
  --summary "<Crisp 1-line finding summary>" \
  [--repro "<Numbered repro steps>"] \
  [--expected "<Expected behavior or plain-English copy rewrite>"] \
  [--actual "<Actual outcome + [Telemetry: console/HTTP] if any>"] \
  [--missing-feature "<Required for missing_feature: concrete capability spec>"] \
  [--patience-delta "<Optional explicit delta, e.g. -15>"] \
  [--trust-delta "<Optional explicit delta, e.g. -10>"] \
  [--screenshot "<Path to verified screenshot>"]
```

- `session-ledger.mjs` automatically updates live **`patience` (0–100)** and **`trust` (0–100)** scores on every note and returns `"churnAlert": true` the moment either meter crosses `<= 25`!
- Whenever `"churnAlert": true` triggers for the first time (or a customer hits a real abandonment wall), log an explicit `--type churn_point --severity blocker` (`CHURN-001`) capturing the exact breaking point.

**Note Type Guide & Auto-IDs:**
| `--type` | Auto ID | Purpose |
|---|---|---|
| `churn_point` | `CHURN-001` | Exact moment a real paying customer would close the tab / abandon. |
| `bug` | `BUG-001` | Broken button, crash, 404/500, lost data on refresh, duplicate on double-click, broken validation/layout. |
| `confusion` | `UX-001` | Unclear flow, buried feature, empty-state paralysis, unexpected redirect, consequence anxiety. |
| `wording` | `COPY-001` | Jargon, vague button label, contradictory pricing/terms, robotic error copy, wall of text. |
| `design` | `UI-001` | Clutter, poor hierarchy, misalignment, low contrast, clipping/overlap, false clickable affordance. |
| `missing_feature` | `GAP-001` | *"I wonder why it doesn't have…?"* customer question + concrete missing feature spec. |
| `thought` | `DIARY-001` | Chronological transition, System 1 first impression, or `Wonder` inner thought. |
| `delight` | `WIN-001` | Smooth, confidence-building moments worth preserving. |

### C. Log Task Wrong-Turns & Hunt-by-Intuition Metrics
After each discrete customer task (e.g., *"Find pricing"*, *"Create first invoice"*, *"Upload studio logo"*):
```bash
node <SKILL_DIR>/scripts/session-ledger.mjs log-turn \
  --session "<RUN_DIR>/session.json" \
  --task "<Short task name>" \
  --goal "<What the customer tried to do>" \
  --first-guess "<Where the customer looked/clicked first>" \
  --actual-location "<Where it actually lived (or 'Not found')>" \
  --wrong-turns <0..N> \
  --steps <1..N> \
  --outcome "<completed|abandoned|blocked>"
```

### D. Log Service Coverage (Mandatory in `full-suite`)
```bash
node <SKILL_DIR>/scripts/session-ledger.mjs log-service \
  --session "<RUN_DIR>/session.json" \
  --service "<Visible Service Name>" \
  --url "<url>" \
  --status "<passed|friction|broken|blocked|skipped>" \
  --summary "<1-sentence honest customer verdict>"
```

### E. Record Final Scores (Including System Usability Scale `SUS 0–100`)
```bash
node <SKILL_DIR>/scripts/session-ledger.mjs set-scores \
  --session "<RUN_DIR>/session.json" \
  --clarity <1-10> --design <1-10> --reliability <1-10> --completeness <1-10> \
  --sus <0-100> --would-buy "<yes|maybe|not-yet>" \
  --verdict "<2-3 sentence blunt, non-sycophantic customer verdict>"
```
*(SUS reference benchmarks: `<50` Awful · `50–67` Poor/Below Avg · `68` Industry Avg · `75–84` Good · `85+` Excellent.)*

### F. Render, Validate & Optional Multi-Persona Panel Merge
```bash
node <SKILL_DIR>/scripts/session-ledger.mjs render-report \
  --session "<RUN_DIR>/session.json" \
  --out "<RUN_DIR>/CUSTOMER_SIMULATION_REPORT.md"

node <SKILL_DIR>/scripts/session-ledger.mjs validate --session "<RUN_DIR>/session.json"

# For presets/panel.md (merging 2+ persona runs):
node <SKILL_DIR>/scripts/session-ledger.mjs merge-panel \
  --sessions "<RUN_1>/session.json,<RUN_2>/session.json,<RUN_3>/session.json" \
  --out "<PANEL_DIR>/PANEL_SIMULATION_REPORT.md"
```
