# L7 · Post-film redesign — art direction

Feedback on v1: the page "falls off" after the film. The film is cinematic navy; the sections switch to pale, generic SaaS cards (small mock UIs in identical rounded cards, empty whitespace, all-caps mono eyebrows, 01/02/03 on everything). v2 fixes the *continuity* and the *scale*.

## Concept — "One voyage, one record"

The page never leaves the sea at night. The film ends at a dusk port; the product sections continue in the same deep-navy world, and the product UI glows like a port control room. **Paper appears only where paper belongs** — the documents themselves (BL, invoice) and the pricing rate sheet — so "paperwork" is literally the light material on the page. **Coral means an exception** (a finding, an urgent cut-off, a late payment), exactly as in the product. **Cyan means live / AI.** Nothing else gets colour.

## Tokens (already in app/globals.css — do not add new colours)

| Role | Token | Hex |
|---|---|---|
| Page base after the film | `navy-ink` | #0F1520 |
| Raised surface / app chrome | `navy-deep` | #1B2433 |
| Cards inside app chrome | `navy` | #253042 |
| Live / AI / active | `cyan` (gradient to `blue` #1586D2) | #0AD2EE |
| Exceptions only | `coral` | #F97D5B (never body text) |
| Documents + pricing sheet | `paper` / `ink` | #F4F4F1 / #1F2A3A |

Body text on dark: `text-white/72` minimum (≥ 4.5:1 on navy-ink); secondary `text-white/55` only for ≥ 18px. Hairlines `white/8`–`white/12`.

## Type

- Geist 800, tracking −0.04em, for display. Section headlines are **big**: `clamp(2.75rem, 1.2rem + 5vw, 6.5rem)`, line-height 0.95–1.0, max ~14 words. Left-aligned (the film was centred; the product story reads left-to-right like a document).
- Geist 400/500 body, 18–20px on desktop, line-height 1.6, max 60ch.
- Geist Mono **only for real codes and values**: EXP-0418, INNSA → DEHAM, HS 5205.23, 31:12:04, INV/26-27/0371, ₹2.1L. Never for labels.
- **No all-caps eyebrows. No "01 / 02 / 03" unless the content is a real sequence** (How it works steps and the journey stages are; nothing else is). No `→` appended to button text. No middle-dot meta strings in headings.

## Motion

One orchestrated idea per section at most, and it is **scroll-linked story or a response to the visitor's action** — never fade-up-on-every-block. Remove `data-reveal` usage from the redesigned sections. Respect `prefers-reduced-motion` (show the end state, no pinning). All scroll-linked work: one rAF / IntersectionObserver, write styles via refs, no React state at scroll rate. Must stay smooth: animate only `transform` and `opacity`; **no `backdrop-filter` inside sections** (use solid translucent navy instead).

## Sections

```
FILM (unchanged) ─ ends on the arrival port
│
├─ How it works  ·  sticky story (~3 screens of scroll)  ·  dark
│    ┌────────────────────────┬──────────────────────────────────────┐
│    │ AI drafts.             │                                      │
│    │ You approve.           │   ONE large app window (≈ 640–760px) │
│    │                        │   that changes state per step:       │
│    │ 1 It reads        ●━━━ │   inbox → document + coral finding → │
│    │ 2 It prepares…    ○    │   approval card ("Approve & send")   │
│    │ 3 You approve     ○    │                                      │
│    └────────────────────────┴──────────────────────────────────────┘
│    mobile: headline, then each step's text followed by its window (no pin)
│
├─ Product tour  ·  dark, one big screen
│    headline left ─────────────────────────────────────────────
│    [ Operations | Document review | Approvals | Shipments ]  ← segmented control (click/keyboard; arrow keys)
│    ┌──────────────── full-width app window (max 1200px) ────────────────┐
│    │  real-looking UI, hotspots with 2–3 numbered callouts beside it     │
│    └─────────────────────────────────────────────────────────────────────┘
│    the window tilts/settles into place once as it enters (the one moment)
│
├─ What it handles  ·  "From first enquiry to the last incentive" · dark
│    desktop: pinned horizontal voyage (~2.5 screens): a route line runs across
│    nine stops (Enquiry → Quotation → PI → Booking → Documents → Customs →
│    Tracking → Payment → Incentives); the line fills as you scroll; each stop
│    is a port card with the documents/tasks as paper "tags" (mono codes).
│    mobile: vertical route, same cards.
│
├─ Works with  ·  dark, compact
│    "Works inside the tools you already use" — a typographic list (large names:
│    Gmail, Outlook, WhatsApp Business, Tally, Excel) each with one plain line of
│    what EximFlow does there; then "and with your forwarders, CHAs, banks and
│    carriers" + carrier names as text. Trademark note. No logo tiles.
│
├─ Security  ·  dark (navy-deep band)
│    four promises as big 2×2 statements, each with one concrete proof object:
│    a rule toggle · an isolated-company diagram · a blocked "change the bank
│    account" email with the instruction struck · an audit log line for EXP-0418
│
├─ Pricing  ·  THE paper moment (`data-header="light"`)
│    a rate sheet: one paper sheet with three columns separated by hairlines
│    (Starter · Growth (recommended) · Fleet), [PRICE] placeholders, annual
│    switch, rows below. Not three floating cards.
│
├─ FAQ  ·  dark, two columns (headline left, accordion right)
│
└─ Final CTA  ·  full-bleed still of the arrival shot (/posters/06-arrival-desktop-static.avif,
     -phone-static on portrait) under a navy scrim, giant headline, two CTAs.
     Footer below on navy-ink.
```

## Quality floor

Responsive to 360px; visible focus; one h2 per section; contrast ≥ 4.5:1 for body; Lighthouse a11y 100; JS budget on `/` is tight (≈ 1.5 KB headroom) — prefer server components + CSS; any new client component must be tiny.
