import { site } from "./site";

export type FaqItem = { q: string; a: string };

export const faq = {
  eyebrow: "FAQ",
  title: "Straight answers.",
  lede: "What exporters ask us most. Anything else, write to us.",
  contactLabel: "Still have a question?",
  email: site.email,
  items: [
    {
      q: "Does it send emails on its own?",
      a: "Not unless you allow it. By default every outgoing message waits for your approval. You can allow one exact kind of action for one type of recipient, for example shipment updates to known buyers. Payments, bank detail changes, first contact with a new recipient and government filings always need a person, whatever your rules say.",
    },
    {
      q: "Does it work with Tally and Excel?",
      a: "Yes. Invoices and receipts sync both ways with Tally, so your accounts team keeps working where it does today. Existing Excel trackers can be imported on day one, and any view in EximFlow can be exported back to Excel.",
    },
    {
      q: "What about WhatsApp?",
      a: "EximFlow connects to WhatsApp Business. Messages from buyers, forwarders and CHAs are read and linked to the right shipment, and replies are drafted for your approval, just like email.",
    },
    {
      q: "How accurate is it, and what happens when it's unsure?",
      a: "Every extracted field carries a confidence score and the page it came from. Fields below the threshold are flagged for review with the source highlighted on the original document, and nothing built on them goes out until a person checks them. Documents are also cross-checked against each other, so a wrong HS code or weight is caught before the BL is final.",
    },
    {
      q: "Where is my data stored?",
      a: "In an India region, isolated per company and encrypted in transit and at rest. Your data is never used to train shared models, and every action on it is in your audit trail. Details are on our security page.",
    },
    {
      q: "How long does setup take?",
      a: "Typically [CONFIRM] days. Connect your inbox and WhatsApp Business, link Tally, import open shipments from Excel, and set your approval rules. We do the setup with you on a call.",
    },
    {
      q: "Do we need to change how we work with our CHA and forwarder?",
      a: "No. They keep sending emails, WhatsApp messages and PDFs as they do today. EximFlow reads what arrives, checks it against your documents and drafts your replies.",
    },
    {
      q: "Do you handle imports?",
      a: "Imports are coming next. EximFlow is built for exports first; if you also import, tell us on the demo and we will add you to the early list.",
    },
  ] satisfies FaqItem[],
} as const;
