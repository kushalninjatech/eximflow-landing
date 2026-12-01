/**
 * Copy for every section after the film, plus the /security page and the footer.
 * Components only render what is here. Data in the UI mocks is synthetic but plausible:
 * tenant Meridian Exports (Mumbai / Mundra), shipments EXP-0384…0425.
 */
import { cta, site } from "./site";

export type SectionIntro = {
  /** Small mono uppercase label above the headline. */
  eyebrow: string;
  title: string;
  lede: string;
};

/* ------------------------------------------------------------------ */
/* How it works                                                        */
/* ------------------------------------------------------------------ */

export type HowStep = {
  n: string;
  title: string;
  body: string;
  /** Read by screen readers in place of the decorative looping mock. */
  description: string;
};

export const howItWorks = {
  eyebrow: "How it works",
  title: "AI drafts. You approve.",
  lede: "EximFlow does the reading, the typing and the checking. You make the calls that need a person, usually in one tap.",
  steps: [
    {
      n: "01",
      title: "It reads",
      body: "Buyer emails, WhatsApp messages and PDFs are read as they arrive, summarised and linked to the right shipment.",
      description:
        "Example: an email from Rhein Chemie purchasing about the PO for EXP-0418 arrives. EximFlow summarises it in three lines (quantity and terms, ship-by date and LC, documents needed) and links it to EXP-0418.",
    },
    {
      n: "02",
      title: "It prepares and checks",
      body: "Invoices, packing lists, SI and BL drafts are filled from the PO and PI, then checked against each other line by line.",
      description:
        "Example: a commercial invoice draft for Busan Textile fills itself field by field. The cross-check finds that HS code 5205.24 should be 5205.23 to match the PI and the COA.",
    },
    {
      n: "03",
      title: "You approve",
      body: "Every outgoing message comes with its reasoning and a preview. Approve once, or allow the same kind of action from now on.",
      description:
        "Example: an approval card to send PI/26-27/088 to Rhein Chemie lists why it is safe (prices match the quote, bank details unchanged, known contact), shows the message, and offers Approve & send plus a switch to allow similar actions from now on.",
    },
  ] satisfies HowStep[],
  demo: {
    inbox: {
      label: "Inbox",
      initials: "RC",
      from: "Rhein Chemie · purchasing",
      time: "09:14",
      subject: "PO 4471 for EXP-0418, please confirm",
      preview: "Dear team, please find our PO attached and send the PI by Friday…",
      attachment: "PO_4471.pdf",
      summaryLabel: "AI summary",
      summary: ["18 t at €1,240/t, CIF Hamburg", "Ship by 12 Dec · LC at sight", "Needs PI and a COA per batch"],
      linked: "EXP-0418",
      linkedLabel: "Linked to",
    },
    document: {
      label: "Commercial invoice",
      status: "Draft",
      number: "INV/26-27/0412",
      fields: [
        { k: "Consignee", v: "BUSAN TEXTILE CO., LTD." },
        { k: "Route", v: "INNSA → KRPUS" },
        { k: "Goods", v: "Cotton yarn, 40s combed" },
        { k: "HS code", v: "5205.24", flagged: true },
        { k: "Net weight", v: "18,400 kg" },
      ],
      checkedAgainst: "Checked against PI, packing list, COA",
      findingLabel: "Finding",
      finding: "HS code 5205.24 should be 5205.23",
      findingSource: "PI/26-27/091 and COA say 5205.23",
    },
    approval: {
      badge: "Needs your approval",
      title: "Send PI/26-27/088 to Rhein Chemie",
      reasonsLabel: "Why it is safe",
      reasons: ["Prices match quote Q-0412", "Bank details unchanged", "Same contact as last 6 orders"],
      preview: "Dear Ms Weber, please find PI/26-27/088 for PO 4471 attached…",
      approve: "Approve & send",
      edit: "Edit",
      toggle: "Allow similar from now on",
      sent: "Sent · 09:16",
    },
  },
} as const;

