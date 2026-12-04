#!/usr/bin/env node
/**
 * EximFlow enquiries: a tiny service that stores every website enquiry in SQLite and emails it.
 *
 *   POST /enquiries   Bearer ENQUIRIES_TOKEN, JSON body. Stored first, then emailed (Resend).
 *   GET  /enquiries   Bearer ENQUIRIES_TOKEN, ?limit=50. Most recent first.
 *   GET  /health      No auth. { ok, pending }.
 *
 * Every enquiry is written before any email is attempted, so nothing is lost if Resend is down or
 * not configured yet. Unsent enquiries are retried every RETRY_MINUTES with an idempotency key, so a
 * retry never sends the same enquiry twice.
 *
 * No dependencies: Node 22.13+ (node:sqlite, fetch). Configuration comes from the environment:
 *   ENQUIRIES_TOKEN  shared secret the website sends (required)
 *   RESEND_API_KEY   Resend key; without it enquiries are stored and wait to be emailed
 *   NOTIFY_TO        comma-separated recipients
 *   MAIL_FROM        sender on a domain verified in Resend
 *   DB_PATH          SQLite file (default ./enquiries.db)
 *   HOST, PORT       listen address (default 127.0.0.1:3020; keep it private)
 */
import { createServer } from "node:http";
import { mkdirSync } from "node:fs";
import { dirname } from "node:path";
import { timingSafeEqual } from "node:crypto";
import { DatabaseSync } from "node:sqlite";

const env = process.env;
const HOST = env.HOST || "127.0.0.1";
const PORT = Number(env.PORT || 3020);
const TOKEN = env.ENQUIRIES_TOKEN || "";
const DB_PATH = env.DB_PATH || "./enquiries.db";
const NOTIFY_TO = (env.NOTIFY_TO || "").split(",").map((s) => s.trim()).filter(Boolean);
const MAIL_FROM = env.MAIL_FROM || "EximFlow Website <hello@eximflow.online>";
const RETRY_MINUTES = Number(env.RETRY_MINUTES || 5);
const RESEND_URL = env.RESEND_URL || "https://api.resend.com/emails";
const MAX_ATTEMPTS = 12;
const MAX_BODY = 64 * 1024;

if (!TOKEN) {
  console.error("ENQUIRIES_TOKEN is required");
  process.exit(1);
}

// ---------- storage ----------

mkdirSync(dirname(DB_PATH), { recursive: true });
const db = new DatabaseSync(DB_PATH);
db.exec(`
  PRAGMA journal_mode = WAL;
  PRAGMA busy_timeout = 5000;
  CREATE TABLE IF NOT EXISTS enquiries (
    id             INTEGER PRIMARY KEY AUTOINCREMENT,
    created_at     TEXT    NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
    intent         TEXT,
    name           TEXT,
    email          TEXT    NOT NULL,
    company        TEXT,
    country        TEXT,
    role           TEXT,
    trade          TEXT,
    shipments      TEXT,
    tools          TEXT,
    message        TEXT,
    consent        INTEGER,
    data           TEXT    NOT NULL,
    referrer       TEXT,
    user_agent     TEXT,
    ip             TEXT,
    emailed_at     TEXT,
    email_id       TEXT,
    email_attempts INTEGER NOT NULL DEFAULT 0,
    email_error    TEXT
  );
  CREATE INDEX IF NOT EXISTS enquiries_created_at ON enquiries (created_at DESC);
  CREATE INDEX IF NOT EXISTS enquiries_pending ON enquiries (emailed_at) WHERE emailed_at IS NULL;
`);

const insert = db.prepare(`
  INSERT INTO enquiries (intent, name, email, company, country, role, trade, shipments, tools, message, consent, data, referrer, user_agent, ip)
  VALUES (:intent, :name, :email, :company, :country, :role, :trade, :shipments, :tools, :message, :consent, :data, :referrer, :user_agent, :ip)
`);
const byId = db.prepare("SELECT * FROM enquiries WHERE id = ?");
const pending = db.prepare(
  `SELECT * FROM enquiries WHERE emailed_at IS NULL AND email_attempts < ${MAX_ATTEMPTS} ORDER BY id LIMIT 20`,
);
const pendingCount = db.prepare("SELECT count(*) AS n FROM enquiries WHERE emailed_at IS NULL");
const recent = db.prepare("SELECT * FROM enquiries ORDER BY id DESC LIMIT ?");
const markSent = db.prepare(
  "UPDATE enquiries SET emailed_at = strftime('%Y-%m-%dT%H:%M:%fZ', 'now'), email_id = ?, email_error = NULL, email_attempts = email_attempts + 1 WHERE id = ?",
);
const markFailed = db.prepare("UPDATE enquiries SET email_error = ?, email_attempts = email_attempts + 1 WHERE id = ?");

