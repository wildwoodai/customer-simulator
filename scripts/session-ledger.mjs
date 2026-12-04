#!/usr/bin/env node
/**
 * Customer Simulator v2.0 — Live Session Ledger, Behavioral Meters & Report Renderer
 * Zero-dependency Node.js CLI (Node 20+) tracking:
 *   - Structured findings (CHURN, BUG, UX, COPY, UI, GAP, DIARY, WIN)
 *   - Live Patience (0-100) & Trust (0-100) budgets with automatic Churn-Point alerts
 *   - Task Wayfinding & Wrong-Turn metrics (log-turn)
 *   - Service Coverage Scorecard (log-service)
 *   - System Usability Scale (SUS 0-100) & executive verdict (set-scores)
 *   - Phase 4 /plan Handoff Manifest (render-report)
 *   - Multi-Persona Convergence Report (merge-panel)
 */

import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const VALID_TYPES = new Set([
  "churn_point",
  "bug",
  "confusion",
  "wording",
  "design",
  "missing_feature",
  "thought",
  "delight",
]);

const VALID_SEVERITIES = new Set(["blocker", "high", "medium", "low", "info"]);
const VALID_SERVICE_STATUSES = new Set([
  "passed",
  "friction",
  "broken",
  "blocked",
  "skipped",
]);
const VALID_TURN_OUTCOMES = new Set(["completed", "abandoned", "blocked"]);
const VALID_WOULD_BUY = new Set(["yes", "maybe", "not-yet"]);

const ID_PREFIX = {
  churn_point: "CHURN",
  bug: "BUG",
  confusion: "UX",
  wording: "COPY",
  design: "UI",
  missing_feature: "GAP",
  thought: "DIARY",
  delight: "WIN",
};

const SEVERITY_RANK = {
  blocker: 0,
  high: 1,
  medium: 2,
  low: 3,
  info: 4,
};

const DEFAULT_MODULES = [
  "persona-engine",
  "ux-clarity-audit",
  "bug-hunter",
  "feature-gap-radar",
  "session-recorder",
  "browser-drivers",
  "plan-handoff",
];

// Default behavioral budget impact per (type, severity)
function defaultMeterDeltas(type, severity) {
  if (type === "delight") return { patience: 6, trust: 8 };
  if (type === "thought") return { patience: 0, trust: 0 };
  if (type === "churn_point") return { patience: -15, trust: -15 };
  if (type === "missing_feature") {
    if (severity === "high" || severity === "blocker") return { patience: -5, trust: -4 };
    if (severity === "medium") return { patience: -2, trust: -2 };
    return { patience: 0, trust: 0 };
  }
  if (type === "bug") {
    if (severity === "blocker") return { patience: -30, trust: -25 };
    if (severity === "high") return { patience: -18, trust: -15 };
    if (severity === "medium") return { patience: -10, trust: -8 };
    return { patience: -4, trust: -3 };
  }
  if (type === "confusion") {
    if (severity === "blocker") return { patience: -25, trust: -20 };
    if (severity === "high") return { patience: -14, trust: -12 };
    if (severity === "medium") return { patience: -8, trust: -5 };
    return { patience: -3, trust: -2 };
  }
  if (type === "wording") {
    if (severity === "blocker") return { patience: -20, trust: -22 };
    if (severity === "high") return { patience: -12, trust: -14 };
    if (severity === "medium") return { patience: -8, trust: -6 };
    return { patience: -3, trust: -2 };
  }
  if (type === "design") {
    if (severity === "blocker") return { patience: -20, trust: -15 };
    if (severity === "high") return { patience: -12, trust: -10 };
    if (severity === "medium") return { patience: -6, trust: -4 };
    return { patience: -2, trust: -2 };
  }
  return { patience: 0, trust: 0 };
}

function clamp(n, min, max) {
  return Math.max(min, Math.min(max, n));
}

function fail(msg) {
  console.error(`Error: ${msg}`);
  process.exit(1);
}

function parseArgs(argv) {
  const positional = [];
  const flags = {};
  for (let i = 0; i < argv.length; i += 1) {
    const token = argv[i];
    if (token.startsWith("--")) {
      const eqIdx = token.indexOf("=");
      if (eqIdx !== -1) {
        const key = token.slice(2, eqIdx);
        flags[key] = token.slice(eqIdx + 1);
      } else {
        const key = token.slice(2);
        const next = argv[i + 1];
        if (next === undefined || (next.startsWith("--") && isNaN(Number(next)))) {
          flags[key] = true;
        } else {
          flags[key] = next;
          i += 1;
        }
      }
    } else {
      positional.push(token);
    }
  }
  return { positional, flags };
}

function nowIso() {
  return new Date().toISOString();
}

function escapeTable(val) {
  return String(val ?? "")
    .replace(/\r?\n/g, " ")
    .replace(/\|/g, "\\|")
    .trim();
}

function toFileUrl(filePath) {
  const abs = path.resolve(filePath);
  const encoded = abs
    .split(path.sep)
    .map((seg, idx) => (idx === 0 && seg === "" ? "" : encodeURIComponent(seg)))
    .join("/");
  return `file://${encoded.startsWith("/") ? encoded : `/${encoded}`}`;
}

function formatScreenshotLink(screenshotPath, sessionFilePath) {
  if (!screenshotPath) return "";
  const resolved = path.isAbsolute(screenshotPath)
    ? screenshotPath
    : path.resolve(path.dirname(sessionFilePath), screenshotPath);
  const label = path.basename(resolved);
  return `[${label}](${toFileUrl(resolved)})`;
}

function ensureMeters(data) {
  if (!data.meters) {
    data.meters = {
      initialPatience: 100,
      initialTrust: 100,
      patience: 100,
      trust: 100,
      minPatience: 100,
      minTrust: 100,
      churnThreshold: 25,
      churnAlerted: false,
    };
  }
  if (!Array.isArray(data.turns)) data.turns = [];
  if (!Array.isArray(data.services)) data.services = [];
  if (!Array.isArray(data.notes)) data.notes = [];
  return data.meters;
}

function loadSession(sessionPath) {
  if (!sessionPath) fail("Missing required flag --session <path/to/session.json>");
  const abs = path.resolve(sessionPath);
  if (!fs.existsSync(abs)) fail(`Session file not found: ${abs}`);
  try {
    const data = JSON.parse(fs.readFileSync(abs, "utf8"));
    ensureMeters(data);
    return { abs, data };
  } catch (err) {
    fail(`Invalid JSON in ${abs}: ${err.message}`);
  }
}

