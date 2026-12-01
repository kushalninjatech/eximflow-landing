"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function LegalNav({ label, links }: { label: string; links: readonly { label: string; href: string }[] }) {
  const pathname = usePathname();
  return (
    <nav aria-label={label}>
      <p className="font-mono text-[0.6875rem] font-medium uppercase tracking-[0.16em] text-muted">{label}</p>
      <ul className="mt-4 flex gap-1 overflow-x-auto lg:block lg:space-y-1 lg:border-l lg:border-line">
        {links.map((l) => {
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
        })}
      </ul>
    </nav>
  );
}
