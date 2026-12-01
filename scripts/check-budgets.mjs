#!/usr/bin/env node
/**
 * Byte budgets from docs/LANDING_PROMPT.md §9 (Lighthouse CI covers the timing metrics).
 *
 *   - JS (gzip) on `/`          < 160 KB   every /_next/static/chunks/*.js referenced by the built
 *                                          home page (script tags + inline RSC payload), gzip -9
 *   - Frames, desktop total     < 38 MB    sum of shots[].sets.desktop.bytes in public/frames/manifest.json
 *                                          (brief: 30 MB; raised for 15 fps desktop frames — docs/plans/L0.md D11)
 *   - Frames, phone total       < 15 MB    sum of shots[].sets.phone.bytes
 *   - Frames, desktop-lite      (reported, no budget)
 *
 * KB = 1024 bytes; MB = 1,000,000 bytes (the stricter reading of "30 MB").
 * Exit 1 when anything is over budget. Missing manifest → frames are skipped with a warning.
 *
 * Usage: node scripts/check-budgets.mjs [--dist .next] [--manifest public/frames/manifest.json]
 */
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join, relative, resolve } from "node:path";
import { gzipSync } from "node:zlib";

const root = resolve(import.meta.dirname, "..");
const args = process.argv.slice(2);
const opt = (flag, fallback) => (args.includes(flag) ? args[args.indexOf(flag) + 1] : fallback);
const dist = resolve(root, opt("--dist", process.env.NEXT_DIST_DIR || ".next"));
const manifestPath = resolve(root, opt("--manifest", "public/frames/manifest.json"));

const KB = 1024;
const MB = 1_000_000;
const budgets = {
  js: 160 * KB,
  desktop: 38 * MB,
  phone: 15 * MB,
};

/** @type {{ check: string, actual: number, budget: number | null, unit: "KB" | "MB", note?: string }[]} */
const rows = [];
const warnings = [];
let failed = false;

function fmt(bytes, unit) {
  return unit === "KB" ? `${(bytes / KB).toFixed(1)} KB` : `${(bytes / MB).toFixed(2)} MB`;
}

/* ---------- JS on / ---------- */
function findHomeHtml() {
  const direct = join(dist, "server", "app", "index.html");
  if (existsSync(direct)) return direct;
  // Fallback: any prerendered index.html directly under server/app (route groups are stripped).
  const dir = join(dist, "server", "app");
  if (!existsSync(dir)) return null;
  const match = readdirSync(dir).find((n) => n === "index.html" || n === "page.html");
  return match ? join(dir, match) : null;
}

const home = findHomeHtml();
if (!home) {
  console.error(`check-budgets: no built home page under ${relative(root, dist)}/server/app. Run \`pnpm build\` first.`);
  process.exit(2);
}
const html = readFileSync(home, "utf8");
const chunkRefs = new Set();
for (const m of html.matchAll(/\/_next\/(static\/chunks\/[^"'\s\\)]+?\.js)/g)) chunkRefs.add(m[1]);
// Legacy polyfills are served with `noModule`: modern browsers never download them, so they don't count.
for (const m of html.matchAll(/<script[^>]*src="\/_next\/(static\/chunks\/[^"]+?\.js)"[^>]*noModule[^>]*>/gi)) chunkRefs.delete(m[1]);

let jsGzip = 0;
let jsRaw = 0;
const missing = [];
const perChunk = [];
for (const ref of chunkRefs) {
  // Turbopack URL-encodes names like "[root-of-the-server]"; the file on disk is decoded.
  const decoded = join(dist, decodeURIComponent(ref));
  const file = existsSync(decoded) ? decoded : join(dist, ref);
  if (!existsSync(file)) {
    missing.push(ref);
    continue;
  }
  const buf = readFileSync(file);
  const gz = gzipSync(buf, { level: 9 }).length;
  jsRaw += buf.length;
  jsGzip += gz;
  perChunk.push({ ref, gz });
}
if (missing.length) warnings.push(`${missing.length} referenced chunk(s) not found on disk (e.g. ${missing[0]})`);
rows.push({
  check: `JS on / (gzip, ${chunkRefs.size} chunks)`,
  actual: jsGzip,
  budget: budgets.js,
  unit: "KB",
  note: `raw ${fmt(jsRaw, "KB")}`,
});

/* ---------- frames ---------- */
if (!existsSync(manifestPath)) {
  warnings.push(`${relative(root, manifestPath)} not found; frame budgets skipped (run \`pnpm frames\` or \`pnpm frames:placeholder\`).`);
} else {
  /** @type {{ shots?: { key: string, sets?: Record<string, { frames?: number, bytes?: number }> }[] }} */
  const manifest = JSON.parse(readFileSync(manifestPath, "utf8"));
  const shots = Array.isArray(manifest.shots) ? manifest.shots : [];
  /** @type {Record<string, { bytes: number, frames: number }>} */
  const totals = {};
  for (const shot of shots) {
    for (const [set, info] of Object.entries(shot.sets ?? {})) {
      totals[set] ??= { bytes: 0, frames: 0 };
      totals[set].bytes += Number(info?.bytes ?? 0);
      totals[set].frames += Number(info?.frames ?? 0);
    }
  }
  for (const set of ["desktop", "phone", "desktop-lite", ...Object.keys(totals).filter((s) => !["desktop", "phone", "desktop-lite"].includes(s))]) {
    const t = totals[set];
    if (!t) {
      if (set === "desktop" || set === "phone") warnings.push(`manifest has no "${set}" set`);
      continue;
    }
    rows.push({
      check: `Frames, ${set} (${shots.length} shots)`,
      actual: t.bytes,
      budget: budgets[set] ?? null,
      unit: "MB",
      note: `${t.frames} frames`,
    });
  }
}

/* ---------- report ---------- */
const table = rows.map((r) => {
  const over = r.budget !== null && r.actual >= r.budget;
  if (over) failed = true;
  return {
    Check: r.check,
    Actual: fmt(r.actual, r.unit),
    Budget: r.budget === null ? "—" : `< ${fmt(r.budget, r.unit)}`,
    Used: r.budget === null ? "—" : `${((r.actual / r.budget) * 100).toFixed(0)}%`,
    Status: r.budget === null ? "info" : over ? "OVER" : "ok",
    Note: r.note ?? "",
  };
});
console.log(`\ncheck-budgets (${relative(root, home)})\n`);
console.table(table);
if (perChunk.length && (failed || args.includes("--verbose"))) {
  console.log("\nLargest chunks on / (gzip):");
  for (const c of perChunk.sort((a, b) => b.gz - a.gz).slice(0, 10)) console.log(`  ${fmt(c.gz, "KB").padStart(10)}  ${c.ref}`);
}
for (const w of warnings) console.warn(`warning: ${w}`);
if (failed) {
  console.error("\ncheck-budgets: over budget. See docs/LANDING_PROMPT.md §9 and docs/plans/L0.md (D3) for the levers.");
  process.exit(1);
}
console.log("\ncheck-budgets: ok");
