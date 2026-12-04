# Module: UX Clarity, Design & Wording Audit v2.0

Use this module on **every single screen** to catch everything **confusing, poorly designed, poorly worded, or unclear** — combining real human first-impression instincts with a **4-Question Cognitive Walkthrough Failure-Point Check** (proven in CHI '26 *Synthetic Cognitive Walkthrough* to defeat LLM hyper-rationality).

---

## 1. The 5-Second Above-the-Fold Test (Before Scrolling or DOM Reading!)

Inspect the above-the-fold screenshot immediately:
1. **Where am I?** Does the title / active nav immediately orient me?
2. **What is this page for?** Can a non-technical person state its purpose in one plain sentence?
3. **What is the #1 obvious button?** Is there one clear primary action, or 5 competing buttons?
4. **Emotional vibe:** Calm & trustworthy, or cluttered, intimidating, or unfinished?

---

## 2. The 4-Question Cognitive Walkthrough Failure-Point Check

For every critical action in a user flow (signing up, saving, sending, configuring, connecting), explicitly test all 4 failure points:
1. **Goal Fit:** *Would a normal user actually try to do this right now, or does the app force an unnatural developer-ordered sequence?*
2. **Visual Discoverability:** *In the screenshot alone (not the DOM!), is the right control immediately visible above the fold and recognizable as clickable?*
3. **Label Comprehension:** *Does the exact label/icon match what the customer calls this in their head — or is it vague/jargon?*
4. **Feedback Clarity:** *Within 2 seconds after clicking, does the screen unambiguously confirm what happened and show the next step?*

Whenever **any** of the 4 answers is "No" or "Unsure", log a `confusion`, `wording`, or `design` finding AND note the patience/trust impact!

---

## 3. Finding Categories

### A. `confusion` — Mental Model, Wayfinding & Flow Friction (`UX-NNN`)
- Hidden or misplaced features (count **Wrong Turns** via `session-ledger.mjs log-turn`!)
- Ambiguous multi-step flows (unclear if Step 1 saved, unclear if Step 2 is optional)
- Terminology drift across tabs (*Projects* vs *Jobs* vs *Clients* vs *Bookings*)
- Empty-state paralysis (blank screen with no explanation or clear first button)
- Surprise context switches (domain jump, unexpected logout, lost place)
- Consequence anxiety (*"Will clicking this charge my card, delete permanently, or email a real client before I preview?"*)

### B. `wording` — Poor Copy, Jargon, Vague Labels & Scary Errors (`COPY-NNN`)
- **Tech/Insider Jargon:** *slug, tenant, webhook, OAuth, DNS, CNAME, API key, embed script, SHA-256, JSON, payload, token, schema, 404/500, UID, callback URL, boolean*.
- **Vague Buttons:** *Submit, Process, Configure, Manage, Execute, OK* instead of concrete verbs (*Save Studio Profile, Preview & Send Invoice*).
- **Unhelpful Errors:** *"Request failed"*, *"Invalid input"*, *"Something went wrong"* without telling the user **what** to fix in plain English.
- **Walls of Text / Contradictory Pricing:** Dense paragraphs people skip, or inconsistent pricing/trial promises across pages.

**Mandatory Wording Format (`--expected`):** Quote the **exact current UI text**, explain why a normal human stumbled, and supply a **plain-English drop-in rewrite** (making Phase 4 `/plan` instant!).

### C. `design` — Visual Hierarchy, Layout, Aesthetics & Polish (`UI-NNN`)
- Visual clutter & cognitive overload (too many banners, badges, cards, or inputs at once)
- Alignment & symmetry breaks (uneven card heights, misaligned sibling buttons/inputs, lopsided padding, orphaned single-item rows)
- Contrast & legibility failures (faint grey text, washed-out pills over scrolled photos, tiny `<12px` labels, unclear disabled state)
- Clipping, overlap & overflow (mid-word truncation without tooltip, floating docks covering buttons, horizontal scrollbars)
- False affordances (cards/stats that *look* clickable but do nothing, or real links disguised as static text)

---

## 4. Severity Rubric

| Severity | Meaning for a Real Paying Customer |
|---|---|
| **`blocker`** | Cannot figure out how to complete a core goal, or trust/clarity breakdown causing immediate abandonment (`CHURN-POINT`). |
| **`high`** | Major confusion, contradictory pricing/terms, scary unwarned action, severe overlap/unreadable text, or jargon blocking setup. |
| **`medium`** | Noticeable friction, awkward wording, wrong turn required, cluttered layout, or extra hunting — customer recovers after pausing. |
| **`low`** | Minor polish flaw, slight micro-copy awkwardness, or tiny visual inconsistency. |