const str = (v, max = 500) => (v === undefined || v === null || v === "" ? null : String(v).slice(0, max));
const EMAIL_RE = /^[^\s@<>()[\],;:"]+@[^\s@<>()[\],;:"]+\.[^\s@<>()[\],;:"]{2,}$/;

/** Validates the minimum (a reply address) and keeps every other field as submitted. */
function toRow(body, meta) {
  const email = str(body.email, 200);
  if (!email || !EMAIL_RE.test(email)) return { error: "A valid email is required." };
  const tools = Array.isArray(body.tools) ? body.tools.map((t) => String(t).slice(0, 60)).slice(0, 20) : [];
  return {
    row: {
      intent: str(body.intent, 40),
      name: str(body.name, 200),
      email,
      company: str(body.company, 200),
      country: str(body.country, 100),
      role: str(body.role, 100),
      trade: str(body.trade, 40),
      shipments: str(body.shipments, 40),
      tools: JSON.stringify(tools),
      message: str(body.message, 5000),
      consent: body.consent === true || body.consent === "true" || body.consent === "on" ? 1 : 0,
      data: JSON.stringify(body).slice(0, MAX_BODY),
      referrer: str(meta.referrer),
      user_agent: str(meta.userAgent),
      ip: str(meta.ip, 100),
    },
  };
}

// ---------- email ----------

const escapeHtml = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

const LABELS = {
  intent: "Intent",
  name: "Name",
  email: "Email",
  company: "Company",
  country: "Country",
  role: "Role",
  trade: "Trade",
  shipments: "Shipments / month",
  tools: "Tools",
  message: "Message",
  consent: "Consent to contact",
};
const INTENTS = { partner: "Design-partner application", demo: "Walkthrough request" };

function display(key, v) {
  if (key === "intent") return INTENTS[v] ?? String(v);
  if (Array.isArray(v)) return v.length ? v.join(", ") : "—";
  if (typeof v === "boolean") return v ? "Yes" : "No";
  if (v === null || v === undefined || v === "") return "—";
  return typeof v === "object" ? JSON.stringify(v) : String(v);
}

/** Known fields in a fixed order, then anything else the form sent, then request details. */
function emailRows(e) {
  const data = JSON.parse(e.data);
  const rows = Object.keys(LABELS).filter((k) => k in data).map((k) => [LABELS[k], display(k, data[k])]);
  for (const [k, v] of Object.entries(data)) if (!(k in LABELS) && !k.startsWith("_")) rows.push([k, display(k, v)]);
  rows.push(["Received", `${e.created_at} (enquiry #${e.id})`]);
  if (e.referrer) rows.push(["Page", e.referrer]);
  if (e.ip) rows.push(["IP", e.ip]);
  return rows;
}

async function sendEmail(e) {
  const key = env.RESEND_API_KEY;
  if (!key || NOTIFY_TO.length === 0) return { skipped: true };
  const data = JSON.parse(e.data);
  const rows = emailRows(e);
  const subject =
    `${INTENTS[data.intent] ?? "Website enquiry"}: ${data.company || data.name || e.email}` +
    (data.country ? ` (${data.country}${data.trade ? `, ${String(data.trade).toLowerCase()}` : ""})` : "");
  const text = rows.map(([k, v]) => `${k}: ${v}`).join("\n");
  const html =
    `<table cellpadding="6" style="font:14px/1.45 system-ui,sans-serif;border-collapse:collapse">` +
    rows
      .map(
        ([k, v]) =>
          `<tr><th align="left" valign="top" style="color:#52525b;font-weight:500;padding-right:16px">${escapeHtml(k)}</th>` +
          `<td style="color:#1f2a3a;white-space:pre-wrap">${escapeHtml(v)}</td></tr>`,
      )
      .join("") +
    `</table>`;
  const res = await fetch(RESEND_URL, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
      "Idempotency-Key": `eximflow-enquiry-${e.id}`,
    },
    body: JSON.stringify({ from: MAIL_FROM, to: NOTIFY_TO, subject, text, html, reply_to: e.email }),
    signal: AbortSignal.timeout(10000),
  });
  if (!res.ok) throw new Error(`Resend ${res.status}: ${(await res.text().catch(() => "")).slice(0, 300)}`);
  const body = await res.json().catch(() => ({}));
  return { id: body.id ?? null };
}

