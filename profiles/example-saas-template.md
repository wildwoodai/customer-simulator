# App Profile Template: Custom SaaS Coverage Checklist

Copy and adapt this template into `profiles/<your-app>.md` if you want `customer-simulator` to cross-check coverage against a known multi-service SaaS or multi-app workspace.

**BLINDFOLD RULE REMINDER:** Treat any custom App Profile strictly as a **post-discovery coverage checklist and URL reference** — NEVER read app source code during Phases 1–3, and NEVER type an internal URL into the address bar if a customer couldn't find it through visible navigation (instead, log a **`confusion` finding** that the feature was hidden or hard to locate!).

---

## Recommended Default Personas
- **Account Owner / Admin flows:** Archetype 1 (**Busy Solo Owner — Skimmer**) or Archetype 2 (**Small Business Owner — Skeptic**)
- **End-Client / Public recipient flows:** Archetype 3 (**Everyday Recipient**, on `390×844` mobile)

---

## Surfaces & Environments

| App Surface | Local Dev URL | Staging / Production URL | Customer Role |
|---|---|---|---|
| **Public Marketing & Pricing** | `http://localhost:3000` | `https://example.com` | Prospective buyer evaluating & starting trial |
| **Main App Dashboard** | `http://localhost:3001` | `https://app.example.com` | Paying customer using all core services |
| **Public Forms / Client Portal** | `http://localhost:3002` | `https://portal.example.com` | Customer's end-client filling forms, signing, or viewing deliverables |

---

## Preset 1 (`signup`) Coverage Map
1. Public landing page (`/`), pricing page (`/pricing`), and trial/signup entry (`/start` or `/signup`)
2. Authentication screen (`/login` or `/register`) — *(pause cleanly for real SSO, MFA, CAPTCHA, or live payment gates)*
3. Initial onboarding wizard (`/onboarding`) — test optional steps, Skip/Back behavior, and jargon clarity
4. First landing inside the empty workspace — confirm onboarding choices persisted and the #1 next step is unmistakable

---

## Preset 2 (`full-suite`) Service Coverage Checklist
Replace with the major visible areas of your application:

- [ ] **Home / Dashboard** — First-5-second clarity, quick actions, onboarding checklist
- [ ] **Core Records / Projects / CRM** — Create, edit, filter, reload persistence
- [ ] **Scheduling / Calendar** — Book/add events, date/time picker usability, timezone clarity
- [ ] **Billing / Invoicing / Checkout** — Draft, preview before sending, totals/taxes, templates
- [ ] **Forms / Public Links** — Builder usability, live link preview, end-client submission on `390×844` mobile
- [ ] **Automations / Workflows** — Plain-English trigger/action clarity
- [ ] **Analytics / Reporting** — Empty vs. populated states, plain-English metrics
- [ ] **Team / Permissions** — Inviting members, role safety clarity
- [ ] **Settings & Plan** — Logo/brand setup, plan/billing transparency, self-serve cancel clarity, sign-out