function saveSession(absPath, data) {
  data.updatedAt = nowIso();
  fs.writeFileSync(absPath, `${JSON.stringify(data, null, 2)}\n`, "utf8");
}

function nextIdForType(session, type) {
  const prefix = ID_PREFIX[type];
  const count = session.notes.filter((n) => n.type === type).length + 1;
  return `${prefix}-${String(count).padStart(3, "0")}`;
}

function severityBadge(sev) {
  switch (sev) {
    case "blocker":
      return "BLOCKER";
    case "high":
      return "HIGH";
    case "medium":
      return "MEDIUM";
    case "low":
      return "LOW";
    default:
      return "INFO";
  }
}

function gapTierLabel(sev) {
  if (sev === "blocker" || sev === "high") return "Table Stakes (High Expectation)";
  if (sev === "medium") return "High-Value Win";
  return "Nice-to-Have Polish";
}

function susBand(sus) {
  if (sus === null || sus === undefined) return "Not Rated";
  if (sus >= 85) return "Excellent";
  if (sus >= 75) return "Good";
  if (sus >= 68) return "Average";
  if (sus >= 50) return "Poor / Below Average";
  return "Awful / High Abandonment";
}

function parseOptionalNumber(name, raw, min = -Infinity, max = Infinity) {
  if (raw === undefined || raw === null || raw === "") return null;
  const n = Number(raw);
  if (!Number.isFinite(n) || n < min || n > max) {
    fail(`Invalid --${name} "${raw}". Expected number between ${min} and ${max}.`);
  }
  return n;
}

function cmdInit(flags) {
  const outDir = flags.out ? path.resolve(String(flags.out)) : null;
  if (!outDir) fail("init requires --out <directory>");
  if (!flags.url) fail("init requires --url <starting-url>");

  const preset = String(flags.preset || "custom");
  const persona = String(flags.persona || "Non-Technical Customer");
  const driver = String(flags.driver || "browser-subagent");
  const initialPatience = clamp(
    parseOptionalNumber("patience", flags.patience, 10, 100) ?? 100,
    10,
    100,
  );
  const initialTrust = clamp(
    parseOptionalNumber("trust", flags.trust, 10, 100) ?? 100,
    10,
    100,
  );
  const modules =
    typeof flags.modules === "string" && flags.modules.trim()
      ? flags.modules
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean)
      : [...DEFAULT_MODULES];

  fs.mkdirSync(path.join(outDir, "screenshots"), { recursive: true });

  const startedAt = nowIso();
  const sessionFile = path.join(outDir, "session.json");
  const notesFile = path.join(outDir, "CUSTOMER_NOTES.md");

  const session = {
    schemaVersion: 2,
    startedAt,
    updatedAt: startedAt,
    preset,
    targetUrl: String(flags.url),
    persona,
    driver,
    modules,
    meters: {
      initialPatience,
      initialTrust,
      patience: initialPatience,
      trust: initialTrust,
      minPatience: initialPatience,
      minTrust: initialTrust,
      churnThreshold: 25,
      churnAlerted: false,
    },
    scores: null,
    turns: [],
    services: [],
    notes: [],
  };

  saveSession(sessionFile, session);

  const header = [
    `# Live Customer Simulation Notes`,
    ``,
    `- **Started:** ${startedAt}`,
    `- **Preset:** \`${preset}\``,
    `- **Target URL:** ${session.targetUrl}`,
    `- **Persona:** ${persona}`,
    `- **Browser Driver:** \`${driver}\``,
    `- **Initial Meters:** Patience \`${initialPatience}/100\` · Trust \`${initialTrust}/100\` (Churn Alert \`<= 25\`)`,
    `- **Active Modules:** ${modules.map((m) => `\`${m}\``).join(", ")}`,
    ``,
    `---`,
    ``,
  ].join("\n");

  fs.writeFileSync(notesFile, header, "utf8");

  console.log(
    JSON.stringify(
      {
        status: "initialized",
        runDir: outDir,
        sessionFile,
        notesFile,
        screenshotsDir: path.join(outDir, "screenshots"),
        meters: session.meters,
      },
      null,
      2,
    ),
  );
}

function cmdLogNote(flags) {
  const { abs, data } = loadSession(flags.session);
  const meters = ensureMeters(data);
  const type = String(flags.type || "").trim();
  if (!VALID_TYPES.has(type)) {
    fail(`Invalid --type "${type}". Expected one of: ${[...VALID_TYPES].join(", ")}`);
  }

  const defaultSeverity =
    type === "churn_point"
      ? "blocker"
      : type === "thought" || type === "delight"
        ? "info"
        : "medium";
  const severity = String(flags.severity || defaultSeverity).trim();
  if (!VALID_SEVERITIES.has(severity)) {
    fail(`Invalid --severity "${severity}". Expected one of: ${[...VALID_SEVERITIES].join(", ")}`);
  }

  const quote = String(flags.quote || "").trim();
  const summary = String(flags.summary || "").trim();
  if (!quote) fail('log-note requires --quote "<customer first-person thought>"');
  if (!summary) fail('log-note requires --summary "<concise description>"');

  const missingFeature = String(flags["missing-feature"] || "").trim();
  if (type === "missing_feature" && !missingFeature) {
    fail(
      'log-note with --type missing_feature requires --missing-feature "<concrete feature spec>"',
    );
  }

  const defaults = defaultMeterDeltas(type, severity);
  const pDelta =
    parseOptionalNumber("patience-delta", flags["patience-delta"], -100, 100) ??
    defaults.patience;
  const tDelta =
    parseOptionalNumber("trust-delta", flags["trust-delta"], -100, 100) ??
    defaults.trust;

  meters.patience = clamp(meters.patience + pDelta, 0, 100);
  meters.trust = clamp(meters.trust + tDelta, 0, 100);
  meters.minPatience = Math.min(meters.minPatience, meters.patience);
  meters.minTrust = Math.min(meters.minTrust, meters.trust);

  const churnNow =
    meters.patience <= meters.churnThreshold ||
    meters.trust <= meters.churnThreshold;
  const newlyTriggeredChurn = churnNow && !meters.churnAlerted;
  if (churnNow) meters.churnAlerted = true;

  const id = nextIdForType(data, type);
  const entry = {
    id,
    timestamp: nowIso(),
    type,
    severity,
    area: String(flags.area || "General").trim(),
    url: String(flags.url || "").trim(),
    quote,
    summary,
    repro: String(flags.repro || "").trim(),
    expected: String(flags.expected || "").trim(),
    actual: String(flags.actual || "").trim(),
    missingFeature,
    screenshot: String(flags.screenshot || "").trim(),
    patienceDelta: pDelta,
    trustDelta: tDelta,
    patienceAfter: meters.patience,
    trustAfter: meters.trust,
  };

  data.notes.push(entry);
  saveSession(abs, data);

  const notesFile = path.join(path.dirname(abs), "CUSTOMER_NOTES.md");
  const lines = [
    `### [${entry.id}] ${entry.type.toUpperCase()} (${severityBadge(entry.severity)}) — ${entry.area}`,
    `- **Time:** ${entry.timestamp}${entry.url ? ` · **URL:** ${entry.url}` : ""}`,
    `- **Meters:** Patience \`${entry.patienceAfter}/100\` (${pDelta >= 0 ? `+${pDelta}` : pDelta}) · Trust \`${entry.trustAfter}/100\` (${tDelta >= 0 ? `+${tDelta}` : tDelta})${newlyTriggeredChurn ? " · **CHURN THRESHOLD CROSSED!**" : ""}`,
    `- **Customer Thought:** "${entry.quote}"`,
    `- **Summary:** ${entry.summary}`,
  ];
  if (entry.missingFeature) {
    lines.push(`- **Missing Feature:** ${entry.missingFeature}`);
  }
  if (entry.repro) lines.push(`- **Steps to Reproduce:** ${entry.repro}`);
  if (entry.expected) lines.push(`- **Expected / Suggested:** ${entry.expected}`);
  if (entry.actual) lines.push(`- **Actual / Telemetry:** ${entry.actual}`);
  if (entry.screenshot) {
    lines.push(`- **Screenshot:** ${formatScreenshotLink(entry.screenshot, abs)}`);
  }
  lines.push("", "---", "");
  fs.appendFileSync(notesFile, `${lines.join("\n")}\n`, "utf8");

  console.log(
    JSON.stringify(
      {
        status: "logged",
        id: entry.id,
        type,
        severity,
        patience: meters.patience,
        trust: meters.trust,
        churnAlert: churnNow,
        newlyTriggeredChurn,
      },
      null,
      2,
    ),
  );
}

