# Research Foundations & Open-Source Architectural Lineage

`customer-simulator` v2.0 synthesizes proven design patterns from open-source browser UX agents, AI coding-agent QA skills, and 2025–2026 HCI research on LLM-simulated usability testing.

---

## 1. Open-Source GitHub Repositories Studied

| Project | Core Architectural Pattern Adopted |
|---|---|
| **`neuhai/UXAgent`** *(Northeastern HAI Lab + Amazon, CHI 2025)* | **Dual-System Cognitive Loop** (`src/simulated_web_agent/`): Fast reactive loop (`perception → plan → act`) paired with a slow reflective loop (`memory → reflection → wonder`). Adopted directly via Screenshot-First gut instincts (System 1) + periodic reflection & spontaneous `Wonder` thoughts (System 2), **System Usability Scale (SUS)** scoring, `--wait-for-login` human-in-the-loop gates, and **post-session in-character interviews**. |
| **`BarganConstantin/agent-skills` (`first-user-audit`)** | **Contrasting Behavioral Lenses**: *Impatient*, *Skeptic*, *Mobile*, and *Breaker* personas rather than one overly polite average tester. Adopted into our `persona-engine` archetypes and `panel` multi-persona preset. |
| **`de6eling/user-testing-agent`** | **Trait-Based Patience & Reading-Depth Budgets**: Quantifying patience decay and shallow reading so the simulated user actually experiences fatigue and hits realistic abandonment points instead of retrying endlessly. |
| **`garrytan/gstack` (`/qa`, `/qa-only`, `/browse`)** | **Flat-File Persistent State & Audit-Then-Fix Separation**: Persisting structured session state to disk (`session.json` + `.md`) and strictly separating blind exploratory auditing (`/qa-only` = Phases 1–3) from codebase diagnosis, planning, and re-verification (Phase 4 `plan-handoff`). |
| **`alexop/explore-qa` & `microsoft/playwright` Test Agents** | **Charter-Driven Exploratory QA + Generate-Then-Freeze Option**: Running unscripted goal charters with screenshot proof, then optionally freezing resolved bugs into permanent Playwright regression tests during Phase 4 planning. |

---

## 2. Empirical 2025–2026 HCI Papers & Failure Modes Mitigated

1. **Defeating "Hyper-Rationality / Super-Optimal Paths"**
   - *Source:* Zhong et al., *"Synthetic Cognitive Walkthrough: Aligning Large Language Model Performance with Human Cognitive Walkthrough"* (arXiv:2512.03568 / CHI '26) & *"PerceptUI: LLM Agents as Human-Aligned Synthetic Users for UI/UX Evaluation"* (2026).
   - *Finding:* Vanilla multimodal LLMs complete tasks *more easily* than real humans and miss real usability bugs because they read entire DOM trees logically and take mathematically optimal paths.
   - *Our Mitigation:* **Screenshot-First Tunnel Vision** (commit to visual eye-line BEFORE reading DOM snapshots), **Wrong-Turn Tracking** (`log-turn`), **4-Question Cognitive Walkthrough Failure-Point Check** on every critical action, and explicit bounded rationality constraints.

2. **Preventing Demographic Caricatures & Variance Collapse**
   - *Source:* *"When Synthetic Users Fail: A Cross-Domain Benchmark of LLM-Simulated Human Survey Responses"* (July 2026) & *"The User Who Is Not There"* (Arcoverde, Nov 2026).
   - *Finding:* Prompting with demographic stereotypes distorts responses and collapses natural variance into a polite consensus; synthetic agents should be treated as **high-leverage exploratory friction & bug finders**, not a total substitute for real human validation on high-stakes pricing/positioning decisions.
   - *Our Mitigation:* Parameterize personas by **behavioral traits** (`reading_depth`, `patience_budget`, `prior_tools`, `risk_aversion`, `chaos_habits`) rather than demographic clichés, support **Multi-Persona Panel Mode (`presets/panel.md`)** to expose variance, and include an honest epistemic note in reports.

3. **Eliminating LLM Sycophancy ("Too Polite" Usability Testers)**
   - *Source:* *SycEval* (2025), *Challenging the Evaluator* (Sep 2025), *Be Friendly, Not Friends* (Feb 2026), and *Mind the Accuracy–Approval Gap* (Nov 2026).
   - *Finding:* Models default to flattering, agreeable summaries (*"Overall, a very clean and intuitive app!"*) that mask real buyer hesitation and drop-off triggers.
   - *Our Mitigation:* **Strict Anti-Sycophancy Rule** in `persona-engine.md` — ban generic compliments, enforce blunt buyer honesty, deduct real Patience/Trust points on friction, and flag explicit `CHURN-POINT` abandonment moments.