async function deliver(e) {
  try {
    const r = await sendEmail(e);
    if (r.skipped) return "pending";
    markSent.run(r.id, e.id);
    return "sent";
  } catch (err) {
    markFailed.run(String(err.message || err).slice(0, 500), e.id);
    console.error(`[enquiries] email for #${e.id} failed:`, err.message || err);
    return "failed";
  }
}

let retrying = false;
async function retryPending() {
  if (retrying || !env.RESEND_API_KEY) return;
  retrying = true;
  try {
    for (const e of pending.all()) await deliver(e);
  } finally {
    retrying = false;
  }
}

// ---------- http ----------

function authorized(req) {
  const given = Buffer.from((req.headers.authorization || "").replace(/^Bearer\s+/i, ""));
  const want = Buffer.from(TOKEN);
  return given.length === want.length && timingSafeEqual(given, want);
}

function send(res, status, body) {
  res.writeHead(status, { "Content-Type": "application/json", "Cache-Control": "no-store" });
  res.end(JSON.stringify(body));
}

function readJson(req) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on("data", (c) => {
      size += c.length;
      if (size > MAX_BODY) {
        reject(Object.assign(new Error("Body too large"), { status: 413 }));
        req.destroy();
      } else chunks.push(c);
    });
    req.on("end", () => {
      try {
        const v = JSON.parse(Buffer.concat(chunks).toString("utf8") || "{}");
        if (!v || typeof v !== "object" || Array.isArray(v)) throw new Error("Expected a JSON object");
        resolve(v);
      } catch (err) {
        reject(Object.assign(err, { status: 400 }));
      }
    });
    req.on("error", reject);
  });
}

const server = createServer(async (req, res) => {
  const url = new URL(req.url, "http://local");
  try {
    if (url.pathname === "/health" && req.method === "GET") {
      return send(res, 200, { ok: true, pending: pendingCount.get().n, email: Boolean(env.RESEND_API_KEY) });
    }
    if (url.pathname !== "/enquiries") return send(res, 404, { error: "Not found" });
    if (!authorized(req)) return send(res, 401, { error: "Unauthorized" });

    if (req.method === "GET") {
      const limit = Math.min(500, Math.max(1, Number(url.searchParams.get("limit")) || 50));
      return send(res, 200, recent.all(limit).map((e) => ({ ...e, tools: JSON.parse(e.tools || "[]"), data: JSON.parse(e.data) })));
    }
    if (req.method !== "POST") return send(res, 405, { error: "Method not allowed" });

    const body = await readJson(req);
    const { _meta: meta = {}, ...fields } = body;
    const parsed = toRow(fields, meta);
    if (parsed.error) return send(res, 422, { error: parsed.error });
    const { lastInsertRowid } = insert.run(parsed.row);
    const id = Number(lastInsertRowid);
    console.info(`[enquiries] stored #${id} (${parsed.row.intent ?? "enquiry"}, ${parsed.row.country ?? "?"})`);
    const email = await deliver(byId.get(id));
    return send(res, 201, { id, email });
  } catch (err) {
    if (err.status) return send(res, err.status, { error: err.message });
    console.error("[enquiries] request failed:", err);
    return send(res, 500, { error: "Internal error" });
  }
});

server.listen(PORT, HOST, () => {
  console.info(`[enquiries] listening on ${HOST}:${PORT}, db ${DB_PATH}, email ${env.RESEND_API_KEY ? "on" : "off (no RESEND_API_KEY)"}`);
  retryPending();
});
const timer = setInterval(retryPending, RETRY_MINUTES * 60_000);

for (const sig of ["SIGTERM", "SIGINT"]) {
  process.on(sig, () => {
    clearInterval(timer);
    server.close(() => {
      db.close();
      process.exit(0);
    });
  });
}
