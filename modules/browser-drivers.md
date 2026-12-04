# Module: Browser Drivers v2.0 (External Chrome & Built-In Browser Subagent)

This skill supports **two live browser backends** and automatically selects the best one available. **NEVER** replace real browser usage with `curl`, `fetch`, HTML scraping, or direct backend API calls.

---

## Automatic Driver Selection Order

1. **Driver A — External Chrome via `chrome-devtools` MCP (Preferred when attached)**
   - **Detect:** Check if a Chrome DevTools MCP server is listed in `<mcp_servers>` (`new_page`, `navigate_page`, `take_snapshot`, `take_screenshot`, `click`, `fill`, `list_console_messages`, `list_network_requests`, `resize_page`).
   - **Why it is ideal:** Direct Gemini Neon control with zero handoff loss + automatic silent console error & failed HTTP 4xx/5xx telemetry + instant desktop/mobile viewport switching.

2. **Driver B — Antigravity Built-In `browser` Subagent (Zero-Config Universal Default)**
   - **Detect:** Use whenever `chrome-devtools` MCP is not attached, OR whenever the user explicitly prefers the internal Antigravity browser pane.

---

## CRITICAL UPGRADE · Screenshot-First Tunnel Vision Protocol (Both Drivers!)

To defeat the LLM **"hyper-rationality / DOM-cheating"** flaw documented in CHI '26 (*Synthetic Cognitive Walkthrough*), **ALWAYS follow this exact perception order on every new screen**:

1. **Step 1 — Capture & Inspect Above-the-Fold Screenshot FIRST:**
   - Capture the viewport screenshot (NOT full-page first — real humans only see what fits on their screen above the fold!).
   - Inspect it with `read_file` BEFORE reading any full DOM/accessibility snapshot!
   - Commit immediately in your head (System 1): *"What catches my eye? What looks like the main button? Where would a normal human click?"*
2. **Step 2 — Only THEN Read Interactive Snapshot to Execute Your Human Choice:**
   - Use `take_snapshot` (Driver A) or the subagent's element lookup (Driver B) ONLY to click/fill the control you visually decided to use — OR to consciously scroll down because you noticed *"Hmm, I don't see what I'm looking for above the fold, let me scroll."*
   - **Never** click an invisible, off-screen, or visually camouflaged control just because it existed in the accessibility tree! If you only spotted it because of DOM inspection, log a **`design` / `confusion` finding** instead!

---

## Operating Driver A: External Chrome (`chrome-devtools` MCP)

1. **Launch & Size Viewport:**
   - Open `new_page` at the target URL.
   - `resize_page`: `1440×900` for desktop presets (`signup`, `full-suite`, `single-feature`), or `390×844` for `mobile-customer` and **Two-Sided End-Client** link checks.
2. **Per-Screen Human Loop:**
   - Wait briefly for visual settle.
   - **Screenshot First:** `take_screenshot` into `<RUN_DIR>/screenshots/<nn>-<slug>.png` → inspect visually via `read_file` → form System 1 gut reaction.
   - **Interact:** `take_snapshot` → click/fill/press_key (`Enter`, `Tab`, `Escape`) / scroll like a human.
   - **Silent Bug Telemetry Sweep (After Every Page Load or Submit):**
     - `list_console_messages` (uncaught exceptions, React hydration mismatches, errors)
     - `list_network_requests` (HTTP `>= 400`, broken images/assets, stalled/aborted fetches)
     - Keep technical telemetry strictly inside `--actual` (`[Telemetry: ...]`), never in the customer's human quote!

---

## Operating Driver B: Built-In `browser` Subagent (Cognitive Customer Loop)

Prevent "delegation drift" by keeping **Gemini Neon (main thread) as the Customer Brain** and the persistent `browser` subagent as **Customer Eyes & Hands**:

- Invoke `browser` ONCE via `invoke_subagent(TypeName="browser", Role="Simulated Customer Browser", ...)` and reuse the **same** subagent via `send_message` for the entire session so cookies/login state persist.
- **Model Rule:** Pass `Model: "inherit"` if the user explicitly asked for Gemini Neon inside the browser subagent; otherwise pass `Model: "flash"` and keep **100% of persona psychology, UX evaluation, copy critique, patience tracking, and missing-feature ideation in the main Gemini Neon agent** via focused micro-turns!
- Leave the `browser` subagent idle when finished (do not kill it so the user can inspect the open tab or ask follow-ups).
- **Mandatory `BROWSER_HOST_FACTS` Check:** Only treat URLs and screenshots verified in `BROWSER_HOST_FACTS` as real evidence, and always visually inspect the verified screenshot via `read_file` BEFORE planning the next turn!

### Micro-Turn Prompt Template for `browser` Subagent
```text
You are the EYES AND HANDS for a non-technical customer testing <TARGET_URL>.
Do NOT read codebase files, do NOT guess unlinked URLs, and do NOT invent workarounds a normal person wouldn't try.

CURRENT CUSTOMER INTENT (1 human step):
<Exact 1-2 sentence goal in plain English, e.g., "Open the landing page at 1440x900, do NOT scroll yet, take an above-the-fold screenshot, and tell me verbatim what headlines, prices, and buttons are immediately visible.">

INSTRUCTIONS FOR THIS TURN:
1. Perform ONLY the intent above using visible UI controls. If something fails, takes > 2s with no visual feedback, hangs > 8s, or asks for login/CAPTCHA/payment, STOP immediately and report it.
2. Take a clear screenshot of the resulting screen (and of any error/modal/broken layout).
3. Return a factual, verbatim observation report:
   - Exact page URL & title
   - Exact visible above-the-fold headings, primary buttons, form labels, placeholders, helper text, and any error/toast messages (verbatim!)
   - Response time impression (instant / sluggish > 2s / hung) and anything clipped, overlapped, or visually broken
   - Any visible console/page errors or broken images noticed
   - Wait for my next instruction before taking further actions.
```

---

## Handling Auth, MFA, CAPTCHA, Email Verification & Payment Gates

1. **NEVER** solve or bypass a CAPTCHA, anti-bot gate, OAuth restriction, or live payment wall.
2. **Authorized Test Mode:** Use local preview/reviewer login or Stripe test mode ONLY if explicitly authorized by the user — and still critique its UX!
3. **Human-in-the-Loop Pause (`--wait-for-login` pattern):** Log all reactions up to the gate, pause cleanly, ask the user to complete the gate directly in the browser pane, and resume in the **same tab** once they reply.

---

## Two-Sided End-Client Mobile Handoff (Important!)

When the simulated owner creates a shareable client link (inquiry form, booking link, invoice, contract, portal, gallery, or video link):
- Copy the visible share URL produced by the UI.
- Open it in a **fresh unauthenticated context / tab** (or after noting whether it works cleanly) at **`390×844` mobile viewport** and briefly switch to **Archetype 3 (Elena Brooks — Everyday Recipient)** to judge what the *customer's customer* actually sees!
