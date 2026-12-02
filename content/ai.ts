/**
 * Purser (#ai) and desks (#desks) on the home page.
 * Wording follows the web app's own copy (eximflow-frontend messages/en/purser.json and ai.json). The three
 * conversations are the app's real answers to those questions on the demo workspace's synthetic data
 * (Meridian Exports); EximFlow is pre-launch, so figures only appear inside a rendition marked as sample data.
 */

/** Quiet note shown next to every product screenshot or rendition. */
export const sampleNote = "Sample data";

/** A cited record inside an answer: shipment and invoice refs are set in mono. */
export type CiteKind = "ship" | "doc" | "inv" | "party";
/** One piece of an answer line: plain text or a cited record. */
export type AnswerPart = { text: string } | { cite: string; kind: CiteKind };

export type Thread = {
  question: string;
  checked: string;
  /** Paragraphs and bullet lists, in order. */
  blocks: ({ p: AnswerPart[] } | { ul: AnswerPart[][] })[];
  /** A draft waiting in Approvals, shown under the answer and in the rail. */
  draft?: { label: string; kind: string; status: string; title: string; action: string };
  sources: { label: string; kind: CiteKind; items: string[] }[];
};

const c = (cite: string, kind: CiteKind): AnswerPart => ({ cite, kind });
const t = (text: string): AnswerPart => ({ text });

export const purser = {
  kicker: "Purser",
  title: "Ask about your trade.",
  lede: "On a ship, the purser kept the papers and the money in order. Ours answers questions about your shipments, orders, documents and money in plain words, and every answer cites a record.",
  /** Read by screen readers before the rendition. */
  figureLabel: "Purser in the EximFlow web app, answering the question chosen above",
  askLabel: "Try asking",
  threads: [
    {
      question: "Which shipments could miss a cut-off this week?",
      checked: "Checked 3 sources",
      blocks: [
        { p: [t("Two shipments could miss their vessel:")] },
        {
          ul: [
            [
              c("EXP-0421", "ship"),
              t(": SI cut-off in 20 h, and the phytosanitary certificate isn't in yet ("),
              c("Phytosanitary certificate · EXP-0421", "doc"),
              t(")."),
            ],
            [c("EXP-0418", "ship"), t(": documents cut-off in 46 h; "), c("BL draft v3 · EXP-0418", "doc"), t(" is waiting for your check.")],
          ],
        },
        { p: [t("Everything else sailing this week is on track.")] },
      ],
      sources: [
        { label: "Shipments", kind: "ship", items: ["EXP-0421", "EXP-0418"] },
        { label: "Documents", kind: "doc", items: ["Phytosanitary certificate · EXP-0421", "BL draft v3 · EXP-0418"] },
      ],
    },
    {
      question: "Which invoices are overdue?",
      checked: "Checked 1 source",
      blocks: [
        { p: [t("Three invoices are overdue:")] },
        {
          ul: [
            [c("INV-0037", "inv"), t(" · "), c("Savannah Fresh Ltd", "party"), t(" · USD 9,620.50 · 31 days")],
            [c("INV-0041", "inv"), t(" · "), c("Al Noor Trading LLC", "party"), t(" · USD 18,450.00 · 12 days")],
            [c("INV-0042", "inv"), t(" · "), c("Rheinfeld Chemie GmbH", "party"), t(" · EUR 32,800.00 · 4 days")],
          ],
        },
        { p: [t("Say “remind” and I'll draft reminders for your approval.")] },
      ],
      sources: [
        { label: "Invoices", kind: "inv", items: ["INV-0037", "INV-0041", "INV-0042"] },
        { label: "Parties", kind: "party", items: ["Savannah Fresh Ltd", "Al Noor Trading LLC", "Rheinfeld Chemie GmbH"] },
      ],
    },
    {
      question: "Draft a buyer update for EXP-0421",
      checked: "Checked 2 sources",
      blocks: [
        {
          p: [
            t("I drafted an update to "),
            c("Al Noor Trading LLC", "party"),
            t(" about "),
            c("EXP-0421", "ship"),
            t(": the SI is in, the phytosanitary certificate is expected tomorrow. It's waiting in Approvals; nothing is sent until you approve it."),
          ],
        },
      ],
      draft: {
        label: "Drafted for your approval",
        kind: "Message",
        status: "Waiting in Approvals",
        title: "Buyer update to Al Noor Trading LLC about EXP-0421",
        action: "Review in Approvals",
      },
      sources: [
        { label: "Parties", kind: "party", items: ["Al Noor Trading LLC"] },
        { label: "Shipments", kind: "ship", items: ["EXP-0421"] },
      ],
    },
  ] satisfies Thread[],
  app: {
    url: "app.eximflow.online/purser",
    crumbs: ["AI", "Purser"],
    lookup: "Type a number: EXP-0418…",
    waiting: { count: "18", label: "Waiting for you" },
    ask: "Ask Purser",
    avatar: "AM",
    newConversation: "New conversation",
    searchConversations: "Search conversations",
    today: "Today",
    now: "now",
    history: [
      { group: "Yesterday", items: [{ title: "Remind Al Noor about EXP-0421", meta: "yesterday" }] },
      {
        group: "Previous 7 days",
        items: [
          { title: "Owner brief · what's urgent", meta: "2 days ago", skill: true },
          { title: "Summarise the latest email from Al Noor", meta: "3 days ago" },
        ],
      },
      { group: "Older", items: [{ title: "Draft a quotation for Harbor Lane like their last order", meta: "9 days ago" }] },
    ],
    skillLabel: "Skill",
    archived: "Archived · 1",
    author: "Purser",
    time: "15:52",
    thinking: "Working on it…",
    sourcesTitle: "Sources",
    sourcesEmpty: "Records Purser cites appear here.",
    composer: "Ask Purser…",
    composerHint: "Enter to ask · Shift+Enter for a new line",
    rule: "Purser drafts, it never sends, pays, files or deletes. Everything it drafts waits for a person in Approvals.",
  },
  points: [
    {
      title: "Every answer cites a record",
      body: "Each shipment, document or invoice in an answer opens the record itself. A reference Purser can't verify is removed, and the answer says so.",
    },
    {
      title: "Skills for the jobs you repeat",
      body: "A skill narrows Purser to one job, like an Owner brief of what's urgent today. Each version is tested on example questions before it goes live.",
    },
  ],
  shortcut: {
    title: "Beside any record",
    keys: ["⌘", "J"],
    keysLabel: "Command J",
    body: "Open Purser from anywhere. On a shipment it starts from that shipment:",
    example: "Where is EXP-0418 now?",
  },
  promise: {
    lead: "Purser drafts.",
    rest: "It never sends, pays, files or deletes.",
    note: "Everything it drafts waits for a person in Approvals.",
  },
} as const;

