/** "Works with": the tools EximFlow works inside. Names only; no third-party logos are reproduced. */

export type Tool = { name: string; line: string };

export const integrations = {
  kicker: "Works with",
  title: "Works inside the tools you already use.",
  lede: "No new inbox, no new habits. EximFlow reads and writes where your team already works.",
  tools: [
    { name: "Gmail", line: "Reads buyer and forwarder mail as it arrives and drafts replies in the same thread." },
    { name: "Outlook", line: "The same for Microsoft 365 and Exchange mailboxes." },
    { name: "WhatsApp Business", line: "Chats with buyers, forwarders and CHAs linked to the right shipment, replies drafted for approval." },
    { name: "Tally", line: "Invoices and receipts sync both ways, so accounts keeps working where it does today." },
    { name: "Excel", line: "Import your trackers on day one. Export any view back when you need it." },
  ] satisfies Tool[],
  partnersTitle: "And with your forwarders, CHAs, banks and carriers.",
  partnersBody: "They keep working the way they do today. EximFlow reads what they send and drafts what you send back.",
  carriersLabel: "Booking confirmations and tracking from",
  carriers: ["Hapag-Lloyd", "Maersk", "MSC", "CMA CGM", "ONE"],
  note: "Product and company names are trademarks of their respective owners. Shown to describe compatibility only; no endorsement implied.",
} as const;