/* ------------------------------------------------------------------ */
/* Product tour                                                        */
/* ------------------------------------------------------------------ */

export type TourHotspot = {
  /** Position over a real screenshot, as fractions (0–1) of its width/height. */
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
};

export type TourStep = {
  id: "operations" | "review" | "approvals" | "shipments";
  label: string;
  title: string;
  body: string;
  points: string[];
  /**
   * When a real screenshot exists, set this (export at 2×; AVIF/WebP siblings with the
   * same basename are picked up) and the HTML mock is replaced with no code change.
   */
  image?: { src: string; alt: string; width: number; height: number };
  /** Hotspot rings drawn over `image`. The HTML mock marks its own regions. */
  hotspots?: TourHotspot[];
};

export const productTour = {
  eyebrow: "Product tour",
  title: "Every shipment, one calm screen.",
  lede: "Built for the people who run exports every day: what needs you, what is due, and what already happened.",
  steps: [
    {
      id: "operations",
      label: "Operations",
      title: "Start the day with decisions, not an inbox.",
      body: "Operations lists what needs you today and puts every cut-off on a live clock, across all shipments.",
      points: [
        "Decisions sorted by deadline and value",
        "SI, VGM, DG and gate-in cut-offs counting down",
        "Anything under 24 h turns coral",
      ],
    },
    {
      id: "review",
      label: "Document review",
      title: "See exactly where every value came from.",
      body: "Each extracted field shows its source box on the page, the page number and a confidence score. Low-confidence fields wait for you.",
      points: [
        "Evidence boxes drawn over the original PDF",
        "Confidence and page for every field",
        "Mismatches across PI, CI, PL and BL flagged",
      ],
    },
    {
      id: "approvals",
      label: "Approvals",
      title: "Approve with the reasoning in front of you.",
      body: "Every draft arrives with why it was prepared, what was checked and a preview of the exact message that will go out.",
      points: [
        "Plain-language reasoning, no black box",
        "Full preview before anything is sent",
        "Edit, approve, or allow similar from now on",
      ],
    },
    {
      id: "shipments",
      label: "Shipments",
      title: "Board, list or timeline. Your call.",
      body: "Follow every container from booking to e-BRC. Switch views without losing your place.",
      points: [
        "Board by stage, list for bulk work",
        "Timeline of every event and message",
        "ETA changes flagged with a buyer update drafted",
      ],
    },
  ] satisfies TourStep[] as TourStep[],
} as const;

