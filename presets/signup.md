# Preset: `signup` — New Customer Sign-Up & First-Time Onboarding

**Goal:** Simulate a brand-new, non-technical customer discovering the product cold, judging price/trust, signing up, completing onboarding, landing on the empty dashboard, and attempting their **first real win** — tracking Patience/Trust drain, Wrong Turns, `CHURN-POINT` risks, and ending with Phase 4 `/plan` handoff.

**Recommended Modules:** All 7 (`persona-engine`, `ux-clarity-audit`, `bug-hunter`, `feature-gap-radar`, `session-recorder`, `browser-drivers`, `plan-handoff`).

---

## Stage-by-Stage Customer Journey

Follow **Screenshot-First Tunnel Vision** on every stage (inspect above-the-fold screenshot BEFORE reading DOM!) and log live notes + wrong turns after each stage.

### Stage 1 · Cold Landing & 5-Second Above-the-Fold Check
- Open the landing / marketing URL at `1440×900` (do NOT scroll yet).
- **Screenshot immediately** (`01-landing-above-fold.png`) and react in System 1:
  - *"In 5 seconds, do I understand what this does for someone like me? Where do my eyes go first?"*
- Scroll and explore Pricing / FAQ / Trust cues strictly via visible links:
  - Hunt for **pricing contradictions**, hidden fees, unclear trial/cancel terms, and unexplained jargon.
  - Fire `Wonder`: *"What big pre-signup question is sitting in my head that this page never answered?"*
  - Record `log-turn` for *"Understand what it costs and how to try it."*

### Stage 2 · Clicking "Sign Up / Start Free Trial"
- Click the main visible CTA a normal human naturally clicks (`02-signup-entry.png`).
- Test any pre-signup quiz or plan selector: change an answer, hit **Back** once to check resilience, and flag confusing module/feature names you don't understand yet.

### Stage 3 · Account Creation / Authentication Gate
- Inspect the login/signup screen (`03-auth-screen.png`) for calm clarity vs. clutter.
- If a form is shown, make **1 natural human slip** (blank or slightly mistyped input) to test validation helpfulness and whether it wipes typed fields; also test pressing `Enter`.
- **Security Gate Protocol:** Never bypass real Google SSO, MFA, CAPTCHA, or live Stripe payments — log reactions up to the gate, pause for the user to complete it in the browser pane, and resume in the same tab.

### Stage 4 · Onboarding Wizard & Initial Setup
- Screenshot each step (`04-onboarding-stepN.png`).
- Enforce **4-Question Cognitive Walkthrough** + jargon allergy (*slug, domain, webhook, OAuth, Connect Express, embed script*).
- Test **Skip / Back / Optional steps** (can I skip connecting bank/social accounts cleanly without feeling stuck?).
- Fill out business profile with messy realistic persona data (`Cedar & Light Photography`, `(503) 555-0148`, `O'Connor`).
- Check progress bar accuracy and fire `Wonder` (*"What did I wish it helped me import or pre-fill right here?"*).

### Stage 5 · The "Aha Moment" / Empty Workspace Landing
- Screenshot immediately upon entering the main app (`05-first-dashboard.png`).
- **Cold-Room Test:** Do I immediately know my #1 next step, or am I staring at a wall of sidebar items paralyzed?
- Verify onboarding choices (studio name, discipline, selected services) actually persisted into the workspace.
- Click 1–2 dashboard cards/badges that *look* clickable to test false affordances.

### Stage 6 · First Tiny Real-World Win (+ Two-Sided Preview If Applicable)
- Attempt the #1 most obvious first action, using realistic data, testing `Enter` / Cancel / Save feedback (and double-clicking if slow `>1.5s` with no spinner!).
- Log `log-turn` for this first task (tracking wrong turns!).
- If it creates a shareable link/preview, open it briefly to see what a client would actually see!

### Stage 7 · Refresh & Return Reality Check → Report → Phase 4 `/plan`
- Hit **Refresh / Reload** and confirm login, onboarding data, and first created item all survive cleanly.
- Log `log-service` for each stage (`Landing & Pricing`, `Sign-Up Entry`, `Auth / Login`, `Onboarding Wizard`, `First-Time Dashboard`, `First Real Action`).
- Run `set-scores` (including **SUS 0–100**), `render-report`, `validate`, and then execute **Phase 4 (`modules/plan-handoff.md`)** to produce `implementation_plan.md`!
