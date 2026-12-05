/** The final call to action over the arrival shot, and the footer. */
import { company } from "./legal";
import { cta, site } from "./site";

export const finalCta = {
  title: "Bring us your messiest shipment.",
  body: "Apply for early access. If it is a fit, you run your own shipments through EximFlow before launch, with the team building it beside you.",
  primary: cta.primary,
  secondary: { label: "Email us", href: `mailto:${site.email}` },
  trust: "Nothing leaves without your approval. Every action is logged.",
  image: {
    desktop: "/posters/06-arrival-desktop-static",
    phone: "/posters/06-arrival-phone-static",
  },
} as const;

export const footer = {
  blurb: "The AI back office for exporters and importers. Reads, prepares, checks and follows up, in every country you trade with. You approve what matters.",
  columns: [
    {
      title: "Product",
      links: [
        { label: "How it works", href: "/#how-it-works" },
        { label: "Product tour", href: "/#product" },
        { label: "Purser and AI desks", href: "/#ai" },
        { label: "Every team", href: "/#platform" },
        { label: "Global", href: "/#global" },
        { label: "Integrations", href: "/#integrations" },
        { label: "FAQ", href: "/#faq" },
      ],
    },
    {
      title: "Company",
      links: [
        { label: cta.primary.label, href: cta.primary.href },
        { label: "Contact", href: `mailto:${site.email}` },
        { label: "Security", href: "/security" },
        ...(site.showSignIn ? [{ label: "Sign in", href: site.signInUrl }] : []),
      ],
    },
    {
      title: "Legal",
      links: [
        { label: "Privacy", href: "/privacy" },
        { label: "Terms", href: "/terms" },
        { label: "DPA", href: "/dpa" },
        { label: "Sub-processors", href: "/sub-processors" },
        { label: "Legal centre", href: "/legal" },
      ],
    },
  ],
  contactTitle: "Contact",
  email: site.email,
  domain: site.domain,
  domainHref: site.url,
  year: 2026,
  /** The business behind the brand, shown on every page (Meta and payment-provider verification look for it). */
  legalName: company.legalName,
  productOf: `${site.name} is a product of ${company.legalName}.`,
  rights: "All rights reserved.",
} as const;