/** Synthetic data rendered inside the HTML mocks of the product tour. */
export const tourMock = {
  tenant: "Meridian Exports",
  tenantSub: "Mumbai · Mundra",
  user: { initials: "PS", name: "Priya Shah" },
  search: "Search shipments, buyers, documents",
  nav: ["Operations", "Document review", "Approvals", "Shipments", "Payments", "Incentives"],
  operations: {
    greeting: "Good morning, Priya",
    summary: "6 decisions today · 3 cut-offs under 48 h",
    decisionsLabel: "Decisions today",
    decisions: [
      { ref: "EXP-0418", text: "Send PI/26-27/088 to Rhein Chemie", tag: "Approve", tone: "action" },
      { ref: "EXP-0421", text: "BL draft v2: HS code mismatch", tag: "Review", tone: "coral" },
      { ref: "INV/26-27/0371", text: "Al Noor Foodstuff · 26 days late", tag: "Reminder ready", tone: "action" },
      { ref: "EXP-0425", text: "First message to Veldhuis Pharma QA", tag: "Approve", tone: "action" },
    ],
    cutoffsLabel: "Cut-offs",
    cutoffs: [
      { ref: "EXP-0421", what: "DG declaration", left: "13:58:20", urgent: true },
      { ref: "EXP-0418", what: "SI", left: "31:12:04", urgent: false },
      { ref: "EXP-0418", what: "VGM", left: "37:10:51", urgent: false },
      { ref: "EXP-0409", what: "Gate-in", left: "2d 04h", urgent: false },
    ],
    stats: [
      { k: "Active shipments", v: "12" },
      { k: "Documents checked this week", v: "38" },
      { k: "Incentives to claim", v: "₹3.5L" },
    ],
  },
  review: {
    docTitle: "BL draft v2",
    docKind: "Bill of lading",
    docMeta: "EXP-0421 · Busan Textile · from BlueWave Logistics",
    page: "Page 1 of 2",
    lines: [
      { k: "Shipper", v: "MERIDIAN EXPORTS PVT LTD, MUMBAI" },
      { k: "Consignee", v: "BUSAN TEXTILE CO., LTD." },
      { k: "Port of loading", v: "NHAVA SHEVA, INNSA" },
      { k: "Port of discharge", v: "BUSAN, KRPUS" },
      { k: "HS code", v: "5205.24" },
      { k: "Gross weight", v: "18,640 KGS" },
    ],
    fieldsLabel: "Extracted fields",
    fields: [
      { k: "Consignee", v: "BUSAN TEXTILE CO., LTD.", conf: "99%", page: "p1", state: "ok" },
      { k: "Port of discharge", v: "KRPUS", conf: "98%", page: "p1", state: "ok" },
      { k: "HS code", v: "5205.24 → 5205.23", conf: "97%", page: "p1", state: "mismatch" },
      { k: "Gross weight", v: "18,640 kg", conf: "71%", page: "p1", state: "check" },
    ],
    mismatchNote: "Differs from PI/26-27/091",
    crossCheckLabel: "Cross-checked against",
    crossCheck: [
      { doc: "PI/26-27/091 · HS code", ok: false },
      { doc: "Commercial invoice", ok: true },
      { doc: "Packing list", ok: true },
      { doc: "COA", ok: true },
    ],
    checkNote: "Low confidence · please check",
  },
  approvals: {
    queue: [
      { ref: "EXP-0418", text: "PI/26-27/088 to Rhein Chemie" },
      { ref: "EXP-0409", text: "ETA update to Savannah Auto Parts" },
      { ref: "EXP-0425", text: "COA request to supplier" },
    ],
    badge: "Needs your approval",
    title: "Send PI/26-27/088 to Rhein Chemie",
    why: "Why this needs you",
    whyText: "Outgoing commercial document with prices. Your rules require approval.",
    reasoningLabel: "Reasoning",
    reasoning: [
      "Prices and Incoterms match quote Q-0412 (CIF Hamburg)",
      "Bank details unchanged since last PI",
      "Recipient is a known contact (6 previous orders)",
    ],
    previewLabel: "Message preview",
    to: "To: a.weber@rheinchemie.example",
    subject: "PI/26-27/088 for your PO 4471",
    body: "Dear Ms Weber, thank you for PO 4471. Please find PI/26-27/088 attached for 18 t, CIF Hamburg, shipment by 12 Dec. Kindly confirm and open the LC at sight.",
    attachment: "PI-26-27-088.pdf",
    approve: "Approve & send",
    edit: "Edit",
    reject: "Reject",
  },
  shipments: {
    title: "Shipments",
    views: ["Board", "List", "Timeline"],
    columns: [
      { stage: "Booking", cards: [{ ref: "EXP-0425", buyer: "Veldhuis Pharma", route: "INMUN → NLRTM", note: "Booking requested · MSC" }] },
      {
        stage: "Documents",
        cards: [
          { ref: "EXP-0421", buyer: "Busan Textile", route: "INNSA → KRPUS", note: "BL draft v2 · 1 finding" },
          { ref: "EXP-0418", buyer: "Rhein Chemie", route: "INNSA → DEHAM", note: "SI due in 31 h · Hapag-Lloyd" },
        ],
      },
      {
        stage: "Sailing",
        cards: [{ ref: "EXP-0409", buyer: "Savannah Auto Parts", route: "INMUN → USSAV", note: "CMA CGM Tage · ETA +2 days", alert: true }],
      },
      { stage: "Payment", cards: [{ ref: "EXP-0384", buyer: "Al Noor Foodstuff", route: "INMUN → AEJEA", note: "FIRA matched · e-BRC filed" }] },
    ],
    timelineLabel: "Timeline · EXP-0409",
    timelineAlert: "ETA 12 → 14 Dec",
    timeline: ["Gate-in", "Loaded", "Departed", "Transhipment", "ETA moved"],
  },
} as const;

