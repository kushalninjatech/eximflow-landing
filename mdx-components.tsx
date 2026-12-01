import type { MDXComponents } from "mdx/types";
import Link from "next/link";
import { Children, type ReactNode } from "react";
import { LegalTable } from "@/components/sections/parts/LegalTable";
import { Marked } from "@/components/sections/parts/Marked";

/** Highlights `[LEGAL REVIEW]` / `[CONFIRM]` placeholders inside any text run. */
function mark(children: ReactNode) {
  return Children.map(children, (c) => (typeof c === "string" ? <Marked text={c} /> : c));
}

/** Prose styling for the legal MDX pages (no typography plugin; tokens only). */
const components: MDXComponents = {
  h1: ({ children }) => (
    <h1 className="text-balance text-[2.25rem] font-extrabold leading-[1.05] tracking-display text-ink sm:text-[3rem]">{children}</h1>
  ),
  h2: ({ children, id }) => (
    <h2 id={id} className="mt-14 scroll-mt-28 text-[1.5rem] font-bold leading-tight tracking-[-0.025em] text-ink first:mt-0">
      {mark(children)}
    </h2>
  ),
  h3: ({ children }) => <h3 className="mt-8 text-[1.125rem] font-semibold tracking-[-0.015em] text-ink">{mark(children)}</h3>,
  p: ({ children }) => <p className="mt-4 text-pretty text-[1rem] leading-[1.75] text-ink/90">{mark(children)}</p>,
  ul: ({ children }) => <ul className="mt-4 list-disc space-y-2 pl-5 marker:text-ink/40">{children}</ul>,
  ol: ({ children }) => <ol className="mt-4 list-decimal space-y-2 pl-5 marker:font-mono marker:text-[0.875rem] marker:text-muted">{children}</ol>,
  li: ({ children }) => <li className="pl-1 text-[1rem] leading-[1.7] text-ink/90">{mark(children)}</li>,
  strong: ({ children }) => <strong className="font-semibold text-ink">{mark(children)}</strong>,
  em: ({ children }) => <em className="italic">{children}</em>,
  a: ({ href = "", children }) =>
    href.startsWith("/") ? (
      <Link href={href} className="font-medium text-ink underline decoration-ink/30 underline-offset-4 hover:decoration-ink">
        {children}
      </Link>
    ) : (
      <a href={href} className="font-medium text-ink underline decoration-ink/30 underline-offset-4 hover:decoration-ink">
        {children}
      </a>
    ),
  hr: () => <hr className="my-12 border-ink/10" />,
  blockquote: ({ children }) => (
    <aside className="mt-6 rounded-panel border border-[#f5a524]/40 bg-[#fffaf0] px-5 py-1 pb-4 text-[0.9375rem] [&_p]:text-[#5c3f00]">
      {children}
    </aside>
  ),
  code: ({ children }) => <code className="rounded bg-paper px-1.5 py-0.5 font-mono text-[0.875em] text-ink">{children}</code>,
  LegalTable,
};

export function useMDXComponents(): MDXComponents {
  return components;
}