function cmdLogTurn(flags) {
  const { abs, data } = loadSession(flags.session);
  const meters = ensureMeters(data);

  const task = String(flags.task || "").trim();
  const goal = String(flags.goal || "").trim();
  const firstGuess = String(flags["first-guess"] || "").trim();
  const actualLocation = String(flags["actual-location"] || "").trim();
  const outcome = String(flags.outcome || "completed").trim();
  const wrongTurns = parseOptionalNumber("wrong-turns", flags["wrong-turns"], 0, 100) ?? 0;
  const steps = parseOptionalNumber("steps", flags.steps, 1, 200) ?? 1;

  if (!task) fail('log-turn requires --task "<short task name>"');
  if (!goal) fail('log-turn requires --goal "<what the customer tried to do>"');
  if (!VALID_TURN_OUTCOMES.has(outcome)) {
    fail(`Invalid --outcome "${outcome}". Expected: ${[...VALID_TURN_OUTCOMES].join(", ")}`);
  }

  // Drain patience slightly for wrong turns automatically (capped per task)
  const pDrain = Math.min(wrongTurns * 5, 20);
  if (pDrain > 0) {
    meters.patience = clamp(meters.patience - pDrain, 0, 100);
    meters.minPatience = Math.min(meters.minPatience, meters.patience);
  }

  const record = {
    id: `TURN-${String(data.turns.length + 1).padStart(3, "0")}`,
    timestamp: nowIso(),
    task,
    goal,
    firstGuess: firstGuess || "N/A",
    actualLocation: actualLocation || "N/A",
    wrongTurns,
    steps,
    outcome,
  };

  data.turns.push(record);
  saveSession(abs, data);

  const notesFile = path.join(path.dirname(abs), "CUSTOMER_NOTES.md");
  fs.appendFileSync(
    notesFile,
    `> **Wayfinding [${record.id}] — ${record.task}:** Outcome \`${record.outcome}\` · **${record.wrongTurns} wrong turn(s)** across ${record.steps} step(s) · First guess: _${record.firstGuess}_ → Found at: _${record.actualLocation}_\n\n`,
    "utf8",
  );

  console.log(
    JSON.stringify(
      {
        status: "turn_recorded",
        id: record.id,
        task,
        wrongTurns,
        outcome,
        patience: meters.patience,
      },
      null,
      2,
    ),
  );
}

function cmdLogService(flags) {
  const { abs, data } = loadSession(flags.session);
  const service = String(flags.service || "").trim();
  const status = String(flags.status || "").trim();
  const summary = String(flags.summary || "").trim();

  if (!service) fail('log-service requires --service "<service name>"');
  if (!VALID_SERVICE_STATUSES.has(status)) {
    fail(`Invalid --status "${status}". Expected: ${[...VALID_SERVICE_STATUSES].join(", ")}`);
  }
  if (!summary) fail('log-service requires --summary "<1-sentence verdict>"');

  const record = {
    service,
    url: String(flags.url || "").trim(),
    status,
    summary,
    timestamp: nowIso(),
  };

  const existingIdx = data.services.findIndex(
    (s) => s.service.toLowerCase() === service.toLowerCase(),
  );
  if (existingIdx >= 0) data.services[existingIdx] = record;
  else data.services.push(record);

  saveSession(abs, data);
  console.log(JSON.stringify({ status: "service_recorded", service, result: status }, null, 2));
}

function cmdSetScores(flags) {
  const { abs, data } = loadSession(flags.session);
  const wouldBuy = String(flags["would-buy"] || "maybe").trim();
  if (!VALID_WOULD_BUY.has(wouldBuy)) {
    fail(`Invalid --would-buy "${wouldBuy}". Expected: ${[...VALID_WOULD_BUY].join(", ")}`);
  }
  const verdict = String(flags.verdict || "").trim();
  if (!verdict) fail('set-scores requires --verdict "<blunt customer verdict>"');

  const round1 = (v) => (v === null ? null : Math.round(v * 10) / 10);

  data.scores = {
    clarity: round1(parseOptionalNumber("clarity", flags.clarity, 1, 10)),
    design: round1(parseOptionalNumber("design", flags.design, 1, 10)),
    reliability: round1(parseOptionalNumber("reliability", flags.reliability, 1, 10)),
    completeness: round1(parseOptionalNumber("completeness", flags.completeness, 1, 10)),
    sus: round1(parseOptionalNumber("sus", flags.sus, 0, 100)),
    wouldBuy,
    verdict,
    recordedAt: nowIso(),
  };

  saveSession(abs, data);
  console.log(JSON.stringify({ status: "scores_recorded", scores: data.scores }, null, 2));
}

