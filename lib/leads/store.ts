import { neon, type NeonQueryFunction } from "@neondatabase/serverless";
import type { Lead } from "./schema";

/**
 * Lead storage in Neon Postgres (HTTP driver, one round trip per statement).
 * Without DATABASE_URL (local dev, preview builds) the lead is logged and dropped.
 * The table definition mirrors db/schema.sql and is created lazily once per instance.
 */

export type LeadMeta = { referrer?: string; userAgent?: string };
export type StoreResult = { status: "stored"; id: string } | { status: "skipped" };

let sql: NeonQueryFunction<false, false> | null = null;
let ready: Promise<void> | null = null;

function client() {
  const url = process.env.DATABASE_URL;
  if (!url) return null;
  sql ??= neon(url);
  return sql;
}

async function ensureTable(db: NeonQueryFunction<false, false>) {
  await db`
    CREATE TABLE IF NOT EXISTS leads (
      id             bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
      created_at     timestamptz NOT NULL DEFAULT now(),
      intent         text        NOT NULL CHECK (intent IN ('partner', 'demo')),
      name           text        NOT NULL,
      email          text        NOT NULL,
      company        text        NOT NULL,
      country        text        NOT NULL,
      role           text        NOT NULL,
      trade          text        NOT NULL CHECK (trade IN ('Export', 'Import', 'Both')),
      shipments_band text        NOT NULL,
      tools          text[]      NOT NULL DEFAULT '{}',
      message        text,
      consent        boolean     NOT NULL,
      referrer       text,
      user_agent     text
    )`;
  await db`CREATE INDEX IF NOT EXISTS leads_created_at_idx ON leads (created_at DESC)`;
  await db`CREATE INDEX IF NOT EXISTS leads_email_idx ON leads (lower(email))`;
}

const clip = (v: string | undefined, max: number) => (v ? v.slice(0, max) : null);

export async function storeLead(lead: Lead, meta: LeadMeta = {}): Promise<StoreResult> {
  const db = client();
  if (!db) {
    console.info("[leads] DATABASE_URL not set; lead not stored", {
      intent: lead.intent,
      company: lead.company,
      country: lead.country,
      role: lead.role,
      trade: lead.trade,
    });
    return { status: "skipped" };
  }

  ready ??= ensureTable(db).catch((err: unknown) => {
    ready = null; // retry on the next submission
    throw err;
  });
  await ready;

  const rows = await db`
    INSERT INTO leads (intent, name, email, company, country, role, trade, shipments_band, tools, message, consent, referrer, user_agent)
    VALUES (
      ${lead.intent}, ${lead.name}, ${lead.email}, ${lead.company}, ${lead.country}, ${lead.role}, ${lead.trade}, ${lead.shipments},
      ${lead.tools}, ${lead.message ?? null}, ${lead.consent},
      ${clip(meta.referrer, 500)}, ${clip(meta.userAgent, 500)}
    )
    RETURNING id`;
  return { status: "stored", id: String(rows[0]?.id ?? "") };
}
