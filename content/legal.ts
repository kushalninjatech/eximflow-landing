/**
 * One source of truth for the legal centre (/legal and every policy page).
 *
 * Company facts are `[FILL: …]` placeholders until the owner supplies them; they render highlighted for
 * review (components/sections/parts/Marked.tsx) and must all be filled before the legal pages are
 * published or submitted to Google, Microsoft, Meta, DLT or payment providers.
 *
 * The brand is "EximFlow" everywhere; the company is named once per document via `company.legalName`.
 */

export const company = {
  brand: "EximFlow",
  legalName: "[FILL: company legal name] Private Limited",
  cin: "[FILL: CIN]",
  registeredAddress: "[FILL: registered office address, India]",
  /** Signs the DPA / SCCs for the company. */
  signatory: "[FILL: name and title of authorised signatory]",
  country: "India",
  /** Courts with exclusive jurisdiction (Terms) and seat of arbitration. */
  venueCity: "[FILL: city]",
  website: "https://eximflow.online",
  /** Legal, privacy and data-protection contact (all legal pages). General contact stays site.email. */
  email: "legal@eximflow.online",
  /** IT Rules 2021 / SPDI Rules / DPDP: a named Grievance Officer. */
  grievanceOfficer: { name: "[FILL: Grievance Officer name]", email: "legal@eximflow.online" },
  /** GDPR Art. 27 / UK GDPR Art. 27 representatives (named once we serve EU/UK customers). */
  euRepresentative: "[FILL: EU representative name and address]",
  ukRepresentative: "[FILL: UK representative name and address]",
} as const;

/** Dates shown on every document. */
export const legalDates = {
  effective: "[FILL: effective date]",
  updated: "[FILL: last updated]",
} as const;

/** Commitments repeated across documents — keep them identical everywhere. */
export const commitments = {
  /** Grievance Officer: acknowledge and resolve (IT Rules 2021 r.3(2), SPDI Rules, DPDP). */
  grievanceAckHours: 24,
  grievanceResolveDays: 15,
  /** Data-subject requests (DPDP Rules ≤ 90 days; GDPR one month). */
  rightsResponseDays: 30,
  /** DPA: notify customers of a personal-data breach. */
  breachNoticeHours: 48,
  /** DPA: advance notice of a new sub-processor, with a right to object. */
  subprocessorNoticeDays: 30,
  /** Terms: notice of material changes. */
  termsChangeNoticeDays: 30,
  /** Export window after a subscription ends, then deletion. */
  exportWindowDays: 30,
  deletionAfterExportDays: 30,
  /** Rolling backups are overwritten within. */
  backupRetentionDays: 35,
  /** Marketing email opt-outs honoured within (CAN-SPAM: 10 business days). */
  optOutBusinessDays: 10,
  /** Full refund of a first payment or an unintended annual renewal, if asked within (days). */
  refundWindowDays: "[FILL: refund window in days, e.g. 14]",
} as const;

/** Retention schedule (privacy policy + DPA). */
export const retention = [
  { data: "Workspace data (records, documents, messages, AI drafts)", period: "For the subscription, then 30 days to export, then deleted within 30 days", basis: "Contract" },
  { data: "Backups", period: "Overwritten within 35 days", basis: "Security and recovery" },
  { data: "Security and access logs", period: "180 days in India (CERT-In); processing logs for at least one year where the DPDP Act applies", basis: "Legal obligation" },
  { data: "Copies held by AI model providers", period: "Not used for training; zero retention where offered, otherwise deleted within 30 days", basis: "Contract with the provider" },
  { data: "Billing and tax records", period: "8 years", basis: "Tax and company law" },
  { data: "Early-access applications and enquiries", period: "24 months after our last contact, or sooner on request", basis: "Legitimate interests / consent" },
  { data: "Support conversations", period: "3 years after the conversation closes", basis: "Legitimate interests" },
] as const;

export type SubProcessor = {
  name: string;
  purpose: string;
  data: string;
  location: string;
  /** AI model providers are tagged so customers can review them separately. */
  ai?: boolean;
  /** Website / account-level only (not workspace data). */
  website?: boolean;
};

