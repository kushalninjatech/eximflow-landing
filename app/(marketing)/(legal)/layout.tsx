import type { Metadata } from "next";
import { LegalNav } from "@/components/sections/parts/LegalNav";
import { company, legalDocs, legalGroups, legalReady } from "@/content/legal";

/** Keep the legal centre out of search engines until every company fact is filled in. */
export const metadata: Metadata = legalReady ? {} : { robots: { index: false, follow: true } };

const groups = legalGroups.map((g) => ({
  label: g,
  links: legalDocs.filter((d) => d.group === g).map((d) => ({ label: d.title, href: d.href })),
}));

export default function LegalLayout({ children }: { children: React.ReactNode }) {
  return (
    <div data-header="light" className="bg-paper pb-24 pt-28 sm:pb-32 sm:pt-36">
      <div className="container-x grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-12 lg:gap-12">
        <aside className="min-w-0 lg:col-span-3">
          <div className="lg:sticky lg:top-[calc(var(--header-h)+3rem)]">
            <LegalNav label="Legal centre" groups={groups} />
            <p className="mt-8 hidden max-w-[16rem] text-[0.8125rem] leading-relaxed text-muted lg:block">
              Questions about these documents? Write to{" "}
              <a href={`mailto:${company.email}`} className="font-medium text-ink underline decoration-ink/25 underline-offset-4">
                {company.email}
              </a>
              .
            </p>
          </div>
        </aside>
        <article className="min-w-0 rounded-card border border-ink/[0.07] bg-white px-5 py-10 shadow-[0_1px_2px_rgb(15_21_32/0.04)] sm:px-10 sm:py-14 lg:col-span-9 lg:px-16 lg:py-16 xl:col-span-8">
          <div className="max-w-[44rem]">{children}</div>
        </article>
      </div>
    </div>
  );
}
