#!/usr/bin/env node
/**
 * Wording gate (docs/LANDING_PROMPT.md §1 "Voice", §13 L4).
 *
 * Fails (exit 1) when user-facing text says "agent"/"agents" or uses hype words.
 * Scans:
 *   1. Built HTML, RSC payloads and route-handler bodies in .next/server/app
 *      (visible text, alt/title/aria-label/placeholder/meta content, JSON-LD, RSC strings).
 *   2. String literals in .next/static/chunks/**.js that read like sentences.
 *   3. Source copy: content/**.ts string literals and app/**.mdx text.
 *
 * Framework noise is excluded: "user-agent", "userAgent", "navigator.userAgent",
 * and anything that is not a human sentence in JS chunks.
 *
 * Usage: node scripts/check-wording.mjs [--dist .next] [--no-build]
 */
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative, resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const args = process.argv.slice(2);
const distArg = args.includes("--dist") ? args[args.indexOf("--dist") + 1] : process.env.NEXT_DIST_DIR || ".next";
const dist = resolve(root, distArg);
const sourceOnly = args.includes("--no-build");

const BANNED = [
  { name: "agent", re: /\bagents?\b/gi },
  { name: "hype", re: /\b(?:revolutionary|seamless(?:ly)?|cutting[\s-]edge)\b/gi },
];
/** Technical phrases that contain the word but are never copy. */
const ALLOW = /\buser[\s_-]?agents?\b|\buserAgent\b|navigator\.userAgent|\bx-agent\b|\bhttp[\s_-]?agent\b|\bagent[\s_-]?(?:keepalive|options)\b/gi;

/** @type {{file: string, kind: string, word: string, snippet: string}[]} */
const hits = [];
let scannedFiles = 0;

function walk(dir, test, out = []) {
  if (!existsSync(dir)) return out;
  for (const name of readdirSync(dir)) {
    if (name === "node_modules" || name.startsWith(".git")) continue;
    const p = join(dir, name);
    const st = statSync(p);
    if (st.isDirectory()) walk(p, test, out);
    else if (test(p)) out.push(p);
  }
  return out;
}

function check(text, file, kind) {
  if (!text) return;
  const cleaned = text.replace(ALLOW, (m) => " ".repeat(m.length));
  for (const { name, re } of BANNED) {
    re.lastIndex = 0;
    let m;
    while ((m = re.exec(cleaned))) {
      const from = Math.max(0, m.index - 60);
      const to = Math.min(text.length, m.index + m[0].length + 60);
      hits.push({
        file: relative(root, file),
        kind: `${kind}/${name}`,
        word: m[0],
        snippet: text.slice(from, to).replace(/\s+/g, " ").trim(),
      });
    }
  }
}

const decode = (s) =>
  s
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)));

/** Visible text + text-bearing attributes + JSON-LD from an HTML document. */
function htmlText(html) {
  const parts = [];
  for (const m of html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)) parts.push(m[1]);
  for (const m of html.matchAll(/\s(?:alt|title|aria-label|placeholder|content)="([^"]*)"/gi)) parts.push(decode(m[1]));
  const body = html
    .replace(/<script\b[\s\S]*?<\/script>/gi, " ")
    .replace(/<style\b[\s\S]*?<\/style>/gi, " ")
    .replace(/<!--[\s\S]*?-->/g, " ")
    .replace(/<[^>]+>/g, " ");
  parts.push(decode(body));
  return parts.join("\n");
}

const STRING_RE = /"((?:[^"\\\n]|\\.){2,})"|'((?:[^'\\\n]|\\.){2,})'|`((?:[^`\\$]|\\.){2,})`/g;

function stringLiterals(src) {
  const out = [];
  for (const m of src.matchAll(STRING_RE)) {
    const raw = m[1] ?? m[2] ?? m[3] ?? "";
    out.push(raw.replace(/\\n/g, " ").replace(/\\u([0-9a-f]{4})/gi, (_, h) => String.fromCharCode(parseInt(h, 16))).replace(/\\(.)/g, "$1"));
  }
  return out;
}

/** Heuristic: a string a person would read (3+ words, mostly letters, no code punctuation). */
function looksLikeSentence(s) {
  const t = s.trim();
  if (t.length < 12 || t.length > 2000) return false;
  if (!/^[A-Za-z"'“(]/.test(t)) return false;
  if (/[{};=<>|\\]|=>|\$\{|__|\b(?:function|return|const|var|let|typeof|undefined|null)\b/.test(t)) return false;
  if (/^(?:[\w-]+\s+){2,}[\w-]+$/.test(t) && !/[A-Z.,!?]/.test(t)) return false; // class lists like "flex items-center gap-2"
  const words = t.split(/\s+/).filter((w) => /[a-z]/i.test(w));
  if (words.length < 3) return false;
  const letters = (t.match(/[A-Za-z\s.,'’!?:()\-–—]/g) ?? []).length;
  return letters / t.length > 0.85;
}

/* ---------- 1. build output ---------- */
if (!sourceOnly) {
  const appDir = join(dist, "server", "app");
  if (!existsSync(appDir)) {
    console.error(`check-wording: ${relative(root, appDir) || appDir} not found. Run \`pnpm build\` first (or pass --no-build).`);
    process.exit(2);
  }
  for (const file of walk(appDir, (p) => /\.(html|rsc|body)$/.test(p))) {
    scannedFiles++;
    const src = readFileSync(file, "utf8");
    if (file.endsWith(".html")) check(htmlText(src), file, "html");
    else if (file.endsWith(".rsc")) check(stringLiterals(src).filter((s) => /[a-z]/i.test(s) && !s.startsWith("$")).join("\n"), file, "rsc");
    else check(src, file, "body");
  }

  const chunks = join(dist, "static", "chunks");
  for (const file of walk(chunks, (p) => p.endsWith(".js"))) {
    scannedFiles++;
    const sentences = stringLiterals(readFileSync(file, "utf8")).filter(looksLikeSentence);
    check(sentences.join("\n"), file, "js");
  }
}

/* ---------- 2. source copy ---------- */
for (const file of walk(join(root, "content"), (p) => /\.(ts|tsx)$/.test(p))) {
  scannedFiles++;
  const src = readFileSync(file, "utf8").replace(/\/\*[\s\S]*?\*\/|^\s*\/\/.*$/gm, " ");
  check(stringLiterals(src).join("\n"), file, "content");
}
for (const file of walk(join(root, "app"), (p) => /\.mdx?$/.test(p))) {
  scannedFiles++;
  const src = readFileSync(file, "utf8")
    .replace(/^(?:import|export)\s.*$/gm, " ")
    .replace(/\{\/\*[\s\S]*?\*\/\}/g, " ");
  check(src, file, "mdx");
}

/* ---------- report ---------- */
const unique = [...new Map(hits.map((h) => [`${h.file}|${h.kind}|${h.word}|${h.snippet}`, h])).values()];
if (unique.length) {
  console.error(`\ncheck-wording: ${unique.length} problem(s) in user-facing text\n`);
  for (const h of unique) console.error(`  ${h.file}  [${h.kind}] "${h.word}"\n    … ${h.snippet} …\n`);
  console.error('Rule: never say "agent"; no hype words (revolutionary, seamless, cutting-edge). See CLAUDE.md.');
  process.exit(1);
}
console.log(`check-wording: ok (${scannedFiles} files scanned${sourceOnly ? ", source only" : ""})`);
