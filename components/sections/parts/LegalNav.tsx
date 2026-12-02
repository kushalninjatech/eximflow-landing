"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type Group = { label: string; links: readonly { label: string; href: string }[] };

/** Side navigation of the legal centre, grouped; a horizontal scroller on small screens. */
export function LegalNav({ label, groups }: { label: string; groups: readonly Group[] }) {
  const pathname = usePathname();
  const link = (l: { label: string; href: string }) => {
    const current = pathname === l.href;
    return (
      <li key={l.href} className="shrink-0">
        <Link
          href={l.href}
          aria-current={current ? "page" : undefined}
          className={`block rounded-full px-3.5 py-1.5 text-[0.9375rem] transition-colors lg:-ml-px lg:rounded-none lg:border-l lg:px-0 lg:py-1.5 lg:pl-4 ${
            current
              ? "bg-ink font-medium text-white lg:border-ink lg:bg-transparent lg:text-ink"
              : "text-muted hover:text-ink lg:border-transparent lg:hover:border-ink/40"
          }`}
        >
          {l.label}
        </Link>
      </li>
    );
  };
  return (
    <nav aria-label={label}>
      <Link href="/legal" className="text-[0.9375rem] font-semibold tracking-[-0.01em] text-ink hover:underline">
        {label}
      </Link>
      {/* Small screens: one scrollable row of every document. */}
      <ul className="mt-4 flex gap-1 overflow-x-auto pb-1 lg:hidden">{groups.flatMap((g) => g.links).map(link)}</ul>
      {/* Large screens: grouped list. */}
      <div className="mt-5 hidden space-y-6 lg:block">
        {groups.map((g) => (
          <div key={g.label}>
            <p className="text-[0.8125rem] font-medium text-muted">{g.label}</p>
            <ul className="mt-2 border-l border-line">{g.links.map(link)}</ul>
          </div>
        ))}
      </div>
    </nav>
  );
}
