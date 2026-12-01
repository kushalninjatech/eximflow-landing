/**
 * "What it handles": the nine stages of one export, followed through a single shipment (EXP-0418,
 * Meridian Exports → Rhein Chemie, Nhava Sheva → Hamburg). The record lines are synthetic examples,
 * consistent with the data used in How it works and the product tour.
 */

/** One paper tag on a stop. `code` is a real export abbreviation and is set in mono. */
export type JourneyTag = { code?: string; label?: string };

export type JourneyStop = {
  name: string;
  /** One plain sentence: what EximFlow does at this stage. */
  line: string;
  tags: JourneyTag[];
  /** What this stage looks like on the record of EXP-0418. */
  record: string;
};

export const journey = {
  kicker: "What it handles",
  title: "From first enquiry to the last incentive.",
  lede: "Nine stages, one record per shipment. Follow EXP-0418 from Rhein Chemie's first email to the incentives claimed on it.",
  recordRef: "EXP-0418",
  recordRoute: "Rhein Chemie · INNSA → DEHAM",
  /** Read by screen readers before the list. */
  listLabel: "The nine stages of an export",
  stops: [
    {
      name: "Enquiry",
      line: "Enquiries from email and WhatsApp are read, matched to the buyer and product, and missing details are asked for.",
      tags: [{ label: "Email" }, { label: "WhatsApp" }, { label: "Buyer match" }],
      record: "PO 4471 · 18 t · CIF Hamburg",
    },
    {
      name: "Quotation",
      line: "Quotes are drafted from your price list with Incoterms and freight added, then followed up when the buyer goes quiet.",
      tags: [{ label: "Price list" }, { code: "CIF" }, { code: "FOB" }, { label: "Follow-ups" }],
      record: "Q-0412 · €1,240/t",
    },
    {
      name: "PI",
      line: "The proforma invoice is prepared from the PO, with your bank details locked and the buyer's confirmation tracked.",
      tags: [{ code: "PI" }, { code: "PO", label: "match" }, { label: "Bank details locked" }],
      record: "PI/26-27/088 · approved 09:16",
    },
    {
      name: "Booking",
      line: "Booking requests go to your forwarders, rates are compared and every cut-off is captured the moment it arrives.",
      tags: [{ label: "Booking request" }, { label: "Rates" }, { label: "Cut-offs" }],
      record: "HLCU-MUM-2231 · Hapag-Lloyd",
    },
    {
      name: "Documents",
      line: "Every export document is filled from the PO and PI, then checked against the others line by line.",
      tags: [
        { code: "CI" },
        { code: "PL" },
        { code: "CoO" },
        { code: "COA" },
        { code: "BL", label: "draft" },
        { code: "SI" },
        { code: "VGM" },
        { code: "DG", label: "declaration" },
        { label: "Insurance" },
      ],
      record: "SI cut-off 31:12:04",
    },
    {
      name: "Customs",
      line: "The shipping bill checklist is prepared and shared with your CHA, and LEO is tracked until it is granted.",
      tags: [{ label: "Shipping bill" }, { code: "CHA", label: "checklist" }, { code: "LEO" }],
      record: "LEO granted · 10 Dec",
    },
    {
      name: "Tracking",
      line: "Containers are followed from gate-in to arrival. ETA changes and transhipments come with a buyer update drafted.",
      tags: [{ label: "Gate-in" }, { code: "ETA" }, { label: "Transhipment" }, { label: "Buyer updates" }],
      record: "INNSA → DEHAM · ETA 3 Jan",
    },
    {
      name: "Payment",
      line: "Remittances are matched to invoices, reminders are drafted when payment is late, and LC document sets are prepared.",
      tags: [{ code: "FIRA" }, { code: "e-FIRC" }, { code: "LC", label: "documents" }, { label: "Reminders" }],
      record: "€22,320 · FIRA matched",
    },
    {
      name: "Incentives",
      line: "e-BRC is filed against the realised payment, and RoDTEP and duty drawback claims are prepared for every shipment.",
      tags: [{ code: "e-BRC" }, { code: "RoDTEP" }, { label: "Drawback" }],
      record: "e-BRC filed · RoDTEP claimed",
    },
  ] satisfies JourneyStop[],
} as const;
