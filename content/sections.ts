/**
 * Copy for "How it works" and the product tour. (Other sections: integrations.ts,
 * security.ts, pricing.ts, faq.ts, closing.ts.) Components only render what is here.
 *
 * Everything inside the app windows is the web app's own wording and its demo data (synthetic
 * tenant Meridian Exports: owner Asha Mehta, operations Priya Nair). Source of truth:
 * eximflow-frontend `messages/en/*.json`, `lib/api/inbox/seed.ts`, `lib/api/approvals/mock/fixtures.ts`.
 * The tour shows real screenshots (product/shots.json + product/shots-tour.json).
 */

export type SectionIntro = {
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

type Tone = "block" | "warn";

export type InboxThread = {
  channel: "email" | "whatsapp";
  from: string;
  time: string;
  subject?: string;
  preview: string;
  unread?: boolean;
  active?: boolean;
  /** Messages in the thread, when more than one. */
  count?: number;
  /** Right-to-left preview (Arabic). */
  rtl?: boolean;
  /** Linked record chip, or the "Needs linking" tag. */
  link?: string;
  needsLinking?: boolean;
};

export type CheckFinding = {
  title: string;
  tone: Tone;
  /** Two sources compared, as the app shows them. */
  compare: { source: string; value: string; page: string }[];
  fix?: string;
};

export const howItWorks = {
  title: "AI drafts. You approve.",
  lede: "EximFlow does the reading, the typing and the checking. You make the calls that need a person.",
  steps: [
    {
      n: "1",
      title: "It reads",
      body: "Email and WhatsApp, in any language, read as they arrive and filed to the right order or shipment.",
      description:
        "Example, with sample data: the inbox holds WhatsApp messages in Vietnamese, Arabic and English next to an email from Rhein Chemie with purchase order 4500-2231. The AI reads it as a purchase order, 96% confident: PO number 4500-2231, 160 drums, CIF Hamburg, ship by 20 Jan. It links the email to sales order SO-26-0231 and suggests confirming the order and issuing a proforma.",
    },
    {
      n: "2",
      title: "It prepares and checks",
      body: "Invoices, packing lists and BL drafts, filled from the order and checked field by field against the LC and each other.",
      description:
        "Example, with sample data: the forwarder's draft bill of lading for EXP-0418 is checked. Two fields block it: the consignee reads Al-Noor Trading where letter of credit LC-26-0012 says Al Noor Foodstuff Trading LLC, and the gross weight reads 18,040 kg where the packing list says 18,400 kg. A warning notes that the LC number is missing from the description of goods.",
    },
    {
      n: "3",
      title: "You approve",
      body: "Nothing leaves until you say so. Each draft comes with its reason, its evidence and the exact message. Approve on the web or from your phone.",
      description:
        "Example, with sample data: waiting for you, suggested by AI from the Documentation desk, 94% confident: request BL corrections for EXP-0418 from BlueWave Logistics. It shows what started it, why it is here, what happens if you approve, the email draft and the evidence (draft BL page 1, LC-26-0012 field 59). Approve & send, and you can undo for 30 seconds. The same card is on the phone, with swipe to approve.",
    },
  ] satisfies HowStep[],
  /** The app window, in the web app's own words and demo data. */
  window: {
    titles: ["Inbox", "Bill of lading (draft)", "Waiting for you"],
    sampleData: "Sample data",
    inbox: {
      title: "Inbox",
      channels: ["All", "Email", "WhatsApp"],
      needsLinking: "Needs linking",
      threads: [
        {
          channel: "whatsapp",
          from: "+254733555202",
          time: "50 min ago",
          preview: "Hello, do you export turmeric fingers to Mombasa? Need 10 MT.",
          unread: true,
          needsLinking: true,
        },
        {
          channel: "whatsapp",
          from: "+84905550188",
          time: "1 hr ago",
          preview: "Chào chị Asha, em gửi bản nháp C/O cho lô EXP-0415. Chị kiểm tra giúp em trước 3 giờ chiều nhé.",
          link: "EXP-0415",
        },
        {
          channel: "whatsapp",
          from: "+971501234567",
          time: "3 hr ago",
          preview: "شكراً بريا. الدفعة المتبقية ستحوّل يوم الخميس إن شاء الله.",
          unread: true,
          count: 2,
          rtl: true,
          link: "EXP-0402",
        },
        {
          channel: "email",
          from: "j.becker@rheinchemie.example",
          time: "3 hr ago",
          subject: "PO 4500-2231 · ethyl acetate, 160 drums, CIF Hamburg",
          preview: "Dear Asha, please find attached our purchase order 4500-2231 for 160 drums of ethyl acetate (UN1173), CIF Hamburg.",
          unread: true,
          active: true,
        },
        {
          channel: "email",
          from: "h.tanaka@osakafinefoods.example",
          time: "7 hr ago",
          subject: "Fennel seed: moisture spec and packing for Osaka",
          preview: "お世話になっております。フェンネルシードの水分規格と、25kg紙袋での梱包が可能かご教示ください。",
          link: "SO-26-0250",
        },
      ] satisfies InboxThread[],
      subject: "PO 4500-2231 · ethyl acetate, 160 drums, CIF Hamburg",
      channel: "Email",
      address: "j.becker@rheinchemie.example",
      linkedRef: "SO-26-0231",
      draftWithAi: "Draft with AI",
      reply: "Reply",
      card: {
        intent: "Purchase order",
        confidence: "96% confident",
        summary: "New PO for 160 drums of ethyl acetate, CIF Hamburg, ship by 20 Jan.",
        factsLabel: "What it says",
        facts: [
          { k: "PO number", v: "4500-2231" },
          { k: "Quantity", v: "160 drums" },
          { k: "Incoterm", v: "CIF Hamburg" },
          { k: "Ship by", v: "20 Jan" },
        ],
        linkedLabel: "Linked records",
        linked: "Linked to SO-26-0231 by AI",
        stepsLabel: "Suggested next steps",
        steps: ["Confirm the order", "Issue proforma", "Check the PO against the quotation"],
      },
      message: {
        from: "Jonas Becker",
        body: "Dear Asha, please find attached our purchase order 4500-2231 for 160 drums of ethyl acetate (UN1173), CIF Hamburg. Shipment latest 20 January.",
      },
    },
    document: {
      title: "Bill of lading (draft)",
      ref: "EXP-0418",
      issuer: "BlueWave Logistics",
      status: "In review",
      meta: "Received · Issued by BlueWave Logistics",
      sendBack: "Send back",
      approve: "Approve",
      pages: "2 pages",
      page: {
        title: "Bill of lading (draft)",
        issuer: "BlueWave Logistics",
        fields: [
          { k: "Shipper", v: "Meridian Exports Private Limited" },
          { k: "Consignee", v: "Al-Noor Trading", tone: "block" },
          { k: "Notify party", v: "Al Noor Foodstuff Trading LLC, Dubai" },
          { k: "Port of loading", v: "Nhava Sheva, India" },
          { k: "Description of goods", v: "Cumin seed, 736 bags of 25 kg", tone: "warn" },
          { k: "Gross weight", v: "18,040 KGS", tone: "block" },
          { k: "Number of packages", v: "736 bags" },
          { k: "Freight", v: "Prepaid" },
        ] as { k: string; v: string; tone?: Tone }[],
      },
      tabs: [
        { label: "Fields", count: "8" },
        { label: "Check", count: "3" },
        { label: "Versions", count: "1" },
      ],
      toneLabel: { block: "Blocking", warn: "Warning" },
      findingMeta: "BL draft · now",
      findings: [
        {
          title: "Consignee as the LC requires",
          tone: "block",
          compare: [
            { source: "Letter of credit", value: "Al Noor Foodstuff Trading LLC", page: "p. 2" },
            { source: "BL draft", value: "Al-Noor Trading", page: "p. 1" },
          ],
          fix: "Suggested fix: Change it to “Al Noor Foodstuff Trading LLC”.",
        },
        {
          title: "Gross weight as on the packing list",
          tone: "block",
          compare: [
            { source: "Packing list", value: "18,400.000 kg", page: "p. 1" },
            { source: "BL draft", value: "18,040 kg", page: "p. 1" },
          ],
        },
        {
          title: "LC number in the description of goods",
          tone: "warn",
          compare: [],
        },
      ] satisfies CheckFinding[],
      actions: ["Accept", "Dismiss", "Request correction"],
    },
    approval: {
      suggestedBy: "Suggested by AI · Documentation desk",
      level: "Always ask",
      confidence: "94% confident",
      title: "Request BL corrections for EXP-0418 from BlueWave Logistics",
      to: "To",
      party: "BlueWave Logistics",
      contact: "· Ravi Menon · Email",
      ref: "EXP-0418",
      due: "4 h 59 min",
      sections: [
        { k: "What started it", v: "Draft BL received from BlueWave Logistics" },
        {
          k: "Why it's here",
          strong: "You asked to approve these yourself.",
          v: "Three fields on the draft BL differ from the LC and the packing list; the bank will refuse the documents if the consignee name differs.",
        },
        { k: "If you approve", v: "Emails the correction request to Ravi Menon at BlueWave Logistics." },
      ] as { k: string; v: string; strong?: string }[],
      draftLabel: "Email draft",
      subject: "EXP-0418 · draft BL corrections before release",
      body: [
        "Hi Ravi,",
        "Please correct the draft BL for EXP-0418 before release:",
        "1. Consignee: Al Noor Foodstuff Trading LLC (not “Al-Noor Trading”), as in LC-26-0012.",
        "2. Gross weight: 18,400.000 kg (packing list), not 18,040.",
        "3. Add the LC number in the description of goods.",
        "Thanks,\nPriya",
      ],
      evidenceLabel: "Evidence",
      evidence: [
        { source: "Draft BL, page 1", quote: "Consignee: Al-Noor Trading", page: "p. 1" },
        { source: "LC-26-0012, field 59", page: "p. 2" },
      ] as { source: string; quote?: string; page: string }[],
      allowSimilar: "Allow similar to run on its own",
      allowSimilarHint: "Next time, messages like this to BlueWave Logistics go out without asking.",
      approve: "Approve & send",
      edit: "Edit",
      skip: "Skip",
      reject: "Reject",
      undoHint: "You can undo for 30 seconds after approving.",
      approved: "Approved",
      approvedBy: "Asha Mehta · 14:32",
      sending: "Sending in 0:29",
      undo: "Undo",
      sent: "Sent for you",
    },
    phone: {
      shot: "phone-approvals",
      alt: "",
      caption: "Swipe to approve",
    },
  },
} as const;

/* ------------------------------------------------------------------ */
/* Product tour                                                        */
/* ------------------------------------------------------------------ */

/** A hotspot ring over a screenshot, as fractions (0–1) of its width and height. Measured on the 2880×1800 captures. */
export type TourHotspot = { x: number; y: number; w: number; h: number };

export type TourCallout = { title: string; body: string };

export type TourStep = {
  id: "operations" | "shipments" | "approvals" | "inbox" | "documents";
  label: string;
  /** One plain line under the window. */
  description: string;
  /** Screenshot names (product/*.json); `dark` has the same layout as `light`. */
  shot: { light: string; dark: string; alt: string };
  /** Numbered notes under the window; note n matches ring n. */
  callouts: [TourCallout, TourCallout, TourCallout];
  hotspots: [TourHotspot, TourHotspot, TourHotspot];
};

export const productTour = {
  title: "The real app, screen by screen.",
  lede: "These are screens from EximFlow with a sample company's data: what needs you, what is due and what already happened, for every trade you run.",
  tabsLabel: "Screens in the app",
  sampleData: "Sample data",
  theme: { label: "Screenshot theme", light: "Light", dark: "Dark" },
  steps: [
    {
      id: "operations",
      label: "Operations",
      description: "Your day on one screen: what was done overnight, what needs you, and the next cut-off.",
      shot: {
        light: "operations",
        dark: "operations-dark",
        alt: "The Operations home in EximFlow: a banner saying 46 tasks were done overnight and 5 decisions need you, the next hard cut-off counting down for EXP-0418, documents ready to ship at 91%, receivables in USD, EUR and AED, and shipments at risk.",
      },
      callouts: [
        { title: "Done overnight", body: "What was finished while the office was closed, and the decisions left for you." },
        { title: "Next hard cut-off", body: "A live countdown to the next cut-off across every shipment, with the date in the port's time." },
        { title: "Money in motion", body: "Receivables in each currency you invoice in, with overdue invoices and the reminders already drafted." },
      ],
      hotspots: [
        { x: 0.604, y: 0.1496, w: 0.374, h: 0.0672 },
        { x: 0.19, y: 0.2296, w: 0.259, h: 0.3128 },
        { x: 0.7175, y: 0.2296, w: 0.2595, h: 0.3128 },
      ],
    },
    {
      id: "shipments",
      label: "Shipments",
      description: "One record per trade, from booking to the money coming in.",
      shot: {
        light: "shipment",
        dark: "shipment-dark",
        alt: "The shipment record for EXP-0418, Rhein Chemie, INNSA to DEHAM on the Northern Lark: progress for operations, documents, money and regulatory steps, tabs from Plan to History, the route, cut-offs in the port's time and required documents at 12 of 12.",
      },
      callouts: [
        { title: "Four kinds of progress", body: "Operations, documents, money and regulatory steps, each moving on its own bar." },
        { title: "Everything in one record", body: "Parties, cargo, booking, containers, documents, customs, tracking, freight, money and history." },
        { title: "Cut-offs in the port's time", body: "SI, documents, VGM, DG and gate-in, in the time zone of the port they belong to." },
      ],
      hotspots: [
        { x: 0.178, y: 0.1712, w: 0.805, h: 0.0784 },
        { x: 0.18, y: 0.3408, w: 0.795, h: 0.0448 },
        { x: 0.183, y: 0.6336, w: 0.325, h: 0.3568 },
      ],
    },
    {
      id: "approvals",
      label: "Waiting for you",
      description: "Everything AI prepared that needs a person, grouped by desk, with the reason and the evidence.",
      shot: {
        light: "approvals",
        dark: "approvals-dark",
        alt: "Waiting for you in EximFlow: 18 items grouped by desk. The open one, suggested by AI from the Documentation desk at 94% confidence, asks to request BL corrections for EXP-0418 from BlueWave Logistics, with the reason, the email draft, evidence with page numbers and an Approve & send button.",
      },
      callouts: [
        { title: "Why it's here", body: "What started it, why it needs you and what happens if you approve, in plain words." },
        { title: "Evidence with page numbers", body: "Each claim points to its source, down to the page of the draft BL and the field of the LC." },
        { title: "Approve, edit or reject", body: "Or let similar ones run on their own next time. You can undo for 30 seconds after approving." },
      ],
      hotspots: [
        { x: 0.451, y: 0.24, w: 0.533, h: 0.16 },
        { x: 0.451, y: 0.72, w: 0.533, h: 0.1216 },
        { x: 0.451, y: 0.8576, w: 0.533, h: 0.1312 },
      ],
    },
    {
      id: "inbox",
      label: "Inbox",
      description: "Email and WhatsApp in one list, in any language, each message read and filed to its record.",
      shot: {
        light: "inbox",
        dark: "inbox-dark",
        alt: "The EximFlow inbox: email and WhatsApp threads in English, Vietnamese and Arabic. An email from Rhein Chemie is open, read by AI as a purchase order at 96% confidence: PO 4500-2231, 160 drums, CIF Hamburg, ship by 20 Jan, linked to SO-26-0231, with suggested next steps.",
      },
      callouts: [
        { title: "Every channel, every language", body: "WhatsApp in Vietnamese and Arabic next to email in English, each filed to its shipment." },
        { title: "What it says", body: "PO number, quantity, Incoterm and ship-by date, each underlined back to the words it came from." },
        { title: "Linked, with next steps", body: "Matched to SO-26-0231 by the PO number, with the next steps suggested: confirm the order, issue a proforma." },
      ],
      hotspots: [
        { x: 0.177, y: 0.5936, w: 0.27, h: 0.2192 },
        { x: 0.467, y: 0.3616, w: 0.294, h: 0.144 },
        { x: 0.467, y: 0.516, w: 0.294, h: 0.1656 },
      ],
    },
    {
      id: "documents",
      label: "Documents",
      description: "Documents you generate and documents you receive, in one register, checked before anything leaves.",
      shot: {
        light: "documents",
        dark: "documents-dark",
        alt: "The EximFlow documents register: 48 documents, 11 to review and 2 blocked by the check. Bookings, air waybills, invoices, packing lists and a second BL draft, each with its shipment, party, source and status, one commercial invoice marked Discrepancy.",
      },
      callouts: [
        { title: "What needs you", body: "How many documents wait for review and how many the check has blocked, before you open a file." },
        { title: "Every version kept", body: "The carrier's second BL draft is current. Older versions are one switch away." },
        { title: "Discrepancies stand out", body: "A document that fails the check is marked, so it is fixed before it reaches the bank or the buyer." },
      ],
      hotspots: [
        { x: 0.18, y: 0.1152, w: 0.162, h: 0.0336 },
        { x: 0.19, y: 0.6064, w: 0.206, h: 0.0416 },
        { x: 0.7505, y: 0.8528, w: 0.08, h: 0.04 },
      ],
    },
  ] satisfies TourStep[] as TourStep[],
} as const;