function sortBySeverity(items) {
  return [...items].sort((a, b) => {
    const diff = (SEVERITY_RANK[a.severity] ?? 9) - (SEVERITY_RANK[b.severity] ?? 9);
    if (diff !== 0) return diff;
    return a.id.localeCompare(b.id);
  });
}

function renderFindingBlock(item, sessionAbsPath) {
  const lines = [
    `#### ${item.id} · \`${severityBadge(item.severity)}\` · ${item.area}`,
    `- **Summary:** ${item.summary}`,
    `- **Customer Reaction:** "${item.quote}"`,
  ];
  if (item.url) lines.push(`- **URL:** ${item.url}`);
  if (item.patienceAfter !== undefined && item.trustAfter !== undefined) {
    lines.push(
      `- **Meters After Event:** Patience \`${item.patienceAfter}/100\` · Trust \`${item.trustAfter}/100\``,
    );
  }
  if (item.missingFeature) {
    lines.push(`- **Missing Feature Identified:** ${item.missingFeature}`);
    lines.push(`- **Customer Expectation Tier:** ${gapTierLabel(item.severity)}`);
  }
  if (item.repro) lines.push(`- **Steps to Reproduce:** ${item.repro}`);
  if (item.expected) lines.push(`- **Expected / Suggested Fix:** ${item.expected}`);
  if (item.actual) lines.push(`- **Actual / Telemetry:** ${item.actual}`);
  if (item.screenshot) {
    lines.push(`- **Screenshot:** ${formatScreenshotLink(item.screenshot, sessionAbsPath)}`);
  }
  lines.push("");
  return lines.join("\n");
}

