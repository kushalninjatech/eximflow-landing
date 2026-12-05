/** Copy for the 404 page (app/not-found.tsx). */
export const notFound = {
  meta: { title: "Page not found" },
  kicker: "404",
  title: "This page isn't here.",
  lede: "The link may be old, or the address mistyped. These pages are a good place to pick up.",
  links: [
    { label: "Home", body: "How EximFlow runs the back office for exporters and importers.", href: "/" },
    { label: "How it works", body: "AI drafts and checks the work. You approve.", href: "/#how-it-works" },
    { label: "Security", body: "How we protect traders' data.", href: "/security" },
    { label: "FAQ", body: "Straight answers to what traders ask most.", href: "/#faq" },
    { label: "Apply for early access", body: "Run your own shipments through EximFlow before launch.", href: "/contact?intent=partner" },
  ],
} as const;
