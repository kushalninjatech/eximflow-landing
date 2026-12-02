import { site } from "./site";

export type FaqItem = { q: string; a: string };

export const faq = {
  kicker: "FAQ",
  title: "Straight answers.",
  lede: "What exporters and importers ask us most. Anything else, write to us.",
  contactLabel: "Still have a question?",
  email: site.email,
  items: [
    {
      q: "Who is it for? Is it only for India?",
      a: "Exporters, importers and merchant traders in any country, from a handful of people to a couple of hundred. Owners, sales, purchasing, operations and finance work in it together. India is one of thirteen country packs, alongside the EU, the UAE, the UK, the US, Brazil, Kenya and others, and countries without a pack of their own use the global one.",
    },
    {
      q: "Does it send emails on its own?",
      a: "Only what you allow. By default everything it drafts waits for approval. For each kind of action and recipient you choose Always ask, Ask if unsure, or Act, then tell me, which runs with a short undo window and tells you after. Moving money, changing bank details, filing with a government system, accepting an LC amendment, changing what was agreed with the buyer, deleting data and the first message to a new recipient are never automatic, whatever the settings.",
    },
    {
      q: "Will it replace people on my team?",
      a: "No. Desks are work areas your team supervises: they read what arrives, draft the next step and chase what is late, and people decide what leaves the company. It takes the chasing off their plate, so they can spend their time on buyers, suppliers and the exceptions that need judgement.",
    },
    {
      q: "Do you handle imports?",
      a: "Yes. Imports run in the same place as exports: IMP- shipments next to your EXP- ones, with supplier purchase orders, documents, booking, tracking and the import declaration your country pack defines, such as a bill of entry. Merchant traders run both side by side.",
    },
    {
      q: "Which countries and languages does it support?",
      a: "Country packs hold a country's ids, declarations, incentive schemes and dated rules. Packs today: India, the European Union, the United Arab Emirates, the United Kingdom, the United States, Brazil, China, Japan, Kenya, Mexico, South Africa, Türkiye and Vietnam; other countries use the global pack. The app is in English, Arabic (right to left), Spanish, French, Portuguese, German and Chinese, and every amount stays in its own currency.",
    },
    {
      q: "Which accounting systems does it work with?",
      a: "Tally today: invoices, credit notes and receipts post through a small bridge on the computer that runs Tally, and nothing posts until a record is final. QuickBooks Online and Xero are coming soon. You can also bring parties, products and open trades in from Excel, and export any list back.",
    },
    {
      q: "Where is my data stored?",
      a: "Each workspace's data is kept in one data region [CONFIRM: regions offered], isolated per company and encrypted in transit and at rest. It is never used to train AI models, and every action on it is in your audit log. Details are on our security page.",
    },
    {
      q: "What does early access involve?",
      a: "Design partners use EximFlow on their own shipments before launch, with our team beside them. We set it up with you: your mailboxes and WhatsApp Business, the Tally bridge, open trades from Excel and your autonomy levels. Terms of early access [CONFIRM].",
    },
  ] satisfies FaqItem[],
} as const;