/** Sub-processors. Rows with [FILL] are confirmed before publication. */
export const subProcessors: SubProcessor[] = [
  { name: "[FILL: cloud infrastructure provider]", purpose: "Application hosting, databases, file storage and backups", data: "All workspace data", location: "The data region the customer chooses" },
  { name: "Anthropic", purpose: "Reading documents and messages, drafting replies and documents", data: "Message and document content, transiently", location: "[FILL: processing region]", ai: true },
  { name: "OpenAI", purpose: "Reading documents and messages, drafting replies and documents", data: "Message and document content, transiently", location: "[FILL: processing region]", ai: true },
  { name: "Google (Gemini API, paid tier)", purpose: "Reading documents and messages, drafting replies and documents", data: "Message and document content, transiently", location: "[FILL: processing region]", ai: true },
  { name: "Composio", purpose: "Secure connections to email and messaging accounts the customer links", data: "Connection tokens; message metadata and content in transit", location: "[FILL: region]" },
  { name: "Clerk", purpose: "Sign-in, sessions and account security", data: "Name, email, login and device information of users", location: "United States" },
  { name: "Resend", purpose: "Transactional and notification email", data: "Recipient email address, message content", location: "United States" },
  { name: "Neon", purpose: "Storage of early-access applications and enquiries", data: "Name, work email, company, country, role, message", location: "[FILL: region]", website: true },
  { name: "Vercel", purpose: "Website hosting and delivery", data: "Website request metadata", location: "Global edge network", website: true },
  { name: "Cloudflare", purpose: "Spam protection on website forms (Turnstile)", data: "IP address and browser signals", location: "Global", website: true },
  { name: "Plausible Analytics", purpose: "Cookieless website analytics", data: "Aggregated page views", location: "European Union", website: true },
];

export type LegalDoc = { title: string; href: string; summary: string; group: "Agreements" | "Privacy" | "Policies" | "Trust" };

/** The legal centre, in the order shown on /legal and in the side navigation. */
export const legalDocs: LegalDoc[] = [
  { group: "Agreements", title: "Terms of Service", href: "/terms", summary: "The agreement between your company and EximFlow." },
  { group: "Agreements", title: "Data Processing Agreement", href: "/dpa", summary: "How we process your workspace data on your behalf, with regional schedules." },
  { group: "Agreements", title: "AI Addendum", href: "/ai", summary: "How AI features work, what they can't do, and our promise never to train on your data." },
  { group: "Privacy", title: "Privacy Policy", href: "/privacy", summary: "What personal data we collect, why, and the rights you have." },
  { group: "Privacy", title: "Cookies and analytics", href: "/cookies", summary: "The cookies we use (very few) and our cookieless analytics." },
  { group: "Privacy", title: "Google and Microsoft data", href: "/api-data-use", summary: "How we use data from Gmail, Google Workspace and Microsoft 365 that you connect." },
  { group: "Privacy", title: "Delete your data", href: "/data-deletion", summary: "How to disconnect accounts and have your data deleted." },
  { group: "Privacy", title: "Privacy contacts", href: "/privacy-contacts", summary: "Grievance Officer, privacy team and regional representatives." },
  { group: "Policies", title: "Acceptable Use Policy", href: "/acceptable-use", summary: "What EximFlow may and may not be used for." },
  { group: "Policies", title: "Messaging terms", href: "/messaging-terms", summary: "Rules for WhatsApp and SMS sent through EximFlow, including consent." },
  { group: "Policies", title: "Refunds and cancellation", href: "/refund-policy", summary: "How subscriptions, renewals, cancellations and refunds work." },
  { group: "Trust", title: "Sub-processors", href: "/sub-processors", summary: "The providers that process data for us, and where." },
  { group: "Trust", title: "Security", href: "/security", summary: "How we protect your data, and how to report a vulnerability." },
  { group: "Trust", title: "Legal updates", href: "/legal/updates", summary: "Changes to these documents, with plain-English summaries." },
];

export const legalGroups = ["Agreements", "Privacy", "Policies", "Trust"] as const;

/**
 * True once every company fact and date is filled in. Until then the legal pages are `noindex` and left
 * out of the sitemap, so placeholders never reach search engines.
 */
export const legalReady = !JSON.stringify({ company, legalDates, commitments, subProcessors }).includes("[FILL");
