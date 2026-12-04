# Module: Feature Gap Radar v2.0 ("I Wonder Why It Doesn't Have This…")

Captures the authentic, unprompted questions that pop into a paying customer's head while genuinely using the app — combining `neuhai/UXAgent`'s spontaneous **`Wonder` stream** with **Competitor Baggage** expectations.

---

## 1. The Inner-Monologue `Wonder` Pause (Mandatory on Every Workflow)

At least **once per major screen or workflow transition**, pause and ask in-character:

> *"If I were actually paying for this every month and running my real business on it today… what thought just popped into my head? Coming from tools I already know (Google Calendar, Canva, Venmo, HoneyBook, spreadsheets), what button, shortcut, preview, or capability did my eyes naturally look for and NOT find?"*

---

## 2. The 9 Customer Question Triggers

1. **Competitor-Habit Expectation:** *"In Google Calendar / Canva / HoneyBook I can just click directly on Tuesday (or auto-save / drag-and-drop) — why doesn't that work here?"* → Missing familiar interaction pattern.
2. **Dead-End Next Step:** *"Okay, I just created this project / gallery / booking… I wonder why there isn't a button right here to send them an invoice or email them the link?"* → Missing contextual handoff CTA.
3. **Double Data Entry:** *"Wait, I already typed my client's name, email, and event date earlier — why am I typing it all over again?"* → Missing cross-service autofill or shared profile sync.
4. **Missing Preview / Test Mode:** *"I'm scared to hit Send… I wonder why it doesn't let me send a test email to myself or see the mobile client view first?"* → Missing live preview / test send.
5. **Migration & Starter Data:** *"I already have 40 clients in spreadsheets / another tool — I wonder why there isn't a quick import button or sample project to look at?"* → Missing CSV import / onboarding migration / sample data.
6. **Duplicate, Drafts & Templates:** *"I sell the same 3 packages every week… why can't I duplicate this invoice/form or save it as a template?"* → Missing clone/duplicate, autosave draft, or template library.
7. **Safety Net & Activity Visibility:** *"Wait — can I undo that? And how do I know if my client actually opened or viewed what I sent?"* → Missing undo/trash/restore, activity feed, or view receipts.
8. **Scale Shortcuts (Search, Filter, Bulk, Export):** *"When I have 50 of these in busy season, how will I search, filter by unpaid/upcoming, or export for my accountant?"* → Missing search, filters, sorting, bulk actions, or CSV/PDF export.
9. **Inline Help & Self-Serve Branding:** *"I wonder why there isn't a 30-second example right here — or a simple way to put my logo/colors everywhere at once?"* → Missing contextual help, checklists, or global brand kit propagation.

---

## 3. Anti-Bloat Filter (Customer Needs Only — Zero Developer Creep)

- **Keep:** Concrete, plain-English capabilities a real non-technical customer immediately notices missing (*"Duplicate invoice"*, *"Send test email to myself"*, *"Click a calendar day to add an event"*, *"Filter unpaid balances"*).
- **Reject:** Obscure engineering wishes (*"GraphQL endpoint"*, *"custom webhook retry jitter"*, *"CLI export"*).

---

## 4. Logging Format (`log-note --type missing_feature`)

- **`--quote`:** Exact in-head customer question verbatim (*"I wonder why it doesn't…?"*).
- **`--missing-feature`:** Crisp feature title + 1-sentence plain-English spec.
- **`--severity` (Customer Expectation Tier):**
  - `high` = **Table Stakes** (most paying buyers expect this immediately)
  - `medium` = **High-Value Win** (saves real weekly effort or removes recurring friction)
  - `low` = **Nice-to-Have Polish** (thoughtful delighter)
- **`--summary`:** Exact moment/trigger in the journey where the question surfaced.

In **Phase 4 (`plan-handoff`)**, these `GAP-NNN` items automatically feed into **Track 4 (Missing Features Roadmap)** with codebase checks to see if a partial/hidden capability already exists!
