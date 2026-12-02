import { cta } from "./site";

export type TierId = "starter" | "growth" | "fleet";

export type Tier = {
  id: TierId;
  name: string;
  tagline: string;
  /** Shown when the toggle is on monthly billing. */
  monthly: string;
  /** Shown when the toggle is on annual billing. */
  annual: string;
  priceNote: { monthly: string; annual: string };
  recommended?: boolean;
  highlights: string[];
  cta: { label: string; href: string };
};

export type PricingRow = { label: string; values: Record<TierId, string | boolean> };

export const pricing = {
  kicker: "Pricing",
  sheetLabel: "EximFlow rate sheet",
  sheetMeta: "Plans by active shipments",
  title: "Priced by shipments, not seats you never use.",
  lede: "Every plan includes the same autonomy rules, audit log, two-step sign-in and country packs for the places you trade with.",
  toggle: { monthly: "Monthly", annual: "Annual", label: "Bill annually", saving: "2 months free [CONFIRM]", legend: "Billing" },
  recommendedLabel: "Recommended",
  tiers: [
    {
      id: "starter",
      name: "Starter",
      tagline: "For traders shipping a few containers a month.",
      monthly: "[PRICE]",
      annual: "[PRICE]",
      priceNote: { monthly: "/mo", annual: "/mo billed annually" },
      highlights: ["Email inbox reading and drafts", "Core export document checks", "Cut-off clocks and milestones"],
      cta: cta.primary,
    },
    {
      id: "growth",
      name: "Growth",
      tagline: "For teams running steady volume across many buyers.",
      monthly: "[PRICE]",
      annual: "[PRICE]",
      priceNote: { monthly: "/mo", annual: "/mo billed annually" },
      recommended: true,
      highlights: ["Email and WhatsApp Business", "Tally bridge", "Tracking with ETA alerts"],
      cta: cta.primary,
    },
    {
      id: "fleet",
      name: "Fleet",
      tagline: "For groups with several entities, ports and teams.",
      monthly: "Custom",
      annual: "Custom",
      priceNote: { monthly: "volume pricing", annual: "volume pricing" },
      highlights: ["Multiple companies and tax ids", "Custom rule packs", "Named success manager and SLA"],
      cta: cta.primary,
    },
  ] satisfies Tier[],
  tableCaption: "Compare plans",
  highlightsLabel: "Highlights",
  featureLabel: "Plan includes",
  rows: [
    { label: "Active shipments", values: { starter: "Up to 15", growth: "Up to 60", fleet: "Unlimited" } },
    { label: "Users", values: { starter: "3", growth: "10", fleet: "Unlimited" } },
    { label: "Channels", values: { starter: "Email", growth: "Email, WhatsApp Business", fleet: "All channels, shared inboxes" } },
    { label: "Tally bridge", values: { starter: false, growth: "Invoices, receipts, credit notes", fleet: "Several Tally companies" } },
    { label: "Rule packs", values: { starter: "Core", growth: "Core, LC, DG", fleet: "All, plus custom" } },
    { label: "Tracking", values: { starter: "Milestones", growth: "Milestones, ETA alerts", fleet: "Milestones, ETA alerts" } },
    { label: "Support", values: { starter: "Email", growth: "Priority, WhatsApp", fleet: "Named manager, SLA" } },
  ] satisfies PricingRow[],
  included: "Included",
  notIncluded: "Not included",
  footnote: "Prices exclude taxes. Plan limits are indicative until launch pricing is confirmed [CONFIRM].",
  pageMeta: {
    title: "Pricing",
    description:
      "EximFlow plans for exporters and importers: Starter, Growth and Fleet. Priced by active shipments, with autonomy rules, audit log and two-step sign-in on every plan.",
  },
} as const;
