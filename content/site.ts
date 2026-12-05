export const site = {
  name: "EximFlow",
  url: "https://eximflow.online",
  domain: "eximflow.online",
  tagline: "Stop chasing documents, cut-offs and payments.",
  /** Home page <title>: says what the product is, so it can rank for the category, not only the brand. */
  title: "EximFlow — AI back office software for exporters and importers",
  description:
    "AI back office for exporters and importers: export documents, LC checks, shipment cut-offs and payment follow-up in one place. Reads email and WhatsApp. You approve.",
  email: "hello@eximflow.online",
  /**
   * Official profiles (LinkedIn, YouTube, Crunchbase, G2, Capterra...). Feeds Organization `sameAs`,
   * which tells search engines and AI tools these profiles are the same company. Add each URL once it exists.
   */
  sameAs: [] as readonly string[],
  signInUrl: "https://app.eximflow.online",
  /** Pre-launch: the app is not open yet, so Sign in links stay hidden. Flip to true at launch. */
  showSignIn: false as boolean,
} as const;

/**
 * Calls to action. EximFlow is pre-launch: the main action is applying to the design-partner
 * programme; the secondary action stays on the page. `intent` is stored with each application.
 */
const primary = { label: "Apply for early access", href: "/contact?intent=partner" } as const;
const secondary = { label: "See how it works", href: "/#how-it-works" } as const;

export const cta = {
  primary,
  secondary,
} as const;

export type CtaIntent = "partner" | "demo";

export const nav = [
  { label: "Product", href: "/#product" },
  { label: "AI", href: "/#ai" },
  { label: "Global", href: "/#global" },
  { label: "Security", href: "/security" },
  { label: "FAQ", href: "/#faq" },
] as const;