/* ------------------------------------------------------------------ */
/* Desks and autonomy                                                  */
/* ------------------------------------------------------------------ */

export type Level = "always_ask" | "ask_if_unsure" | "act_then_tell";

/** One cell of the autonomy matrix, as the app shows it. */
export type Cell =
  | { level: Level; meta?: string; demoted?: boolean; suggestion?: boolean }
  | { notUsed: true }
  | { locked: true };

export const desks = {
  kicker: "Desks",
  title: "Desks that draft. People who decide.",
  lede: "Each part of the back office gets a desk: a work area that reads what arrives, drafts the next step and chases what is late. Your team supervises every desk and approves what leaves the company.",
  rosterLabel: "The four desks",
  roster: [
    { name: "Documentation desk", purpose: "Reads, checks and drafts documents; chases corrections and filings." },
    { name: "Logistics desk", purpose: "Bookings, cut-offs, forwarder follow-ups and buyer updates." },
    { name: "Collections desk", purpose: "Invoices, reminders, payment matching and realisation." },
    { name: "Sales desk", purpose: "Enquiries, missing details and quotation follow-ups." },
  ],
  modesTitle: "Start with drafts. Hand over more when you're ready.",
  modesLabel: "The three modes of a desk",
  modes: [
    { name: "Off", body: "Your team works by hand, from each record's checklist." },
    { name: "Shadow mode", body: "It drafts beside your team and sends nothing, so you can compare." },
    { name: "On", body: "It drafts and proposes within your rules, and never changes a record itself." },
  ],

  autonomy: {
    title: "Acts when it's routine. Asks when it's not.",
    body: "You set a level for each kind of action and each kind of recipient: forwarders, suppliers, customers, banks, your own team, government systems and new recipients.",
    levelsLabel: "Autonomy levels",
    levels: [
      { id: "always_ask", name: "Always ask", body: "A person approves every one." },
      { id: "ask_if_unsure", name: "Ask if unsure", body: "Runs on its own when it's confident enough; otherwise it asks." },
      { id: "act_then_tell", name: "Act, then tell me", body: "Runs on its own, with a short undo window, and tells you after." },
    ] satisfies { id: Level; name: string; body: string }[],
  },

  never: {
    title: "Never automatic",
    hint: "These always need a person, whatever anyone sets.",
    items: [
      "Move money",
      "Change bank details",
      "File with a government system",
      "Accept an LC amendment",
      "Change price, quantity or dates agreed with the buyer",
      "Delete data",
      "Remember a fact learned by AI",
      "Add a suggested document rule",
      "First message to a new recipient",
    ],
  },

  /** The Autonomy page rendition: suggested changes and the "What runs on its own" matrix (a subset). */
  matrix: {
    figureLabel: "The Autonomy page in the EximFlow web app: suggested changes and the level for each action and kind of recipient",
    url: "app.eximflow.online/ai/autonomy",
    title: "What runs on its own",
    hint: "Each cell is the level for that action and kind of recipient.",
    actionColumn: "Action",
    columns: ["Forwarders and logistics partners", "Suppliers", "Customers", "Internal", "Government systems", "New recipients"],
    notUsed: "Not used",
    locked: "Always asks",
    rows: [
      {
        action: "Send a reminder",
        cells: [
          { level: "act_then_tell", meta: "Set by Asha 12 days ago" },
          { level: "ask_if_unsure", meta: "Set by Vikram 9 days ago", suggestion: true },
          { notUsed: true },
          { level: "always_ask" },
          { locked: true },
          { locked: true },
        ],
      },
      {
        action: "Submit shipping instructions",
        cells: [
          { level: "always_ask", meta: "Lowered after a mistake", demoted: true },
          { notUsed: true },
          { notUsed: true },
          { notUsed: true },
          { locked: true },
          { locked: true },
        ],
      },
    ] satisfies { action: string; cells: Cell[] }[],
    suggestions: {
      title: "Suggested changes",
      count: "3",
      apply: "Apply",
      dismiss: "Not now",
      items: [
        {
          text: "You approved the last 23 without changes. Let it run as “Act, then tell me”?",
          path: "Follow-ups · Suppliers · Ask if unsure →",
          to: "Act, then tell me",
        },
      ],
    },
  },
} as const;

export const levelNames: Record<Level, string> = {
  always_ask: "Always ask",
  ask_if_unsure: "Ask if unsure",
  act_then_tell: "Act, then tell me",
};
