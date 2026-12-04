# Preset: `mobile-customer` — On-the-Go Phone Customer Journey (`390×844`)

**Goal:** Simulate a busy, non-technical customer using the web app **on a smartphone (`390×844` viewport)** — catching mobile-only pain points that look totally fine on a desktop monitor.

**Recommended Persona:** Persona D (**Jordan Patel — Impatient On-the-Go Switcher**) or Persona C (**Elena Brooks — Cautious Everyday Customer**).

---

## Viewport Setup

- **Driver A (`chrome-devtools` MCP):** Call `resize_page` to `width: 390, height: 844` BEFORE inspecting the first screen.
- **Driver B (`browser` subagent):** Instruct the browser subagent to resize/emulate mobile viewport `390×844` (if supported in the current tab) and verify mobile layout in every screenshot.

---

## Mobile-Specific Checks (Layer Onto `signup` or Key Services)

Run the customer through either the **Sign-Up flow** OR the **top 5–8 everyday on-the-go tasks** (checking notifications/home, viewing a project/lead, checking calendar, creating/sending a quick invoice, opening a client portal/gallery/form, checking settings) while hunting specifically for:

1. **Horizontal Scroll & Cutoff (`scrollWidth > innerWidth`):** Can I accidentally swipe sideways into empty space? Are tables, forms, modals, or buttons clipped off the right edge?
2. **Thumb-Zone & Tap-Target Frustration:** Are buttons, close `×` icons, checkboxes, or dropdowns too tiny or packed so close together that a normal thumb hits the wrong thing?
3. **Navigation Drawer / Floating Dock Collisions:**
   - Is the hamburger menu easy to spot, open, and close?
   - Does a sticky top bar or floating bottom dock cover form submit buttons, last list rows, or modal footers?
4. **Form & Input Pain on a Phone:**
   - Are date/time pickers usable on a small screen?
   - Are long multi-column desktop forms collapsing cleanly into single-column cards?
   - Does opening a modal work cleanly inside `390×844` without hiding the Save/Cancel buttons off-screen?
5. **Reading Fatigue:** Paragraphs that looked fine on desktop become giant walls of text on a 390px phone screen — flag every screen that forces endless scrolling before showing the main action!
6. **Mobile Feature Gap Radar:** Ask *"What quick on-the-go action did I expect to do in 2 taps on my phone that feels painful or missing here?"* (e.g., tap-to-call/text client, quick photo upload from camera roll, quick status toggle).

Record every finding, wrong turn (`log-turn`), and Patience/Trust impact via `session-ledger.mjs`, set scores (including `--sus`), render `CUSTOMER_SIMULATION_REPORT.md`, and transition to **Phase 4 (`modules/plan-handoff.md`)** unless `audit-only` was requested.
