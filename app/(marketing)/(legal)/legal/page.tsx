import type { Metadata } from "next";
import Link from "next/link";
import { company, legalDocs, legalGroups } from "@/content/legal";
import { Marked } from "@/components/sections/parts/Marked";
import { DocDates } from "@/mdx-components";

export const metadata: Metadata = {
  title: "Legal centre",
  description:
    "EximFlow's terms, Data Processing Agreement, AI Addendum, privacy policy, sub-processors and other legal documents in one place, with company details and contacts.",
  alternates: { canonical: "/legal" },
};

const groupId = (g: string) => `group-${g.toLowerCase()}`;

const details = [
  { label: "Legal name", value: company.legalName },
  { label: "CIN", value: company.cin },
  { label: "Registered office", value: company.registeredAddress },
] as const;

const linkClass = "font-medium text-ink underline decoration-ink/30 underline-offset-4 hover:decoration-ink";

export default function LegalCentrePage() {
  return (
    <>
      <h1 className="text-balance text-[2.25rem] font-extrabold leading-[1.05] tracking-display text-ink sm:text-[3rem]">Legal centre</h1>
      <p className="mt-5 max-w-[38rem] text-pretty text-[1.0625rem] leading-[1.7] text-ink/80">
        The agreements and policies that govern how {company.brand} works with your company and protects your data.
      </p>
      <DocDates />

      {legalGroups.map((g) => (
        <section key={g} aria-labelledby={groupId(g)} className="mt-12 first-of-type:mt-10">
          <h2 id={groupId(g)} className="flex items-center gap-3 text-[0.9375rem] font-medium tracking-[-0.005em] text-ink/75">
            <span aria-hidden className="h-px w-6 bg-ink/30" />
            {g}
          </h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {legalDocs
              .filter((d) => d.group === g)
              .map((d) => (
                <li key={d.href} className="min-w-0">
                  <Link
                    href={d.href}
                    className="group flex h-full flex-col rounded-panel border border-ink/10 bg-white p-5 transition-colors hover:border-ink/25 hover:bg-paper/50"
                  >
                    <span className="text-[1.0625rem] font-semibold tracking-[-0.015em] text-ink">{d.title}</span>
                    <span className="mt-1.5 text-pretty text-[0.9375rem] leading-relaxed text-muted">{d.summary}</span>
                    <span
                      aria-hidden
                      className="mt-auto pt-4 text-[0.875rem] font-medium text-ink/55 transition-colors group-hover:text-ink"
                    >
                      Read →
                    </span>
                  </Link>
                </li>
              ))}
          </ul>
        </section>
      ))}

      <section aria-labelledby="company-details" className="mt-14 rounded-panel border border-ink/10 bg-paper px-5 py-6 sm:px-7">
        <h2 id="company-details" className="text-[1.125rem] font-semibold tracking-[-0.015em] text-ink">
          Company details
        </h2>
        <dl className="mt-4 grid gap-x-8 gap-y-3 text-[0.9375rem] leading-relaxed sm:grid-cols-[11rem_minmax(0,1fr)]">
          {details.map((d) => (
            <div key={d.label} className="contents">
              <dt className="text-muted">{d.label}</dt>
              <dd className="text-ink">
                <Marked text={d.value} />
              </dd>
            </div>
          ))}
          <div className="contents">
            <dt className="text-muted">Contact</dt>
            <dd className="text-ink">
              <a href={`mailto:${company.email}`} className={linkClass}>
                {company.email}
              </a>
            </dd>
          </div>
        </dl>
      </section>

      <p className="mt-8 text-pretty text-[1rem] leading-[1.7] text-ink/90">
        <span className="font-semibold text-ink">Questions?</span> Write to{" "}
        <a href={`mailto:${company.email}`} className={linkClass}>
          {company.email}
        </a>
        . For privacy requests and grievances, see{" "}
        <Link href="/privacy-contacts" className={linkClass}>
          Privacy contacts
        </Link>
        .
      </p>
    </>
  );
}
