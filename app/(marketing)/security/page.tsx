import type { Metadata } from "next";
import Link from "next/link";
import { security, securityPage } from "@/content/sections";
import { FinalCta } from "@/components/sections/FinalCta";
import { ArrowRight, Check, EyeOff, Ledger, Lock, Shield } from "@/components/sections/parts/Icons";
import { Marked } from "@/components/sections/parts/Marked";
import { Eyebrow, ri } from "@/components/sections/parts/SectionHeader";

export const metadata: Metadata = {
  title: securityPage.meta.title,
  description: securityPage.meta.description,
  alternates: { canonical: "/security" },
};

const icons = [Shield, Lock, EyeOff, Ledger];

export default function SecurityPage() {
  const p = securityPage;
  return (
    <>
      {/* Hero */}
      <section
        data-header="dark"
        aria-labelledby="security-page-title"
        className="relative isolate overflow-hidden bg-navy-ink pb-24 pt-36 text-white sm:pb-28 sm:pt-44"
      >
        <div aria-hidden className="pointer-events-none absolute -right-48 -top-24 -z-10 h-[40rem] w-[40rem] rounded-full bg-[radial-gradient(closest-side,rgb(21_134_210/0.28),transparent)]" />
        <div aria-hidden className="pointer-events-none absolute -bottom-40 left-[-10rem] -z-10 h-[30rem] w-[30rem] rounded-full bg-[radial-gradient(closest-side,rgb(10_210_238/0.14),transparent)]" />
        <div className="container-x">
          <div data-reveal>
            <Eyebrow tone="dark">{p.eyebrow}</Eyebrow>
          </div>
          <h1
            id="security-page-title"
            data-reveal
            style={ri(1)}
            className="mt-5 max-w-[16ch] text-balance text-display font-extrabold tracking-display"
          >
            {p.title}
          </h1>
          <p data-reveal style={ri(2)} className="mt-6 max-w-[40rem] text-pretty text-lede text-white/75">
            {p.lede}
          </p>
          <ul data-reveal style={ri(3)} className="mt-10 flex flex-wrap gap-2">
            {security.promises.map((pr) => (
              <li key={pr.title} className="rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5 text-[0.875rem] text-white/85">
                {pr.title}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Four promises, expanded */}
      <section data-header="light" aria-labelledby="promises-title" className="bg-paper py-24 sm:py-32">
        <div className="container-x">
          <h2 id="promises-title" data-reveal className="text-h2 font-bold tracking-display text-ink">
            {p.promisesTitle}
          </h2>
          <ol className="mt-12 grid gap-4 md:grid-cols-2">
            {security.promises.map((pr, i) => {
              const Icon = icons[i];
              return (
                <li
                  key={pr.title}
                  data-reveal
                  style={ri((i % 2) + 1)}
                  className="flex flex-col rounded-card border border-ink/[0.07] bg-white p-6 shadow-[0_1px_2px_rgb(15_21_32/0.04)] sm:p-8"
                >
                  <div className="flex items-center justify-between">
                    <span className="grid size-11 place-items-center rounded-panel bg-navy text-cyan">
                      <Icon className="size-5" />
                    </span>
                    <span className="font-mono text-[0.8125rem] text-muted">{String(i + 1).padStart(2, "0")}</span>
                  </div>
                  <h3 className="mt-6 text-balance text-[1.5rem] font-bold leading-tight tracking-[-0.025em] text-ink">{pr.title}</h3>
                  <p className="mt-3 text-pretty text-[1rem] leading-relaxed text-muted">{pr.body}</p>
                  <ul className="mt-6 space-y-3 border-t border-ink/[0.08] pt-6">
                    {p.promiseDetails[i].map((d) => (
                      <li key={d} className="flex items-start gap-3 text-[0.9375rem] leading-relaxed text-ink">
                        <Check className="mt-1 size-4 shrink-0 text-action" strokeWidth={2} />
                        <span>
                          <Marked text={d} />
                        </span>
                      </li>
                    ))}
                  </ul>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* Controls in detail */}
      <section data-header="light" className="bg-white py-24 sm:py-32">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-16">
          <nav aria-label={p.tocLabel} className="hidden lg:col-span-3 lg:block">
            <div className="sticky top-[calc(var(--header-h)+3rem)]">
              <p className="font-mono text-[0.6875rem] font-medium uppercase tracking-[0.16em] text-muted">{p.tocLabel}</p>
              <ul className="mt-4 space-y-1 border-l border-line">
                {[...p.topics.map((t) => ({ id: t.id, title: t.title })), { id: "sub-processors", title: p.subprocessors.title }, { id: "disclosure", title: p.disclosure.title }].map(
                  (t) => (
                    <li key={t.id}>
                      <a
                        href={`#${t.id}`}
                        className="-ml-px block border-l border-transparent py-1.5 pl-4 text-[0.9375rem] text-muted transition-colors hover:border-ink hover:text-ink"
                      >
                        {t.title}
                      </a>
                    </li>
                  ),
                )}
              </ul>
            </div>
          </nav>

          <div className="lg:col-span-9">
            <div className="divide-y divide-ink/[0.08] border-y border-ink/[0.08]">
              {p.topics.map((t) => (
                <section key={t.id} id={t.id} aria-labelledby={`${t.id}-title`} className="grid scroll-mt-28 gap-4 py-10 md:grid-cols-[14rem_1fr] md:gap-10">
                  <h2 id={`${t.id}-title`} className="text-[1.375rem] font-bold tracking-[-0.025em] text-ink">
                    {t.title}
                  </h2>
                  <ul className="space-y-3">
                    {t.body.map((b) => (
                      <li key={b} className="flex items-start gap-3 text-[1rem] leading-relaxed text-ink/90">
                        <span aria-hidden className="mt-[0.7rem] h-px w-3 shrink-0 bg-ink/40" />
                        <span>
                          <Marked text={b} />
                        </span>
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>

            <div className="mt-10 grid gap-4 md:grid-cols-2">
              <section
                id="sub-processors"
                aria-labelledby="sub-processors-title"
                className="flex scroll-mt-28 flex-col rounded-card border border-ink/[0.08] bg-paper p-6 sm:p-8"
              >
                <h2 id="sub-processors-title" className="text-[1.375rem] font-bold tracking-[-0.025em] text-ink">
                  {p.subprocessors.title}
                </h2>
                <p className="mt-3 flex-1 text-[1rem] leading-relaxed text-muted">{p.subprocessors.body}</p>
                <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
                  {[p.subprocessors.link, p.subprocessors.dpa].map((l) => (
                    <Link
                      key={l.href}
                      href={l.href}
                      className="group inline-flex items-center gap-1.5 text-[0.9375rem] font-medium text-ink underline decoration-ink/25 underline-offset-4 hover:decoration-ink"
                    >
                      {l.label}
                      <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                    </Link>
                  ))}
                </div>
              </section>
              <section
                id="disclosure"
                aria-labelledby="disclosure-title"
                className="flex scroll-mt-28 flex-col rounded-card bg-navy p-6 text-white sm:p-8"
              >
                <h2 id="disclosure-title" className="text-[1.375rem] font-bold tracking-[-0.025em]">
                  {p.disclosure.title}
                </h2>
                <p className="mt-3 flex-1 text-[1rem] leading-relaxed text-white/75">
                  <Marked text={p.disclosure.body} tone="dark" />
                </p>
                <p className="mt-6 flex flex-wrap items-center gap-2">
                  <a
                    href={`mailto:${p.disclosure.email}`}
                    className="font-mono text-[0.9375rem] text-cyan underline decoration-cyan/40 underline-offset-4 hover:decoration-cyan"
                  >
                    {p.disclosure.email}
                  </a>
                  <Marked text={p.disclosure.emailNote} tone="dark" />
                </p>
              </section>
            </div>
          </div>
        </div>
      </section>

      <FinalCta />
    </>
  );
}
