/** The final call to action over the arrival shot, and the footer. */
import { cta, site } from "./site";

export const finalCta = {
  title: "See it on your own shipments.",
  body: "Bring two or three live shipments. In 30 minutes you will see the drafts, checks and cut-offs EximFlow would have handled this week.",
  primary: cta.demo,
  secondary: cta.shipments,
  trust: "Nothing is sent without your rules. Every action is logged.",
  image: {
    desktop: "/posters/06-arrival-desktop-static",
    phone: "/posters/06-arrival-phone-static",
  },
} as const;

export const footer = {
  blurb: "The AI operations platform for exporters. Reads, prepares, checks and follows up. You approve what matters.",
  columns: [
    {
      title: "Product",
      links: [
        { label: "How it works", href: "/#how-it-works" },
        { label: "Product tour", href: "/#product" },
        { label: "What it handles", href: "/#handles" },
        { label: "Integrations", href: "/#integrations" },
        { label: "Pricing", href: "/pricing" },
        { label: "FAQ", href: "/#faq" },
      ],
    },
    {
      title: "Company",
      links: [
        { label: "Book a demo", href: cta.demo.href },
        { label: "See it on your shipments", href: cta.shipments.href },
        { label: "Security", href: "/security" },
        { label: "Sign in", href: site.signInUrl },
      ],
    },
    {
      title: "Legal",
      links: [
        { label: "Privacy", href: "/privacy" },
        { label: "Terms", href: "/terms" },
        { label: "DPA", href: "/dpa" },
        { label: "Sub-processors", href: "/sub-processors" },
      ],
    },
  ],
  contactTitle: "Contact",
  email: site.email,
  domain: site.domain,
  domainHref: site.url,
  year: 2026,
  legalName: "EximFlow",
  rights: "All rights reserved.",
} as const;

/** Legal page chrome (side nav label + note). */
export const legal = {
  navLabel: "Legal",
  note: "Drafts pending legal review. Questions about these documents: hello@eximflow.online.",
} as const;
