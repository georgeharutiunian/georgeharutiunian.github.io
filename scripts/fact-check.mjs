/**
 * Fact check for the built page.
 *
 *   npm run build && npm run factcheck
 *   npm run factcheck -- --source path/to/facts.md   (also check profile.ts against a facts file)
 *
 * 1. Every number on the page (visible text, alt text, labels, meta tags, JSON-LD)
 *    must come from src/content/profile.ts. Components must never invent numbers.
 * 2. Every key fact in profile.ts (quota results, headline metrics, role dates,
 *    deal results, pipeline figures, education, contact details) must be on the page.
 * 3. With --source, every number in profile.ts must also appear in that file.
 */
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = path.resolve(import.meta.dirname, "..");
const htmlFile = path.join(root, "out", "index.html");
if (!existsSync(htmlFile)) {
  console.error("out/index.html not found. Run `npm run build` first.");
  process.exit(1);
}

const profile = await import(pathToFileURL(path.join(root, "src/content/profile.ts")).href);

// ── Helpers ──────────────────────────────────────────────────────────────────

const decode = (s) =>
  s
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)));

/** Visible text plus the text people and machines read: alt, aria-label, title, meta, JSON-LD. */
function pageText(html) {
  const parts = [];
  for (const m of html.matchAll(
    /<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g,
  )) {
    parts.push(m[1]);
  }
  // Text meta tags only (not image sizes or URLs).
  for (const m of html.matchAll(/<meta ([^>]*)>/g)) {
    const attrs = m[1];
    if (
      !/(?:name|property)="(?:description|og:title|og:description|og:image:alt|twitter:title|twitter:description|twitter:image:alt)"/.test(
        attrs,
      )
    )
      continue;
    const content = attrs.match(/content="([^"]*)"/);
    if (content) parts.push(content[1]);
  }
  for (const m of html.matchAll(/\s(?:alt|aria-label|title)="([^"]*)"/g)) parts.push(m[1]);
  const body = html
    .replace(/<script[\s\S]*?<\/script>/g, " ")
    .replace(/<style[\s\S]*?<\/style>/g, " ")
    .replace(/<[^>]+>/g, " ");
  parts.push(body);
  return decode(parts.join("\n"))
    .replace(/(?:https?:\/\/|mailto:|tel:)[^\s"',]+/g, " ") // URLs aren't facts
    .replace(/\s+/g, " ");
}

/** Numbers with their unit: "$2.6M" → "2.6M", "112%" → "112%", "60+" → "60". */
function numberTokens(text) {
  const out = new Set();
  for (const m of text.matchAll(/(\d+(?:[.,]\d+)*)\s?(%|K\b|M\b|B\b|×|x\b)?/g)) {
    const n = m[1].replace(/,(?=\d{3}\b)/g, "");
    const unit = (m[2] ?? "").replace("×", "x").toUpperCase();
    out.add(n + unit);
  }
  return out;
}

/**
 * All text in profile.ts. Raw numbers (counter values, attainment, image sizes)
 * are skipped here and added below in the format the page shows them.
 */
function profileStrings(value, key = "", acc = []) {
  if (key === "headshot" || key === "secondaryPhoto") return acc;
  if (typeof value === "string") {
    if (!/^(?:https?:|mailto:|tel:|\/)/.test(value)) acc.push(value);
  } else if (Array.isArray(value)) value.forEach((v) => profileStrings(v, key, acc));
  else if (value && typeof value === "object") {
    for (const [k, v] of Object.entries(value)) profileStrings(v, k, acc);
  }
  return acc;
}

const fmtPart = (p, v = p.value) =>
  `${p.prefix ?? ""}${p.decimals ? v.toFixed(p.decimals) : String(Math.round(v))}${p.suffix ?? ""}`;

// ── 1. No numbers on the page that aren't in profile.ts ─────────────────────

const html = readFileSync(htmlFile, "utf8");
const text = pageText(html);
const contentStrings = profileStrings(
  Object.fromEntries(
    Object.entries(profile).filter(([k]) => !["headshot", "secondaryPhoto"].includes(k)),
  ),
);
const known = numberTokens(contentStrings.join("\n"));
// Numbers stored as numbers, in the format the page shows them.
for (const m of profile.headlineMetrics) {
  for (const p of m.parts) for (const t of numberTokens(fmtPart(p))) known.add(t);
}
for (const r of profile.quotaResults) known.add(`${r.attainment}%`);

// Structural numbers that are not facts: section numbers, stage counters,
// the 100% quota line, the "30-min call" / "30-second view" labels, counter
// start values, the copyright year.
const structural = new Set([
  ...Array.from({ length: 12 }, (_, i) => String(i + 1).padStart(2, "0")),
  ...Array.from({ length: 12 }, (_, i) => String(i + 1)),
  "100%",
  "30",
  "0",
  "0%",
  "0.0M",
  "0K",
  String(new Date().getFullYear()),
  "2026",
]);
// Derived on the page: "12% above quota" = attainment − 100.
const derived = new Set(profile.quotaResults.map((r) => `${r.attainment - 100}%`));

const unknown = [...numberTokens(text)].filter(
  (t) => !known.has(t) && !structural.has(t) && !derived.has(t),
);

// ── 2. Key facts from profile.ts must be on the page ────────────────────────

const required = [];
const need = (label, value) => required.push([label, value]);
for (const r of profile.quotaResults) {
  need(`${r.company} attainment`, `${r.attainment}%`);
  need(`${r.company} actual`, r.actual);
  need(`${r.company} quota`, r.quota);
}
for (const m of profile.headlineMetrics) {
  need(`metric ${m.id}`, m.parts.map((p) => fmtPart(p)).join(m.separator ?? ""));
}
for (const c of profile.experience) {
  for (const role of c.roles) {
    need(`${c.name} ${role.title} start`, role.start);
    need(`${c.name} ${role.title} end`, role.end);
    if (role.quota) need(`${c.name} ${role.title} quota`, role.quota);
    role.bullets.forEach((b, i) => need(`${c.name} ${role.title} bullet ${i + 1}`, b));
  }
}
for (const d of profile.dealStories) need(`deal ${d.id} metric`, d.metric.value);
for (const s of profile.pipelineStages) if (s.stat) need(`pipeline ${s.id}`, s.stat.value);
for (const e of profile.education) need(`education ${e.schoolShort} dates`, e.dates);
for (const c of profile.certifications) need(`certification`, c.name);
for (const l of profile.languages) need(`language ${l.name}`, l.level);
need("email", profile.links.email);
need("phone", profile.links.phoneDisplay);
need("availability", profile.identity.availability);
need("pitch", profile.identity.pitch);

const norm = (s) => s.replace(/\s+/g, " ").trim();
const missing = required.filter(([, v]) => !text.includes(norm(v)));

// ── 3. Optional: profile.ts numbers must appear in a facts file ─────────────

let notInSource = [];
const srcIdx = process.argv.indexOf("--source");
if (srcIdx > -1) {
  const srcFile = process.argv[srcIdx + 1];
  const sourceTokens = numberTokens(readFileSync(srcFile, "utf8"));
  notInSource = [...known].filter((t) => !sourceTokens.has(t) && !structural.has(t));
}

// ── Report ───────────────────────────────────────────────────────────────────

const ok = (b) => (b ? "✓" : "✗");
console.log(
  `${ok(unknown.length === 0)} Numbers on the page that are not in profile.ts: ${unknown.length}`,
);
unknown.forEach((t) => console.log(`    ${t}`));
console.log(
  `${ok(missing.length === 0)} Facts from profile.ts missing on the page: ${missing.length} of ${required.length}`,
);
missing.forEach(([label, v]) => console.log(`    ${label}: "${v}"`));
if (srcIdx > -1) {
  console.log(
    `${ok(notInSource.length === 0)} Numbers in profile.ts not found in the source file: ${notInSource.length}`,
  );
  notInSource.forEach((t) => console.log(`    ${t}`));
}
process.exit(unknown.length || missing.length || notInSource.length ? 1 : 0);