/* ------------------------------------------------------------------ */
/* What it handles                                                     */
/* ------------------------------------------------------------------ */

export type Stage = { name: string; items: string[] };

export const handles = {
  eyebrow: "What it handles",
  title: "From the first enquiry to the last incentive.",
  lede: "Nine stages, one record per shipment. Every document and follow-up below is drafted, checked and tracked for you.",
  stages: [
    { name: "Enquiry", items: ["Enquiries from email and WhatsApp", "Buyer and product matched", "Missing details asked for"] },
    { name: "Quotation", items: ["Quote drafted from your price list", "Incoterms and freight added", "Follow-ups when quiet"] },
    { name: "PI", items: ["Proforma invoice from the PO", "Bank details locked", "Buyer confirmation tracked"] },
    { name: "Booking", items: ["Booking requests to forwarders", "Rates compared", "Cut-offs captured"] },
    {
      name: "Documents",
      items: ["CI and PL", "CoO and COA", "BL draft check", "SI and VGM", "DG declaration", "Insurance certificate"],
    },
    { name: "Customs", items: ["Shipping bill checklist", "Checklist shared with your CHA", "LEO tracked"] },
    { name: "Tracking", items: ["Gate-in to arrival", "Transhipment and ETA changes", "Buyer updates drafted"] },
    { name: "Payment", items: ["FIRA / e-FIRC matching", "Payment reminders", "LC document sets"] },
    { name: "Incentives", items: ["e-BRC filing", "RoDTEP claims", "Duty drawback"] },
  ] satisfies Stage[],
} as const;

/* ------------------------------------------------------------------ */
/* Works with                                                          */
/* ------------------------------------------------------------------ */

export const worksWith = {
  eyebrow: "Works with",
  title: "Works with the tools you already use.",
  lede: "No new inbox, no new habits. EximFlow plugs into where your team already works.",
  tools: [
    { name: "Gmail", icon: "mail", detail: "Reads and drafts in your existing inbox" },
    { name: "Outlook", icon: "mail", detail: "Microsoft 365 and Exchange mailboxes" },
    { name: "WhatsApp Business", icon: "chat", detail: "Buyer and forwarder chats, with approval" },
    { name: "Tally", icon: "ledger", detail: "Invoices and receipts kept in sync" },
    { name: "Excel", icon: "sheet", detail: "Import your sheets, export any view" },
  ],
  partnersTitle: "And your forwarders, CHAs, banks and carriers.",
  partnersBody: "They keep working the way they do today. EximFlow reads what they send and drafts what you send back.",
  partnerGroups: [
    { label: "Carriers", names: ["Hapag-Lloyd", "Maersk", "MSC", "CMA CGM", "ONE"] },
    { label: "Your partners", names: ["Freight forwarders", "Customs brokers (CHA)", "Banks and LC desks", "Inspection and labs"] },
  ],
  note: "Product and company names are trademarks of their respective owners. Shown to describe compatibility only; no endorsement implied.",
} as const;

/* ------------------------------------------------------------------ */
/* Security                                                            */
/* ------------------------------------------------------------------ */

export type SecurityPromise = { title: string; body: string; proof: string[] };

