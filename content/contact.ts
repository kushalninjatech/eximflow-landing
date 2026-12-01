import type { CtaIntent } from "@/content/site";

/**
 * Contact page copy.
 */

export const contactMeta = {
  title: "Book a demo",
  description:
    "Book a 30-minute EximFlow demo. We walk through your own sample shipments: invoice, packing list, shipping bill, BL. Nothing to install.",
} as const;

export const contactIntro: Record<
  CtaIntent,
  { eyebrow: string; title: string; lede: string; submit: string }
> = {
  demo: {
    eyebrow: "Book a demo",
    title: "Book a 30-minute demo.",
    lede: "Tell us a little about your exports. We will set up a call and show EximFlow handling the paperwork you deal with every week.",
    submit: "Book my demo",
  },
  shipments: {
    eyebrow: "See it on your shipments",
    title: "See it on your own shipments.",
    lede: "Send a few details. On the call we run two or three of your recent shipments through EximFlow, so you judge it on real documents, not a slideshow.",
    submit: "See it on my shipments",
  },
};

export const reassurance = [
  {
    icon: "clock",
    title: "30 minutes, on a video call",
    body: "At a time that suits you. Bring whoever runs documentation.",
  },
  {
    icon: "doc",
    title: "Your own sample shipments",
    body: "An invoice, packing list or BL is enough. We show the checks EximFlow runs on them.",
  },
  {
    icon: "box",
    title: "Nothing to install",
    body: "No setup and no card. You decide after you have seen it work.",
  },
] as const;

export type ReassuranceIcon = (typeof reassurance)[number]["icon"];