function cmdRenderReport(flags) {
  const { abs, data } = loadSession(flags.session);
  const meters = ensureMeters(data);
  const outPath = flags.out
    ? path.resolve(String(flags.out))
    : path.join(path.dirname(abs), "CUSTOMER_SIMULATION_REPORT.md");

  const churns = sortBySeverity(data.notes.filter((n) => n.type === "churn_point"));
  const bugs = sortBySeverity(data.notes.filter((n) => n.type === "bug"));
  const confusions = sortBySeverity(data.notes.filter((n) => n.type === "confusion"));
  const wordings = sortBySeverity(data.notes.filter((n) => n.type === "wording"));
  const designs = sortBySeverity(data.notes.filter((n) => n.type === "design"));
  const gaps = sortBySeverity(data.notes.filter((n) => n.type === "missing_feature"));
  const delights = data.notes.filter((n) => n.type === "delight");
  const totalWrongTurns = data.turns.reduce((acc, t) => acc + (t.wrongTurns || 0), 0);

  const topPriority = sortBySeverity(
    data.notes.filter(
      (n) =>
        n.type !== "thought" &&
        n.type !== "delight" &&
        n.type !== "missing_feature" &&
        (n.severity === "blocker" || n.severity === "high"),
    ),
  );

  const dateLabel = (data.startedAt || nowIso()).slice(0, 10);
  const md = [];

  md.push(`# Customer Simulation Report — \`${data.preset}\` (${dateLabel})`);
  md.push("");
  md.push("## 1. Session Overview & Behavioral Telemetry");
  md.push(`- **Target URL:** ${data.targetUrl}`);
  md.push(`- **Preset:** \`${data.preset}\``);
  md.push(`- **Simulated Customer Persona:** ${data.persona}`);
  md.push(`- **Browser Driver:** \`${data.driver}\``);
  md.push(`- **Active Modules:** ${(data.modules || []).map((m) => `\`${m}\``).join(", ")}`);
  md.push(
    `- **Patience Trajectory:** \`${meters.initialPatience}\` → **\`${meters.patience}/100\`** _(Lowest: \`${meters.minPatience}/100\`)_`,
  );
  md.push(
    `- **Trust Trajectory:** \`${meters.initialTrust}\` → **\`${meters.trust}/100\`** _(Lowest: \`${meters.minTrust}/100\`)_`,
  );
  md.push(`- **Wayfinding Friction:** **${totalWrongTurns}** wrong turn(s) across **${data.turns.length}** tracked task(s)`);
  md.push(
    `- **Findings Totals:** **${churns.length}** Churn Points · **${bugs.length}** Bugs · **${confusions.length}** Confusing Flows · **${wordings.length}** Wording/Copy Issues · **${designs.length}** Design Flaws · **${gaps.length}** Missing Features · **${delights.length}** Delights`,
  );
  md.push("");

  md.push("## 2. Executive Scorecard & Blunt Customer Verdict");
  if (data.scores) {
    const buyMap = {
      yes: "Yes — Ready to Pay",
      maybe: "Maybe — Hesitant Until Friction Is Fixed",
      "not-yet": "Not Yet — Too Much Friction / Broken Flows",
    };
    md.push("| Dimension | Customer Rating |");
    md.push("|---|---|");
    md.push(`| Clarity & Ease of Use | ${data.scores.clarity ?? "N/A"} / 10 |`);
    md.push(`| Design & Visual Polish | ${data.scores.design ?? "N/A"} / 10 |`);
    md.push(`| Reliability & Bug-Free Feel | ${data.scores.reliability ?? "N/A"} / 10 |`);
    md.push(`| Feature Completeness | ${data.scores.completeness ?? "N/A"} / 10 |`);
    md.push(
      `| **System Usability Scale (SUS)** | **${data.scores.sus !== null && data.scores.sus !== undefined ? `${data.scores.sus} / 100 (${susBand(data.scores.sus)})` : "N/A"}** |`,
    );
    md.push(
      `| **Would This Customer Pay Today?** | **${buyMap[data.scores.wouldBuy] || data.scores.wouldBuy}** |`,
    );
    md.push("");
    md.push(`> **Customer Bottom Line:** "${data.scores.verdict}"`);
    md.push("");
    md.push(
      "_Note: Synthetic customer simulations excel at surfacing broken flows, jargon, layout flaws, dead ends, and missing-feature hypotheses early; complement with real customer interviews before final pricing or positioning bets._",
    );
  } else {
    md.push("_No overall scores recorded yet. Run `set-scores` to populate this scorecard._");
  }
  md.push("");

  md.push("## 3. Churn Points — Where a Real Customer Would Close the Tab");
  if (churns.length === 0) {
    md.push(
      meters.churnAlerted
        ? "_Patience or Trust crossed `<= 25` during this session, though no explicit `churn_point` note was logged — review high-severity items below._"
        : "_No abandonment threshold (`<= 25`) crossed during this session._",
    );
    md.push("");
  } else {
    for (const ch of churns) md.push(renderFindingBlock(ch, abs));
  }

  md.push("## 4. Fix This First — Blockers & High-Severity Issues");
  if (topPriority.length === 0) {
    md.push("_No blocker or high-severity defects recorded in this session._");
  } else {
    md.push("| ID | Type | Severity | Area | Customer Impact |");
    md.push("|---|---|---|---|---|");
    for (const item of topPriority) {
      md.push(
        `| \`${item.id}\` | \`${item.type}\` | **${severityBadge(item.severity)}** | ${escapeTable(item.area)} | ${escapeTable(item.summary)} |`,
      );
    }
  }
  md.push("");

  md.push("## 5. Task Wayfinding & Wrong-Turn Hotspots");
  if (data.turns.length === 0) {
    md.push("_No discrete task turns logged via `log-turn`._");
  } else {
    md.push("| ID | Task | First Gut Guess | Actual Location | Wrong Turns | Steps | Outcome |");
    md.push("|---|---|---|---|---:|---:|---|");
    for (const t of data.turns) {
      md.push(
        `| \`${t.id}\` | ${escapeTable(t.task)} | ${escapeTable(t.firstGuess)} | ${escapeTable(t.actualLocation)} | ${t.wrongTurns} | ${t.steps} | \`${t.outcome}\` |`,
      );
    }
  }
  md.push("");

  md.push("## 6. Service & Stage Coverage Scorecard");
  if (data.services.length === 0) {
    md.push("_No services logged via `log-service` yet._");
  } else {
    md.push("| Service / Stage | Status | Customer Experience Summary | URL |");
    md.push("|---|---|---|---|");
    for (const s of data.services) {
      md.push(
        `| ${escapeTable(s.service)} | \`${s.status}\` | ${escapeTable(s.summary)} | ${escapeTable(s.url)} |`,
      );
    }
  }
  md.push("");

  md.push("## 7. Bug Register (Things Plain Old Broken)");
  if (bugs.length === 0) {
    md.push("_No functional bugs encountered during this session._\n");
  } else {
    for (const b of bugs) md.push(renderFindingBlock(b, abs));
  }

  md.push("## 8. Confusion, Poor Wording & Design Flaws");
  md.push("");
  md.push("### 8A. Confusing Flows & Wayfinding (`UX`)");
  if (confusions.length === 0) md.push("_No flow or wayfinding confusion logged._\n");
  else for (const c of confusions) md.push(renderFindingBlock(c, abs));

  md.push("### 8B. Poor Wording, Jargon & Unclear Copy (`COPY`)");
  if (wordings.length === 0) md.push("_No wording or jargon issues logged._\n");
  else for (const w of wordings) md.push(renderFindingBlock(w, abs));

  md.push("### 8C. Design, Layout & Visual Polish Flaws (`UI`)");
  if (designs.length === 0) md.push("_No visual or design flaws logged._\n");
  else for (const d of designs) md.push(renderFindingBlock(d, abs));

  md.push('## 9. "I Wonder Why It Doesn\'t Have This…" — Missing Features & Customer Questions');
  if (gaps.length === 0) {
    md.push("_No missing-feature questions recorded in this session._\n");
  } else {
    md.push("| ID | Expectation Tier | Area | Customer's Question in Their Head | Missing Feature |");
    md.push("|---|---|---|---|---|");
    for (const g of gaps) {
      md.push(
        `| \`${g.id}\` | ${escapeTable(gapTierLabel(g.severity))} | ${escapeTable(g.area)} | "${escapeTable(g.quote)}" | ${escapeTable(g.missingFeature)} |`,
      );
    }
    md.push("");
    for (const g of gaps) md.push(renderFindingBlock(g, abs));
  }

  md.push("## 10. What Worked Well (Customer Delights to Preserve)");
  if (delights.length === 0) {
    md.push("_No delight notes logged._\n");
  } else {
    for (const w of delights) {
      md.push(`- **${w.id} (${w.area}):** "${w.quote}" — ${w.summary}`);
    }
    md.push("");
  }

  md.push("## 11. Chronological Customer Journey Diary");
  if (data.notes.length === 0) {
    md.push("_No notes recorded yet._\n");
  } else {
    for (const n of data.notes) {
      const shot = n.screenshot
        ? ` · Screenshot: ${formatScreenshotLink(n.screenshot, abs)}`
        : "";
      const meterInfo =
        n.patienceAfter !== undefined
          ? ` [P:${n.patienceAfter} T:${n.trustAfter}]`
          : "";
      md.push(
        `- **\`${n.id}\`** _(${n.area}, \`${n.type}/${n.severity}\`${meterInfo})_: "${n.quote}" — ${n.summary}${shot}`,
      );
    }
    md.push("");
  }

  const fmtIds = (arr) => (arr.length ? arr.map((x) => `\`${x.id}\``).join(", ") : "_None_");
  md.push("## 12. Phase 4 `/plan` Handoff Manifest");
  md.push(
    "Ready for `modules/plan-handoff.md` (unblindfold codebase mapping → approval-gated `implementation_plan.md`):",
  );
  md.push(`- **Track 1 — Quick Copy & Micro-UX Wins:** ${fmtIds([...wordings, ...confusions.filter((c) => c.severity !== "blocker")])}`);
  md.push(`- **Track 2 — Churn-Point & Functional Bug Fixes:** ${fmtIds([...churns, ...bugs, ...confusions.filter((c) => c.severity === "blocker")])}`);
  md.push(`- **Track 3 — Visual, Design & Mobile Polish:** ${fmtIds(designs)}`);
  md.push(`- **Track 4 — Missing Features (\`GAP\` Roadmap):** ${fmtIds(gaps)}`);
  md.push("");

  fs.writeFileSync(outPath, `${md.join("\n")}\n`, "utf8");
  console.log(
    JSON.stringify(
      {
        status: "rendered",
        reportPath: outPath,
        meters: {
          patience: meters.patience,
          trust: meters.trust,
          minPatience: meters.minPatience,
          minTrust: meters.minTrust,
          churnAlerted: meters.churnAlerted,
        },
        totals: {
          churn_point: churns.length,
          bugs: bugs.length,
          confusion: confusions.length,
          wording: wordings.length,
          design: designs.length,
          missing_feature: gaps.length,
          delight: delights.length,
          wrongTurns: totalWrongTurns,
          services: data.services.length,
          totalNotes: data.notes.length,
        },
      },
      null,
      2,
    ),
  );
}

