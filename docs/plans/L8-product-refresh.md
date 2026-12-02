# L8 · Landing refresh from the real product (Dec 2026)

The web app (`eximflow-frontend`, branch `build/fe-all`, 183 routes) is far ahead of what the landing page says. This pass makes the landing page tell the truth about the product and *show* it, using real screenshots captured from the app.

## What the product is now (reviewed screen by screen)

| Area | What the app does (real names from the UI) |
|---|---|
| Who | Owners, sales, operations, purchasing and finance at 5–200-person **exporters, importers and merchant traders, anywhere**. Shipments are `EXP-…` and `IMP-…`. |
| One record per trade | "The back office of a trading company: one record per trade from enquiry to cash, documents generated from that record, every deadline watched, and AI that reads, checks, drafts and chases, with a person approving anything that leaves the company." |
| Operations home | "Good afternoon, Asha" · *Next hard cut-off* countdown (14:09:56, DG declaration cut-off, EXP-0418, in port time IST) · *Documents ready to ship* 91% ring (blocking mismatches / awaited / in review / verified) · *Money in motion* (receivables 1.84M USD, 412.65K EUR, 96.4K AED) · *At risk* shipments with status lanes · *My tasks due* · banner "46 tasks done overnight. 5 decisions need you." |
| Waiting for you (approvals) | Card: "Suggested by AI · Documentation desk · 94% confident"; *What started it* / *Why it's here* / *If you approve*; email draft; *Evidence* with page refs (Draft BL p.1, LC field 59); "Allow similar from now on"; **Approve & send**; "You can undo for 30 seconds after approving." Filters: Deadline risk · Money · Decisions. Phone: "Swipe to approve". |
| Inbox | Email + WhatsApp in one list, any language (Vietnamese, Arabic, German…); AI reads a PO: "Purchase order · 96% confident · What it says (PO number, quantity, Incoterm, ship by) · Linked to SO-26-0231 by AI · Suggested next steps · Draft with AI". |
| Purser | The named AI assistant. "Ask about your trade — answers cite your records; drafts wait for your approval." "Purser drafts, it never sends, pays, files or deletes." Skills (e.g. "Owner brief"). ⌘J from anywhere. |
| AI desks | "AI workers shaped like your team's roles": Documentation, Logistics, Collections, Sales desks — **Off / Shadow mode / On**, accuracy, spend, waiting. "Desks never change a record themselves." |
| Autonomy | Matrix per action × recipient (forwarders, suppliers, customers, banks, internal, government, new recipients): **Always ask / Ask if unsure / Act, then tell me**. **Never automatic**: move money, change bank details, file with a government system, accept an LC amendment, change price/quantity/dates agreed with the buyer, delete data, remember a fact learned by AI, add a suggested rule, first message to a new recipient. Suggestions: "You approved the last 23 without changes. Let it run as 'Act, then tell me'?" |
| Automations | "Choose what runs on its own and what waits for you" — today handled, waiting, done automatically with an undo window, accuracy; learned facts to confirm. |
| Breadth | Sell: Pipeline, Enquiries, Quotations (costing), Sales orders, Proforma · Buy: Purchase orders, Goods receipts, Supplier RFQs, Stock & lots (COA) · Ship: Shipments (table/board/timeline/calendar/map), Shipment record (Plan, Parties, Cargo, Booking, Containers, Documents, Customs, Tracking, Freight, Money, Realisation, Tasks, Messages, History), Documents (generated + received, review, discrepancies), Customs, Letters of credit (scrutiny, presentations, amendments, utilisation), Bank submissions, Compliance & screening, Licences, Claims · Money: Invoices, Receipts, Ageing, Realisation (shipping bill, IRM/FIRA, e-BRC), Incentives & scrips, Forwards, Margin, Costs · Reports & dashboards ("Ask in words"), Calendar · Buyer/supplier portals, share links. |
| Global | Country packs ("a country's ids, declarations, incentive schemes and dated rules"): India, EU, UAE, UK, US, Brazil, China, Japan, Kenya, Mexico… · 7 languages: English, العربية (RTL), Español, Français, Português, Deutsch, 中文 · any currency (multi-currency totals) · deadlines in the port's time zone · dark mode. |
| Integrations | Gmail, Outlook, WhatsApp Business, Tally (bridge), Excel import; QuickBooks Online and Xero marked "Coming soon". |
| Security facts (settings) | Two-step sign-in required · data never used to train models · roles and approval limits · full audit log · SSO planned · data region per workspace (India · Mumbai in the demo — `[CONFIRM]` regions offered). |
| Look | Light, calm UI: warm canvas #F4F4F1, white panels, navy ink, one action blue #1673C8, status block/warn/ok, AI gradient only on AI content; Geist / Geist Mono; dark mode. Keyboard-first (⌘K, J/K, A). |

## Positioning changes

- "AI operations platform for exporters, India first" → **"The AI back office for exporters and importers"**, global from day one.
- Hero H1 **"Trade paperwork, handled."**; sub mentions email *and WhatsApp*, every country you trade with.
- Imports are supported (FAQ said "coming next" — wrong now).
- Name **Purser** and the **desks / autonomy** model explicitly — it is the product's most distinctive idea: AI that works like a team, on rules you set, with a short list of things that are never automatic.
- **Show the real product.** Light product screenshots inside a dark browser frame on the navy page: the calm office inside the night voyage.

## Real screenshots

`scripts/product-shots.mjs` captures the running app (FRONTEND_URL, default http://localhost:3100, mock data = synthetic tenant *Meridian Exports*) at 1440×900 @2x (phones 390×844 @3x) into `public/product/<name>-<w>.{avif,webp}` (two widths each). Shots are listed in `product/*.json`; render with `<ProductShot name alt sizes />` (`components/ui/ProductShot.tsx`). Already captured: operations, operations-dark, operations-ar, shipments, shipment, approvals, inbox, purser, documents, desks, autonomy, automations, pipeline, letters-of-credit, realisation, reports, country-packs, integrations, phone-approvals, phone-operations.

## Page plan

```
FILM (copy refresh: trade, exporters + importers; shot details match the app's EXP-0418)
How it works      AI drafts. You approve.   (sticky story; window restyled to the real product's light UI)
Product tour      real screenshots, tablist, hotspots + callouts, light/dark toggle
Purser            NEW · ask about your trade; answers cite records; never sends, pays, files or deletes
AI desks          NEW · a team shaped like yours: desks, shadow mode, autonomy levels, never-automatic list
What it handles   voyage (unchanged structure; copy mentions imports)
Every desk        NEW · one record per trade for owner, sales, purchasing, operations, finance (real screens)
Global            NEW · country packs, 7 languages incl. RTL, currencies, port time zones, dark mode
Works with        updated list (Tally bridge, Excel import, QuickBooks/Xero coming soon, portals)
Security          + two-step sign-in, never trains models, roles & limits, audit
Pricing · FAQ (imports now yes; languages; countries; Purser; phone) · Final CTA
```

Navigation: Product · AI · Global · Security · Pricing · FAQ.

Art direction from L7 still holds (navy night world, big left-aligned type, no all-caps eyebrows, motion only scroll-story or user-triggered, no backdrop-filter, server components first; JS budget on `/` ≈ 5 KB headroom).
