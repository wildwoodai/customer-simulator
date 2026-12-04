# Customer Simulation Report Template (v2.0)

`scripts/session-ledger.mjs render-report` generates this exact structure automatically from `session.json` (and `merge-panel` generates the cross-persona equivalent for `presets/panel.md`).

---

```markdown
# Customer Simulation Report — <Preset> (<Date>)

## 1. Session Overview & Behavioral Telemetry
- **Target URL / Preset / Persona / Driver / Active Modules**
- **Patience Trajectory:** 100 → <final>/100 (Lowest: <min>/100)
- **Trust Trajectory:** 100 → <final>/100 (Lowest: <min>/100)
- **Churn Points Hit:** <count>
- **Findings Totals:** Churn Points · Bugs · Confusion · Wording · Design · Missing Features · Delights

## 2. Executive Scorecard & Blunt Customer Verdict
| Dimension | Customer Rating |
|---|---|
| Clarity & Ease of Use | X / 10 |
| Design & Visual Polish | X / 10 |
| Reliability & Bug-Free Feel | X / 10 |
| Feature Completeness | X / 10 |
| **System Usability Scale (SUS)** | **XX / 100** (<Band>) |
| **Would This Customer Pay Today?** | **Yes / Maybe / Not Yet** |

> **Customer Bottom Line:** "<honest, non-sycophantic verdict>"

## 3. Churn Points — Where a Real Customer Would Close the Tab
- Highlighted list of every `CHURN-NNN` event with URL, Patience/Trust levels at the breaking point, and exact quote.

## 4. Fix This First — Blockers & High-Severity Issues
- Ranked summary table of all `blocker` and `high` defects.

## 5. Task Wayfinding & Wrong-Turn Hotspots
| Task | First Gut Guess | Actual Location | Wrong Turns | Steps | Outcome |

## 6. Service & Stage Coverage Scorecard
| Service / Stage | Status | Customer Summary | URL |

## 7. Bug Register (Things Plain Old Broken) — `BUG-NNN`
## 8. Confusion (`UX-NNN`), Poor Wording (`COPY-NNN`) & Design Flaws (`UI-NNN`)
## 9. "I Wonder Why It Doesn't Have This…" — Missing Features (`GAP-NNN`)
## 10. What Worked Well (Delights to Preserve) — `WIN-NNN`
## 11. Chronological Customer Journey Diary
## 12. Phase 4 `/plan` Handoff Manifest
- Exact item IDs grouped into Track 1 (Quick Copy/UX Wins), Track 2 (Bug & Churn Fixes), Track 3 (Design/Mobile Polish), and Track 4 (Missing Features) ready for unblindfolded codebase mapping!
```