function cmdMergePanel(flags) {
  const rawList = String(flags.sessions || "").trim();
  if (!rawList) fail("merge-panel requires --sessions <a.json,b.json,...>");
  const paths = rawList
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  if (paths.length < 2) fail("merge-panel requires at least 2 session files");

  const loaded = paths.map((p) => loadSession(p));
  const outPath = flags.out
    ? path.resolve(String(flags.out))
    : path.join(path.dirname(loaded[0].abs), "..", "PANEL_SIMULATION_REPORT.md");

  fs.mkdirSync(path.dirname(outPath), { recursive: true });

  // Group friction areas across personas to find Multi-Persona Convergence Hotspots
  const areaMap = new Map();
  for (const { data } of loaded) {
    const persona = data.persona;
    for (const n of data.notes) {
      if (n.type === "thought" || n.type === "delight") continue;
      const key = (n.area || "General").trim().toLowerCase();
      if (!areaMap.has(key)) {
        areaMap.set(key, {
          area: n.area || "General",
          personas: new Set(),
          items: [],
        });
      }
      const bucket = areaMap.get(key);
      bucket.personas.add(persona);
      bucket.items.push({ persona, ...n });
    }
  }

  const hotspots = [...areaMap.values()].sort((a, b) => {
    if (b.personas.size !== a.personas.size) return b.personas.size - a.personas.size;
    return b.items.length - a.items.length;
  });

  const md = [];
  md.push(`# Multi-Persona Customer Panel Report (${nowIso().slice(0, 10)})`);
  md.push("");
  md.push(`Merged **${loaded.length}** independent blindfolded customer sessions to expose cross-persona convergence hotspots and defeat single-persona bias.`);
  md.push("");

  md.push("## 1. Cross-Persona Scorecard Comparison");
  md.push("| Panelist Persona | Final Patience | Final Trust | Churn Points | Wrong Turns | SUS (/100) | Would Buy | Bugs | UX/Copy/UI | Gaps |");
  md.push("|---|---:|---:|---:|---:|---:|---|---:|---:|---:|");
  for (const { data } of loaded) {
    const m = ensureMeters(data);
    const churnCount = data.notes.filter((n) => n.type === "churn_point").length;
    const bugCount = data.notes.filter((n) => n.type === "bug").length;
    const uxCount = data.notes.filter((n) =>
      ["confusion", "wording", "design"].includes(n.type),
    ).length;
    const gapCount = data.notes.filter((n) => n.type === "missing_feature").length;
    const wrongTurns = data.turns.reduce((a, t) => a + (t.wrongTurns || 0), 0);
    const susVal =
      data.scores?.sus !== null && data.scores?.sus !== undefined
        ? `${data.scores.sus} (${susBand(data.scores.sus)})`
        : "N/A";
    md.push(
      `| ${escapeTable(data.persona)} | ${m.patience}/100 | ${m.trust}/100 | ${churnCount} | ${wrongTurns} | ${escapeTable(susVal)} | \`${data.scores?.wouldBuy || "N/A"}\` | ${bugCount} | ${uxCount} | ${gapCount} |`,
    );
  }
  md.push("");

  md.push("## 2. Multi-Persona Convergence Hotspots (Fix These First!)");
  const multiHits = hotspots.filter((h) => h.personas.size >= 2);
  if (multiHits.length === 0) {
    md.push("_No area hit friction across 2+ panelists — review individual persona reports below._");
  } else {
    md.push("| Area | Panelists Tripped | Total Findings | Representative Issues |");
    md.push("|---|---:|---:|---|");
    for (const h of multiHits) {
      const sample = h.items
        .slice(0, 3)
        .map((x) => `${x.id} (${x.type}): ${x.summary}`)
        .join("; ");
      md.push(
        `| **${escapeTable(h.area)}** | **${h.personas.size} / ${loaded.length}** | ${h.items.length} | ${escapeTable(sample)} |`,
      );
    }
  }
  md.push("");

  md.push("## 3. Combined Bugs & Churn Points Across All Panelists");
  const allSevere = [];
  for (const { data } of loaded) {
    for (const n of data.notes) {
      if (n.type === "bug" || n.type === "churn_point") {
        allSevere.push({ persona: data.persona, ...n });
      }
    }
  }
  if (allSevere.length === 0) {
    md.push("_No bugs or churn points recorded across panelists._");
  } else {
    md.push("| Panelist | ID | Type | Severity | Area | Summary |");
    md.push("|---|---|---|---|---|---|");
    for (const item of sortBySeverity(allSevere)) {
      md.push(
        `| ${escapeTable(item.persona)} | \`${item.id}\` | \`${item.type}\` | **${severityBadge(item.severity)}** | ${escapeTable(item.area)} | ${escapeTable(item.summary)} |`,
      );
    }
  }
  md.push("");

  md.push('## 4. Combined Missing Features ("I Wonder Why It Doesn\'t Have…")');
  const allGaps = [];
  for (const { data } of loaded) {
    for (const n of data.notes) {
      if (n.type === "missing_feature") allGaps.push({ persona: data.persona, ...n });
    }
  }
  if (allGaps.length === 0) {
    md.push("_No missing features recorded across panelists._");
  } else {
    md.push("| Panelist | ID | Tier | Area | Customer Question | Missing Feature |");
    md.push("|---|---|---|---|---|---|");
    for (const g of sortBySeverity(allGaps)) {
      md.push(
        `| ${escapeTable(g.persona)} | \`${g.id}\` | ${escapeTable(gapTierLabel(g.severity))} | ${escapeTable(g.area)} | "${escapeTable(g.quote)}" | ${escapeTable(g.missingFeature)} |`,
      );
    }
  }
  md.push("");

  md.push("## 5. Individual Panelist Reports");
  for (const { abs, data } of loaded) {
    const individualReport = path.join(path.dirname(abs), "CUSTOMER_SIMULATION_REPORT.md");
    md.push(
      `- **${data.persona}** — [session.json](${toFileUrl(abs)})${fs.existsSync(individualReport) ? ` · [CUSTOMER_SIMULATION_REPORT.md](${toFileUrl(individualReport)})` : ""}`,
    );
  }
  md.push("");

  fs.writeFileSync(outPath, `${md.join("\n")}\n`, "utf8");
  console.log(
    JSON.stringify(
      {
        status: "panel_merged",
        outPath,
        panelists: loaded.length,
        convergenceHotspots: multiHits.length,
        totalSevere: allSevere.length,
        totalGaps: allGaps.length,
      },
      null,
      2,
    ),
  );
}

