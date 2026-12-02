-- Design-partner applications and demo requests from eximflow.online/contact.
-- Idempotent: lib/leads/store.ts runs the same statements lazily on first insert,
-- so applying this by hand (psql "$DATABASE_URL" -f db/schema.sql) is optional.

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
);

CREATE INDEX IF NOT EXISTS leads_created_at_idx ON leads (created_at DESC);
CREATE INDEX IF NOT EXISTS leads_email_idx ON leads (lower(email));
