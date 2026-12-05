# Enquiries service

Stores every `/contact` form submission in SQLite and emails it to the team through Resend.
One file, no dependencies (Node 22.13+: `node:sqlite`, `fetch`).

The website's server action (`app/(marketing)/contact/actions.ts` → `lib/leads/forward.ts`) validates
the form and POSTs the lead here over localhost. The service is never exposed publicly.

## API

| Method | Path | Auth | |
|---|---|---|---|
| `POST` | `/enquiries` | `Bearer ENQUIRIES_TOKEN` | JSON body. Stored, then emailed. `201 { id, email: "sent" \| "pending" \| "failed" }` |
| `GET` | `/enquiries?limit=50` | `Bearer ENQUIRIES_TOKEN` | Most recent first |
| `GET` | `/health` | none | `{ ok, pending, email }` |

Every field in the body is kept (`data` column holds the full JSON); the known form fields also get
their own columns. `_meta` (`referrer`, `userAgent`, `ip`) is stored separately.

An enquiry is written before any email is attempted. Unsent ones (no key yet, Resend down) are
retried every `RETRY_MINUTES` (default 5) with an idempotency key, so a retry never duplicates.

## Configuration

`/etc/eximflow-enquiries.env` (mode 600):

```
ENQUIRIES_TOKEN=<long random secret, same value as the website's ENQUIRIES_TOKEN>
RESEND_API_KEY=<Resend API key with sending access>
NOTIFY_TO=<comma-separated recipients>
MAIL_FROM=EximFlow Website <hello@eximflow.online>
```

## Deploy (VM)

```
install -d /opt/eximflow-enquiries
install -m 644 server.mjs /opt/eximflow-enquiries/
install -m 644 eximflow-enquiries.service /etc/systemd/system/
systemctl daemon-reload && systemctl enable --now eximflow-enquiries
curl -s http://127.0.0.1:3020/health
```

Website env: `ENQUIRIES_URL=http://127.0.0.1:3020/enquiries`, `ENQUIRIES_TOKEN=<same secret>`.

## Reading enquiries

```
curl -s -H "Authorization: Bearer $ENQUIRIES_TOKEN" "http://127.0.0.1:3020/enquiries?limit=20"
```

The database is `/var/lib/eximflow-enquiries/enquiries.db` (systemd `StateDirectory`; SQLite WAL mode).
Back it up with `sqlite3 enquiries.db ".backup /path/enquiries-$(date +%F).db"`.
