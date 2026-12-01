/**
 * Copy for "How it works" and the product tour. (Other sections: journey.ts, integrations.ts,
 * security.ts, pricing.ts, faq.ts, closing.ts.) Components only render what is here. Data in the UI mocks is synthetic but plausible:
 * tenant Meridian Exports (Mumbai / Mundra), shipments EXP-0384…0425.
 */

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
  /** Read by screen readers in place of the decorative app window. */
  description: string;
};

export const howItWorks = {
  title: "AI drafts. You approve.",
  lede: "EximFlow does the reading, the typing and the checking. You make the calls that need a person.",
  steps: [
    {
      n: "1",
      title: "It reads",
      body: "Buyer emails, WhatsApp messages and PDFs are read as they arrive, summarised in a few lines and filed to the right shipment.",
      description:
        "Example: an email from Rhein Chemie purchasing with PO 4471 arrives. EximFlow summarises it (18 t at €1,240 per tonne, CIF Hamburg; ship by 12 Dec with an LC at sight; PI and a COA for each batch needed) and files it to shipment EXP-0418.",
    },
    {
      n: "2",
      title: "It prepares and checks",
      body: "Invoices, packing lists, SI and BL drafts are filled from the PO and PI, then checked against each other line by line.",
      description:
        "Example: the commercial invoice for Busan Textile fills itself field by field. The cross-check against the PI, packing list and COA finds that HS code 5205.24 should be 5205.23.",
    },
    {
      n: "3",
      title: "You approve",
      body: "Every outgoing message comes with its reasoning and a preview. Approve once, or allow the same kind of action from now on.",
      description:
        "Example: an approval to send PI/26-27/088 to Rhein Chemie lists why it is safe (prices match quote Q-0412, the total of €22,320 matches PO 4471, bank details unchanged, same contact as the last 6 orders), shows the message, and offers Approve & send plus a switch to allow similar messages from now on. Once approved it is sent at 09:16.",
    },
  ] satisfies HowStep[],
  /** Synthetic data inside the app window. */
  window: {
    titles: ["Inbox", "Commercial invoice", "Approvals"],
    inbox: {
      list: [
        { from: "Rhein Chemie", subject: "PO 4471 for EXP-0418", time: "09:14" },
        { from: "BlueWave Logistics", subject: "Booking HLCU-MUM-2231 confirmed", time: "08:52" },
        { from: "Busan Textile", subject: "Re: COA for lot 7", time: "08:30" },
        { from: "Al Noor Foodstuff", subject: "Payment advice INV/26-27/0371", time: "Yesterday" },
        { from: "Veldhuis Pharma", subject: "QA documents for EXP-0425", time: "Yesterday" },
        { from: "Shree Ganesh CHA", subject: "Checklist for SB 4410782", time: "Mon" },
      ],
      initials: "RC",
      from: "Rhein Chemie · purchasing",
      address: "a.weber@rheinchemie.example",
      time: "09:14",
      subject: "PO 4471 for EXP-0418, please confirm",
      body: [
        "Dear Priya,",
        "Please find our PO 4471 attached for 18 t, CIF Hamburg. We need the PI by Friday so we can open the LC.",
        "Kindly send a COA with every batch. Shipment latest 12 December.",
      ],
      attachment: "PO_4471.pdf",
      attachmentMeta: "2 pages",
      summaryLabel: "Read and summarised",
      facts: [
        { k: "Order", v: "18 t at €1,240/t, CIF Hamburg" },
        { k: "Ship by", v: "12 Dec · LC at sight" },
        { k: "Needs", v: "PI, and a COA for each batch" },
      ],
      linkedLabel: "Filed to",
      linked: "EXP-0418",
      linkedMeta: "Rhein Chemie · INNSA → DEHAM",
    },
    document: {
      kind: "Commercial invoice",
      number: "INV/26-27/0412",
      date: "28 Nov 2026",
      status: "Draft",
      filledFrom: "Filled from PI/26-27/091 and the packing list",
      fields: [
        { k: "Exporter", v: "Meridian Exports Pvt Ltd, Mumbai" },
        { k: "Consignee", v: "Busan Textile Co., Ltd." },
        { k: "Port of loading", v: "Nhava Sheva", code: "INNSA" },
        { k: "Port of discharge", v: "Busan", code: "KRPUS" },
        { k: "Goods", v: "Cotton yarn, 40s combed" },
        { k: "HS code", v: "", code: "5205.24", flagged: true },
        { k: "Net weight", v: "", code: "18,400 kg" },
        { k: "Invoice value", v: "", code: "US$ 61,820.00" },
      ],
      checkedLabel: "Checked against",
      checked: ["PI/26-27/091", "Packing list", "COA"],
      findingLabel: "Finding",
      finding: "HS code 5205.24 should be 5205.23",
      findingSource: "PI/26-27/091 and the COA both say 5205.23.",
      findingAction: "Fix in draft",
    },
    approval: {
      badge: "Needs your approval",
      ref: "EXP-0418",
      title: "Send PI/26-27/088 to Rhein Chemie",
      reasonsLabel: "Why it is safe",
      reasons: [
        "Prices match quote Q-0412",
        "Total €22,320 matches PO 4471",
        "Bank details unchanged",
        "Same contact as last 6 orders",
      ],
      previewLabel: "Message",
      to: "a.weber@rheinchemie.example",
      subject: "PI/26-27/088 for your PO 4471",
      preview:
        "Dear Ms Weber, thank you for PO 4471. Please find PI/26-27/088 attached for 18 t, CIF Hamburg, shipment by 12 Dec.",
      signoff: "Regards, Priya Shah, Meridian Exports",
      attachment: "PI-26-27-088.pdf",
      toggle: "Allow similar from now on",
      toggleNote: "PIs to Rhein Chemie that match an approved quote",
      approve: "Approve & send",
      edit: "Edit",
      sent: "Sent · 09:16",
      logged: "Approved by Priya Shah, logged to",
      loggedRef: "EXP-0418",
      loggedAt: "09:16:04",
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

export type TourCallout = { title: string; body: string };

export type TourStep = {
  id: "operations" | "review" | "approvals" | "shipments";
  label: string;
  title: string;
  body: string;
  /** Numbered notes under the window; number n matches hotspot ring n. */
  callouts: TourCallout[];
  /**
   * When a real screenshot exists, set this (export at 2×; AVIF/WebP siblings with the
   * same basename are picked up) and the HTML mock is replaced with no code change.
   */
  image?: { src: string; alt: string; width: number; height: number };
  /** Hotspot rings drawn over `image`, in callout order. The HTML mock marks its own regions. */
  hotspots?: TourHotspot[];
};

export const productTour = {
  title: "Every shipment, one calm screen.",
  lede: "What needs you, what is due, and what already happened, for every shipment you run.",
  tabsLabel: "Parts of the app",
  steps: [
    {
      id: "operations",
      label: "Operations",
      title: "Start the day with decisions, not an inbox.",
      body: "Operations lists what needs you today and puts every cut-off on a live clock, across all shipments.",
      callouts: [
        { title: "Decisions, in order", body: "What needs you today, sorted by deadline and value. Each one opens with the draft ready." },
        { title: "Cut-offs on a live clock", body: "SI, VGM, DG and gate-in for every shipment, counting down to the minute." },
        { title: "Under 24 hours turns coral", body: "The DG declaration for EXP-0421 is due in 13 hours, so it sits at the top." },
      ],
    },
    {
      id: "review",
      label: "Document review",
      title: "See exactly where every value came from.",
      body: "Each extracted field shows its source box on the page, the page number and a confidence score.",
      callouts: [
        { title: "Evidence on the page", body: "Every value is boxed on the original BL, so you can see where it came from." },
        { title: "Confidence for every field", body: "Page and confidence beside each value. Anything uncertain waits for you." },
        { title: "Mismatches across documents", body: "PI, CI, PL and BL are compared line by line. Here the HS code differs from the PI." },
      ],
    },
    {
      id: "approvals",
      label: "Approvals",
      title: "Approve with the reasoning in front of you.",
      body: "Every draft arrives with why it was prepared, what was checked and the exact message that will go out.",
      callouts: [
        { title: "Reasoning in plain language", body: "Why the draft exists and what was checked, before you decide." },
        { title: "The exact message", body: "Recipient, subject, body and attachment, exactly as they will be sent." },
        { title: "One tap, or a rule", body: "Approve, edit or reject. Or allow the same kind of message from now on." },
      ],
    },
    {
      id: "shipments",
      label: "Shipments",
      title: "Board, list or timeline. Your call.",
      body: "Follow every container from booking to e-BRC, and see delays before your buyer does.",
      callouts: [
        { title: "Board, list or timeline", body: "Switch views without losing your place." },
        { title: "Delays come to the top", body: "The ETA for EXP-0409 moved two days, so its card turns coral." },
        { title: "Buyer update drafted", body: "Every event lands on the timeline, and the update to Savannah Auto Parts is ready to approve." },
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
    cutoffsNote: "Live",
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
    actions: ["Ask BlueWave to correct", "Mark as checked"],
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
    toggle: "Allow similar from now on",
    queueLabel: "Waiting for you",
    historyLabel: "History",
    history: [
      { t: "09:14", text: "PO 4471 from Rhein Chemie read and filed to EXP-0418" },
      { t: "09:15", text: "PI/26-27/088 drafted from PO 4471 and quote Q-0412" },
      { t: "09:15", text: "3 checks passed, waiting for your approval" },
    ],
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
    timelineDates: ["18 Nov", "20 Nov", "21 Nov", "29 Nov", "Today"],
    draft: "Update to Savannah Auto Parts drafted",
    draftAction: "Review",
  },
} as const;

/* ------------------------------------------------------------------ */
/* What it handles                                                     */
/* ------------------------------------------------------------------ */
