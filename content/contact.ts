import type { CtaIntent } from "@/content/site";

/**
 * Contact page copy. EximFlow is pre-launch: the page is the design-partner application.
 * "demo" stays for anyone who just wants a walkthrough.
 */

export const contactMeta = {
  title: "Apply for early access",
  description:
    "Apply to EximFlow's design-partner programme: early access to the AI back office for exporters and importers, and a direct line to the team building it.",
} as const;

export const contactIntro: Record<
  CtaIntent,
  { eyebrow: string; title: string; lede: string; submit: string }
> = {
  partner: {
    eyebrow: "Early access",
    title: "Apply for early access.",
    lede: "We are opening EximFlow to a small group of exporters and importers before launch, as design partners. Tell us how your trade runs today; if it is a fit, you use it on your own shipments with the team building it beside you.",
    submit: "Apply for early access",
  },
  demo: {
    eyebrow: "Walkthrough",
    title: "See EximFlow, step by step.",
    lede: "Tell us a little about your trade. We will set up a short call and walk through EximFlow on the kind of paperwork you deal with every week.",
    submit: "Request a walkthrough",
  },
};

export const reassurance = [
  {
    icon: "clock",
    title: "A 30-minute call first",
    body: "We learn how your documents, cut-offs and payments run today. Bring whoever does the paperwork.",
  },
  {
    icon: "doc",
    title: "Early access on your own trade",
    body: "Design partners use EximFlow on real shipments before launch, with us beside them. [CONFIRM] terms",
  },
  {
    icon: "box",
    title: "You shape what we build",
    body: "Your feedback decides what comes next. Nothing leaves your company without your approval.",
  },
] as const;

export type ReassuranceIcon = (typeof reassurance)[number]["icon"];
