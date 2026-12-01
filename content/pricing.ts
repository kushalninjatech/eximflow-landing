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
  lede: "Every plan includes the full approval rules, audit trail and India-region data storage.",
  toggle: { monthly: "Monthly", annual: "Annual", label: "Bill annually", saving: "2 months free [CONFIRM]", legend: "Billing" },
  recommendedLabel: "Recommended",
  tiers: [
    {
      id: "starter",
      name: "Starter",
      tagline: "For exporters shipping a few containers a month.",
      monthly: "[PRICE]",
      annual: "[PRICE]",
      priceNote: { monthly: "/mo", annual: "/mo billed annually" },
      highlights: ["Email inbox reading and drafts", "Core export document checks", "Cut-off clocks and milestones"],
      cta: cta.demo,
    },
    {
      id: "growth",
      name: "Growth",
      tagline: "For teams running steady volume across many buyers.",
      monthly: "[PRICE]",
      annual: "[PRICE]",
      priceNote: { monthly: "/mo", annual: "/mo billed annually" },
      recommended: true,
      highlights: ["Email and WhatsApp Business", "Two-way Tally sync", "Live vessel tracking with ETA alerts"],
      cta: cta.demo,
    },
    {
      id: "fleet",
      name: "Fleet",
      tagline: "For groups with several entities, ports and teams.",
      monthly: "Custom",
      annual: "Custom",
      priceNote: { monthly: "volume pricing", annual: "volume pricing" },
      highlights: ["Multiple companies and GSTINs", "Custom rule packs", "Named success manager and SLA"],
      cta: { label: "Talk to us", href: "/contact?intent=demo" },
    },
  ] satisfies Tier[],
  tableCaption: "Compare plans",
  highlightsLabel: "Highlights",
  featureLabel: "Plan includes",
  rows: [
    { label: "Active shipments", values: { starter: "Up to 15", growth: "Up to 60", fleet: "Unlimited" } },
    { label: "Users", values: { starter: "3", growth: "10", fleet: "Unlimited" } },
    { label: "Channels", values: { starter: "Email", growth: "Email, WhatsApp Business", fleet: "All channels, shared inboxes" } },
    { label: "Tally sync", values: { starter: false, growth: "Two-way", fleet: "Two-way, multi-company" } },
    { label: "Rule packs", values: { starter: "Core export", growth: "Core, LC, DG", fleet: "All, plus custom" } },
    { label: "Tracking", values: { starter: "Milestones", growth: "Live vessel, ETA alerts", fleet: "Live, plus API" } },
    { label: "Support", values: { starter: "Email", growth: "Priority, WhatsApp", fleet: "Named manager, SLA" } },
  ] satisfies PricingRow[],
  included: "Included",
  notIncluded: "Not included",
  footnote: "Prices exclude GST. Plan limits are indicative until launch pricing is confirmed [CONFIRM].",
  pageMeta: {
    title: "Pricing",
    description:
      "EximFlow plans for exporters: Starter, Growth and Fleet. Priced by active shipments, with approval rules, audit trail and India-region storage on every plan.",
  },
} as const;
