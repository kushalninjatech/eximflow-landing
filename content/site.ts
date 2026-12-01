export const site = {
  name: "EximFlow",
  url: "https://eximflow.online",
  domain: "eximflow.online",
  tagline: "Export paperwork, handled.",
  description:
    "EximFlow reads your email and documents, prepares and checks every export paper, tracks your containers and follows up on payments. You approve what matters.",
  email: "hello@eximflow.online",
  signInUrl: "https://app.eximflow.online",
} as const;

/** Primary CTA destinations. `intent` is stored with the lead so sales knows which button was used. */
export const cta = {
  demo: { label: "Book a demo", href: "/contact?intent=demo" },
  shipments: { label: "See it on your shipments", href: "/contact?intent=shipments" },
} as const;

export type CtaIntent = "demo" | "shipments";

export const nav = [
  { label: "How it works", href: "/#how-it-works" },
  { label: "Product", href: "/#product" },
  { label: "Security", href: "/security" },
  { label: "Pricing", href: "/pricing" },
  { label: "FAQ", href: "/#faq" },
] as const;
