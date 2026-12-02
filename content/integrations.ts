/**
 * "Works with": the tools EximFlow works inside, as listed on the web app's Integrations page.
 * Names only; no third-party logos are reproduced.
 */

export type Tool = { name: string; line: string };

export const integrations = {
  kicker: "Works with",
  title: "Works inside the tools you already use.",
  lede: "No new inbox, no new habits. AI only works with what you connect, and nothing is sent without someone approving it.",
  toolsLabel: "Connected today",
  tools: [
    { name: "Gmail", line: "Each person connects their own mailbox; replies are drafted in the same thread." },
    { name: "Outlook", line: "The same for Microsoft 365 and Outlook mailboxes." },
    { name: "WhatsApp Business", line: "Messages to your business number, filed against the right trade. Personal chats stay private." },
    { name: "Tally", line: "Invoices, credit notes and receipts post through a small bridge, once a record is final." },
    { name: "Excel", line: "Bring in parties, products and open trades, confirming each row. Every list exports back." },
  ] satisfies Tool[],
  soon: { label: "Coming soon", names: "QuickBooks Online and Xero", line: "post invoices and payments." },
  outside:
    "For people outside your company: partner portals for buyers, suppliers, forwarders and customs brokers, and read-only share links. Booking confirmations and bills of lading are read from any carrier, including Hapag-Lloyd, Maersk, MSC, CMA CGM and ONE.",
  note: "Product and company names are trademarks of their respective owners. Shown to describe compatibility only; no endorsement implied.",
} as const;
