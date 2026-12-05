export const site = {
  name: "EximFlow",
  url: "https://eximflow.online",
  domain: "eximflow.online",
  tagline: "Stop chasing documents, cut-offs and payments.",
  description:
    "The AI back office for exporters and importers. Reads email and WhatsApp, checks every trade document, watches cut-offs and chases payments. You approve.",
  email: "hello@eximflow.online",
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