function cmdValidate(flags) {
  const { abs, data } = loadSession(flags.session);
  const meters = ensureMeters(data);
  const runDir = path.dirname(abs);
  const notesFile = path.join(runDir, "CUSTOMER_NOTES.md");
  const reportFile = path.join(runDir, "CUSTOMER_SIMULATION_REPORT.md");

  const errors = [];
  const warnings = [];

  if (!fs.existsSync(notesFile)) errors.push("Missing CUSTOMER_NOTES.md");
  if (!Array.isArray(data.notes) || data.notes.length === 0) {
    errors.push("No customer notes logged in session.json");
  }
  if (!fs.existsSync(reportFile)) {
    warnings.push("CUSTOMER_SIMULATION_REPORT.md not rendered yet (run render-report)");
  }
  if (!Array.isArray(data.services) || data.services.length === 0) {
    warnings.push("No services logged via log-service");
  }
  if (!data.scores) {
    warnings.push("Overall scores not recorded via set-scores");
  } else if (data.scores.sus === null || data.scores.sus === undefined) {
    warnings.push("SUS score (--sus 0-100) not recorded in set-scores");
  }
  if (
    meters.churnAlerted &&
    !data.notes.some((n) => n.type === "churn_point")
  ) {
    warnings.push(
      "Patience/Trust crossed <= 25 without an explicit --type churn_point note",
    );
  }

  for (const n of data.notes || []) {
    if (n.type === "bug" && (!n.repro || !n.actual)) {
      warnings.push(`${n.id} is missing --repro or --actual details`);
    }
    if (n.type === "missing_feature" && !n.missingFeature) {
      errors.push(`${n.id} is missing --missing-feature spec`);
    }
  }

  const ok = errors.length === 0;
  console.log(
    JSON.stringify(
      {
        status: ok ? "valid" : "invalid",
        sessionFile: abs,
        noteCount: (data.notes || []).length,
        turnCount: (data.turns || []).length,
        serviceCount: (data.services || []).length,
        patience: meters.patience,
        trust: meters.trust,
        errors,
        warnings,
      },
      null,
      2,
    ),
  );

  if (!ok) process.exit(1);
}

function runSelfTest() {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "customer-sim-v2-selftest-"));
  try {
    const run1 = path.join(tmpDir, "panelist-1");
    const run2 = path.join(tmpDir, "panelist-2");
    const s1 = path.join(run1, "session.json");
    const s2 = path.join(run2, "session.json");
    const r1 = path.join(run1, "CUSTOMER_SIMULATION_REPORT.md");
    const r2 = path.join(run2, "CUSTOMER_SIMULATION_REPORT.md");
    const panelOut = path.join(tmpDir, "PANEL_SIMULATION_REPORT.md");
    const fakeShot = path.join(run1, "screenshots", "01-test.png");

    // Panelist 1 (Skimmer)
    cmdInit({
      out: run1,
      preset: "full-suite",
      url: "https://example.app",
      persona: "Maya Chen — Solo Studio Owner (Skimmer)",
      driver: "browser-subagent",
      patience: "75",
      trust: "90",
    });
    fs.writeFileSync(fakeShot, "PNG_PLACEHOLDER", "utf8");

    cmdLogNote({
      session: s1,
      type: "thought",
      area: "Home",
      url: "https://example.app/home",
      quote: "Okay, I just logged in — let's see where I create my first project.",
      summary: "Landed cleanly on workspace home.",
      screenshot: fakeShot,
    });
    cmdLogNote({
      session: s1,
      type: "wording",
      severity: "medium",
      area: "Onboarding",
      url: "https://example.app/onboarding",
      quote: "Wait, what on earth is a workspace slug?",
      summary: "Unexplained technical term 'workspace slug' in studio setup.",
      expected: "Replace 'Workspace slug' with 'Your studio web address (e.g., cedar-and-light)'",
    });
    cmdLogNote({
      session: s1,
      type: "confusion",
      severity: "high",
      area: "Invoicing",
      url: "https://example.app/billing",
      quote: "If I click Send, does it email my client right away or show me a preview first?",
      summary: "Ambiguous Send button creates fear of emailing client prematurely.",
    });
    cmdLogNote({
      session: s1,
      type: "design",
      severity: "medium",
      area: "Projects",
      url: "https://example.app/projects",
      quote: "These cards look uneven and the Save button gets partly covered by the bottom bar.",
      summary: "Floating bar overlaps primary button on narrow screen.",
    });
    cmdLogNote({
      session: s1,
      type: "bug",
      severity: "blocker",
      area: "Forms",
      url: "https://example.app/forms/new",
      quote: "I clicked Save Form twice and nothing happened, then when I refreshed my form was completely gone!",
      summary: "New form silently fails to persist after clicking Save.",
      repro: "1. Open Forms. 2. Click New Form. 3. Enter title and click Save. 4. Refresh page.",
      expected: "Form saves with confirmation toast and remains listed after reload.",
      actual: "No toast appears; form disappears on reload. [Telemetry: POST /api/forms -> 500]",
      screenshot: fakeShot,
    });
    cmdLogNote({
      session: s1,
      type: "churn_point",
      severity: "blocker",
      area: "Forms",
      url: "https://example.app/forms/new",
      quote: "Honestly, losing my whole form after clicking Save is where I would close this tab in real life.",
      summary: "Real-world abandonment point triggered after silent form save loss.",
      screenshot: fakeShot,
    });
    cmdLogNote({
      session: s1,
      type: "missing_feature",
      severity: "high",
      area: "Invoicing",
      url: "https://example.app/billing",
      quote: "I wonder why it doesn't let me duplicate my last wedding invoice instead of re-typing all 5 line items?",
      summary: "Customer expects one-click duplication for recurring studio packages.",
      "missing-feature": "Duplicate Invoice & Reusable Package Presets — Add a 'Duplicate' action and 'Save as Package' shortcut.",
    });
    cmdLogNote({
      session: s1,
      type: "delight",
      area: "Galleries",
      url: "https://example.app/galleries",
      quote: "Oh wow, the photo grid looks so clean and my branding carried right over!",
      summary: "Client gallery preview feels polished and trustworthy.",
    });
    cmdLogTurn({
      session: s1,
      task: "Upload studio logo",
      goal: "Add logo to invoices and client portal",
      "first-guess": "Invoicing header",
      "actual-location": "Settings & Plan -> Brand Identity",
      "wrong-turns": "2",
      steps: "4",
      outcome: "completed",
    });
    cmdLogService({
      session: s1,
      service: "Forms",
      url: "https://example.app/forms",
      status: "broken",
      summary: "Form builder silently drops new forms on save.",
    });
    cmdLogService({
      session: s1,
      service: "Invoicing",
      url: "https://example.app/billing",
      status: "friction",
      summary: "Works end-to-end, but Send button causes anxiety and duplicate-invoice is missing.",
    });
    cmdSetScores({
      session: s1,
      clarity: "7",
      design: "8",
      reliability: "4",
      completeness: "7.5",
      sus: "62.5",
      "would-buy": "not-yet",
      verdict: "Love the calm look, but losing my saved form would stop me cold until fixed.",
    });
    cmdRenderReport({ session: s1, out: r1 });
    cmdValidate({ session: s1 });

    // Panelist 2 (Skeptic) hitting convergence hotspot on Invoicing & Forms
    cmdInit({
      out: run2,
      preset: "full-suite",
      url: "https://example.app",
      persona: "David Morales — Small Business Owner (Skeptic)",
      driver: "browser-subagent",
    });
    cmdLogNote({
      session: s2,
      type: "confusion",
      severity: "high",
      area: "Invoicing",
      url: "https://example.app/billing",
      quote: "Wait, does clicking Send actually charge a fee or email my client immediately?",
      summary: "Send confirmation lacks preview & fee clarity.",
    });
    cmdLogNote({
      session: s2,
      type: "bug",
      severity: "high",
      area: "Forms",
      url: "https://example.app/forms/new",
      quote: "My inquiry form vanished when I hit Refresh.",
      summary: "Form does not persist across page reload.",
      repro: "1. Create form. 2. Save. 3. Reload.",
      expected: "Form persists.",
      actual: "List is empty after reload.",
    });
    cmdLogService({
      session: s2,
      service: "Invoicing",
      url: "https://example.app/billing",
      status: "friction",
      summary: "Unclear preview before emailing client.",
    });
    cmdSetScores({
      session: s2,
      clarity: "6.5",
      design: "8",
      reliability: "5",
      completeness: "7",
      sus: "65",
      "would-buy": "maybe",
      verdict: "Promising but too risky on forms and unclear invoice send confirmation.",
    });
    cmdRenderReport({ session: s2, out: r2 });
    cmdValidate({ session: s2 });

    cmdMergePanel({ sessions: `${s1},${s2}`, out: panelOut });

    const report1 = fs.readFileSync(r1, "utf8");
    const panelReport = fs.readFileSync(panelOut, "utf8");

    const requiredR1 = [
      "CHURN-001",
      "BUG-001",
      "COPY-001",
      "UX-001",
      "UI-001",
      "GAP-001",
      "WIN-001",
      "DIARY-001",
      "TURN-001",
      "62.5 / 100",
      "Patience Trajectory",
      "Churn Points — Where a Real Customer Would Close the Tab",
      "Task Wayfinding & Wrong-Turn Hotspots",
      "Phase 4 `/plan` Handoff Manifest",
    ];
    for (const snippet of requiredR1) {
      if (!report1.includes(snippet)) {
        fail(`Self-test failed: single report missing "${snippet}"`);
      }
    }

    const requiredPanel = [
      "Multi-Persona Customer Panel Report",
      "Multi-Persona Convergence Hotspots",
      "**Invoicing**",
      "**Forms**",
      "2 / 2",
    ];
    for (const snippet of requiredPanel) {
      if (!panelReport.includes(snippet)) {
        fail(`Self-test failed: panel report missing "${snippet}"`);
      }
    }

    console.log(
      JSON.stringify(
        {
          status: "self_test_v2_passed",
          singleReportChecks: requiredR1.length,
          panelReportChecks: requiredPanel.length,
        },
        null,
        2,
      ),
    );
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
}