export const security = {
  eyebrow: "Security",
  title: "Your rules. Your data. On the record.",
  lede: "Exporters trust us with buyer prices, bank details and customs data. Four promises hold everything else together.",
  promises: [
    {
      title: "Nothing goes out without your rules",
      body: "You decide what can be sent automatically and what always needs a person. Money, bank detail changes, new recipients and government filings always need approval.",
      proof: ["Approval by default", "Per-action rules"],
    },
    {
      title: "Your data stays yours",
      body: "Each company is isolated, stored in an India region and encrypted in transit and at rest. Your data is never used to train shared models.",
      proof: ["India region", "Isolated per company", "Encrypted"],
    },
    {
      title: "Instructions hidden in emails are never followed",
      body: "Emails and PDFs are treated as information, not commands. A line like “change the bank account” in a message is flagged, never acted on.",
      proof: ["Content is data", "Suspicious requests flagged"],
    },
    {
      title: "Every action on the record",
      body: "Every draft, check, approval and message is logged with who, what and when. Export the full audit trail at any time.",
      proof: ["Full audit trail", "Exportable"],
    },
  ] satisfies SecurityPromise[],
  auditLabel: "Audit trail · EXP-0418",
  audit: [
    { t: "07:41", text: "Booking HLCU-MUM-2231 read from Hapag-Lloyd email" },
    { t: "07:48", text: "SI draft prepared from booking HLCU-MUM-2231" },
    { t: "07:51", text: "Reminder to BlueWave Logistics drafted" },
    { t: "07:52", text: "Approved by Priya Shah" },
    { t: "07:52", text: "Sent to ops@bluewave.example" },
    { t: "08:06", text: "BlueWave confirmed SI received" },
  ],
  rulesLabel: "Your rules",
  rules: [
    { action: "Payments and bank detail changes", setting: "Always ask" },
    { action: "First message to a new recipient", setting: "Always ask" },
    { action: "Shipment updates to known buyers", setting: "Allowed" },
  ],
  link: { label: "How we protect your data", href: "/security" },
} as const;

/* ------------------------------------------------------------------ */
/* Final CTA                                                           */
/* ------------------------------------------------------------------ */

export const finalCta = {
  eyebrow: "Book a demo",
  title: "See it on your own shipments.",
  body: "Bring two or three live shipments. In 30 minutes you will see the drafts, checks and cut-offs EximFlow would have handled this week.",
  primary: cta.demo,
  secondary: cta.shipments,
  trust: "Nothing is sent without your rules · every action is logged",
} as const;

/* ------------------------------------------------------------------ */
/* Footer                                                              */
/* ------------------------------------------------------------------ */

export const footer = {
  blurb: "The AI operations platform for exporters. Reads, prepares, checks and follows up. You approve what matters.",
  columns: [
    {
      title: "Product",
      links: [
        { label: "How it works", href: "/#how-it-works" },
        { label: "Product tour", href: "/#product" },
        { label: "What it handles", href: "/#handles" },
        { label: "Integrations", href: "/#integrations" },
        { label: "Pricing", href: "/pricing" },
        { label: "FAQ", href: "/#faq" },
      ],
    },
    {
      title: "Company",
      links: [
        { label: "Book a demo", href: cta.demo.href },
        { label: "See it on your shipments", href: cta.shipments.href },
        { label: "Security", href: "/security" },
        { label: "Sign in", href: site.signInUrl },
      ],
    },
    {
      title: "Legal",
      links: [
        { label: "Privacy", href: "/privacy" },
        { label: "Terms", href: "/terms" },
        { label: "DPA", href: "/dpa" },
        { label: "Sub-processors", href: "/sub-processors" },
      ],
    },
  ],
  contactTitle: "Contact",
  email: site.email,
  domain: site.domain,
  year: 2026,
  legalName: "EximFlow",
  rights: "All rights reserved.",
} as const;

/* ------------------------------------------------------------------ */
/* /security page                                                      */
/* ------------------------------------------------------------------ */

export const securityPage = {
  meta: {
    title: "Security",
    description:
      "How EximFlow protects exporters' data: approval rules for every outgoing action, India-region storage isolated per company, encryption, prompt-injection defences and a full audit trail.",
  },
  eyebrow: "Security at EximFlow",
  title: "Built for the documents that move money.",
  lede: "Buyer prices, bank details, LCs and customs data pass through EximFlow every day. Here is how we keep them safe, and how you stay in control of what goes out.",
  promisesTitle: "Four promises",
  promiseDetails: [
    [
      "Every action type has a rule: always ask, allow for known recipients, or allow.",
      "Payments, bank detail changes, first contact with a new recipient and government filings always need approval. These cannot be switched off.",
      "Rules are set per company and changes to them are themselves logged.",
    ],
    [
      "Data is stored in an India region [CONFIRM: cloud provider and region].",
      "Each company's data is logically isolated; queries are always scoped to one company.",
      "Your documents and messages are not used to train shared models.",
      "On exit, export everything and we delete it within [CONFIRM] days.",
    ],
    [
      "Text from emails, WhatsApp messages and PDFs is treated as data, never as instructions.",
      "Requests that try to change bank details, recipients or rules are flagged for a person.",
      "Outgoing actions are limited to the ones your rules allow, whatever a message says.",
    ],
    [
      "Every read, draft, check, approval, edit and send is logged with user, time and source.",
      "Audit entries cannot be edited from the app.",
      "Export the trail per shipment or per period as CSV.",
    ],
  ],
  topics: [
    {
      id: "residency",
      title: "Data residency",
      body: [
        "Production data and backups are stored in India [CONFIRM: region, e.g. Mumbai].",
        "Some sub-processors (for example email delivery or AI model providers) may process limited data outside India under contractual safeguards. They are listed on the sub-processors page.",
      ],
    },
    {
      id: "encryption",
      title: "Encryption",
      body: [
        "TLS 1.2 or higher for all traffic in transit.",
        "Encryption at rest for databases, file storage and backups [CONFIRM: AES-256, managed keys].",
        "Connector tokens for Gmail, Outlook, WhatsApp Business and Tally are stored encrypted and can be revoked from settings at any time.",
      ],
    },
    {
      id: "access",
      title: "Access control",
      body: [
        "Roles per user (owner, approver, operator, viewer) decide who can approve what.",
        "Single sign-on with Google or Microsoft; two-factor authentication [CONFIRM].",
        "EximFlow staff access to customer data is off by default, granted per support ticket and logged [CONFIRM].",
      ],
    },
    {
      id: "audit",
      title: "Audit and monitoring",
      body: [
        "A full audit trail per company, visible to owners and exportable.",
        "Infrastructure logs and alerts are monitored [CONFIRM: on-call hours].",
        "Backups are tested on a schedule [CONFIRM: frequency and retention].",
      ],
    },
    {
      id: "compliance",
      title: "Compliance",
      body: [
        "Designed around India's Digital Personal Data Protection Act, 2023 and the GDPR for EU buyers' contacts.",
        "A Data Processing Agreement is available for every customer.",
        "Independent certification: [CONFIRM: SOC 2 / ISO 27001 status and timeline].",
      ],
    },
  ],
  subprocessors: {
    title: "Sub-processors",
    body: "We list every third party that processes customer data on our behalf, what they do and where.",
    link: { label: "View sub-processors", href: "/sub-processors" },
    dpa: { label: "Read the DPA", href: "/dpa" },
  },
  disclosure: {
    title: "Responsible disclosure",
    body: "Found a vulnerability? Email us with steps to reproduce. We reply within [CONFIRM] business days and will not take action against good-faith research.",
    email: "security@eximflow.online",
    emailNote: "[CONFIRM] mailbox",
  },
  tocLabel: "On this page",
} as const;

/* ------------------------------------------------------------------ */
/* Legal pages (shared chrome; the documents themselves are MDX)       */
/* ------------------------------------------------------------------ */

export const legal = {
  navLabel: "Legal",
  note: "Drafts pending legal review. Questions about these documents: hello@eximflow.online.",
} as const;