function printHelp() {
  console.log(`Customer Simulator v2.0 Session Ledger CLI

Usage:
  session-ledger.mjs init --out <dir> --url <url> [--preset <name>] [--persona <name>] [--driver <name>] [--patience <10-100>] [--trust <10-100>] [--modules <csv>]
  session-ledger.mjs log-note --session <file> --type <churn_point|bug|confusion|wording|design|missing_feature|thought|delight> --quote "<text>" --summary "<text>" [--severity <blocker|high|medium|low|info>] [--area "<name>"] [--url "<url>"] [--repro "<steps>"] [--expected "<text>"] [--actual "<text>"] [--missing-feature "<spec>"] [--patience-delta <n>] [--trust-delta <n>] [--screenshot "<path>"]
  session-ledger.mjs log-turn --session <file> --task "<name>" --goal "<text>" [--first-guess "<text>"] [--actual-location "<text>"] [--wrong-turns <n>] [--steps <n>] [--outcome <completed|abandoned|blocked>]
  session-ledger.mjs log-service --session <file> --service "<name>" --status <passed|friction|broken|blocked|skipped> --summary "<text>" [--url "<url>"]
  session-ledger.mjs set-scores --session <file> --clarity <1-10> --design <1-10> --reliability <1-10> --completeness <1-10> [--sus <0-100>] --would-buy <yes|maybe|not-yet> --verdict "<text>"
  session-ledger.mjs render-report --session <file> [--out <report.md>]
  session-ledger.mjs merge-panel --sessions <a.json,b.json,...> [--out <PANEL_SIMULATION_REPORT.md>]
  session-ledger.mjs validate --session <file>
  session-ledger.mjs --self-test
`);
}

const { positional, flags } = parseArgs(process.argv.slice(2));
const cmd = positional[0];

if (flags["self-test"] || cmd === "self-test") {
  runSelfTest();
} else if (!cmd || flags.help || cmd === "help") {
  printHelp();
} else if (cmd === "init") {
  cmdInit(flags);
} else if (cmd === "log-note") {
  cmdLogNote(flags);
} else if (cmd === "log-turn") {
  cmdLogTurn(flags);
} else if (cmd === "log-service") {
  cmdLogService(flags);
} else if (cmd === "set-scores") {
  cmdSetScores(flags);
} else if (cmd === "render-report") {
  cmdRenderReport(flags);
} else if (cmd === "merge-panel") {
  cmdMergePanel(flags);
} else if (cmd === "validate") {
  cmdValidate(flags);
} else {
  fail(`Unknown command "${cmd}". Run with --help for usage.`);
}
