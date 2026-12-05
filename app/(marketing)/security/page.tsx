import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { security, securityPage } from "@/content/security";
import { FinalCta } from "@/components/sections/FinalCta";
import { Check } from "@/components/sections/parts/Icons";
import { Marked } from "@/components/sections/parts/Marked";
import { proofs } from "@/components/sections/lower/SecurityProofs";
import { Kicker, body, display, displaySm } from "@/components/sections/lower/Type";

export const metadata: Metadata = pageMetadata({
  title: securityPage.meta.title,
  description: securityPage.meta.description,
  path: "/security",
});

export default function SecurityPage() {
  const p = securityPage;
  const toc = [
    ...p.topics.map((t) => ({ id: t.id, title: t.title })),
    { id: "sub-processors", title: p.subprocessors.title },
    { id: "disclosure", title: p.disclosure.title },
  ];
  return (
    <>
      {/* Hero */}
      <section
        data-header="dark"
        aria-labelledby="security-page-title"
        className="relative isolate overflow-hidden bg-navy-ink pb-24 pt-36 text-white sm:pb-32 sm:pt-48"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[80%] bg-[radial-gradient(55%_60%_at_25%_100%,rgb(21_134_210/0.16),transparent_70%)]"
        />
        <div className="container-x">
          <Kicker>{p.kicker}</Kicker>
          <h1 id="security-page-title" className={`${display} mt-6 max-w-[13ch]`}>
            {p.title}
          </h1>
          <p className={`${body} mt-8 max-w-[40rem] text-white/72`}>{p.lede}</p>
        </div>
      </section>

      {/* Four promises, each with its proof and what it means in practice */}
      <section
        data-header="dark"
        aria-labelledby="promises-title"
        className="relative bg-navy-deep py-24 text-white sm:py-32"
      >
        <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-white/8" />
        <div className="container-x">
          <h2 id="promises-title" className={displaySm}>
            {p.promisesTitle}
          </h2>
          <p className={`${body} mt-6 max-w-[36rem] text-white/72`}>{p.promisesLede}</p>
          <ol className="mt-16 grid grid-cols-[minmax(0,1fr)] gap-px overflow-hidden rounded-[18px] bg-white/10 ring-1 ring-white/10 sm:mt-20 lg:grid-cols-2">
            {security.promises.map((pr, i) => {
              const Proof = proofs[i];
              return (
                <li key={pr.title} className="flex min-w-0 flex-col bg-navy-deep p-6 sm:p-10 xl:p-14">
                  <h3 className="max-w-[18ch] text-balance text-[1.875rem] font-bold leading-[1.04] tracking-[-0.035em] sm:text-[2.25rem]">
                    {pr.title}
                  </h3>
                  <p className="mt-5 max-w-[34rem] text-pretty text-[1.0625rem] leading-[1.6] text-white/72 sm:text-[1.125rem]">{pr.body}</p>
                  <ul className="mt-8 space-y-3 border-t border-white/10 pt-7">
                    {p.promiseDetails[i].map((d) => (
                      <li key={d} className="flex items-start gap-3 text-[1rem] leading-relaxed text-white/85">
                        <Check className="mt-1 size-4 shrink-0 text-cyan" strokeWidth={2} />
                        <span>
                          <Marked text={d} tone="dark" />
                        </span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-10 lg:mt-auto lg:pt-10">
                    <Proof />
                  </div>
                </li>
              );
            })}
          </ol>
          <p className="mt-3 flex items-center justify-end gap-2 text-[0.8125rem] text-white/60">
            <span aria-hidden className="size-1 rounded-full bg-white/40" />
            {security.sample}
          </p>
        </div>
      </section>

      {/* Controls in detail: the policy itself is a document, so it is set on paper. */}
      <div aria-hidden data-header="dark" className="h-24 bg-navy-ink sm:h-32" />
      <section data-header="light" aria-labelledby="details-title" className="bg-navy-ink">
        <div className="container-x">
          <div className="overflow-hidden rounded-[6px] bg-paper text-ink shadow-[0_60px_140px_-50px_rgb(0_0_0/0.9)]">
            <div className="grid lg:grid-cols-12">
              <nav aria-label={p.tocLabel} className="hidden border-r border-ink/12 lg:col-span-3 lg:block">
                <div className="sticky top-[calc(var(--header-h)+2rem)] px-10 py-14">
                  <p className="text-[0.8125rem] font-medium text-ink/75">{p.tocLabel}</p>
                  <ul className="mt-5 space-y-1 border-l border-ink/12">
                    {toc.map((t) => (
                      <li key={t.id}>
                        <a
                          href={`#${t.id}`}
                          className="-ml-px block border-l border-transparent py-1.5 pl-4 text-[0.9375rem] text-ink/70 transition-colors hover:border-ink hover:text-ink"
                        >
                          {t.title}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </nav>

              <div className="px-6 py-14 sm:px-10 sm:py-16 lg:col-span-9 lg:px-14 lg:py-20">
                <h2 id="details-title" className="text-balance text-[clamp(2.25rem,1.4rem+2.6vw,3.5rem)] font-extrabold leading-none tracking-[-0.04em]">
                  {p.detailsTitle}
                </h2>
                <div className="mt-12 divide-y divide-ink/10 border-y border-ink/10">
                  {p.topics.map((t) => (
                    <section
                      key={t.id}
                      id={t.id}
                      aria-labelledby={`${t.id}-title`}
                      className="grid scroll-mt-28 gap-4 py-10 md:grid-cols-[13rem_minmax(0,1fr)] md:gap-10"
                    >
                      <h3 id={`${t.id}-title`} className="text-[1.375rem] font-bold leading-tight tracking-[-0.025em]">
                        {t.title}
                      </h3>
                      <ul className="space-y-3.5">
                        {t.body.map((b) => (
                          <li key={b} className="flex items-start gap-3 text-[1.0625rem] leading-relaxed text-ink/90">
                            <span aria-hidden className="mt-[0.8rem] h-px w-3 shrink-0 bg-ink/40" />
                            <span>
                              <Marked text={b} />
                            </span>
                          </li>
                        ))}
                      </ul>
                    </section>
                  ))}
                </div>

                <div className="mt-12 grid gap-10 md:grid-cols-2 md:gap-12">
                  <section id="sub-processors" aria-labelledby="sub-processors-title" className="scroll-mt-28">
                    <h3 id="sub-processors-title" className="text-[1.375rem] font-bold tracking-[-0.025em]">
                      {p.subprocessors.title}
                    </h3>
                    <p className="mt-3 text-[1.0625rem] leading-relaxed text-ink/75">{p.subprocessors.body}</p>
                    <p className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
                      {[p.subprocessors.link, p.subprocessors.dpa].map((l) => (
                        <Link
                          key={l.href}
                          href={l.href}
                          className="text-[1rem] font-medium text-ink underline decoration-ink/30 underline-offset-[5px] transition-[text-decoration-color] hover:decoration-ink"
                        >
                          {l.label}
                        </Link>
                      ))}
                    </p>
                  </section>
                  <section id="disclosure" aria-labelledby="disclosure-title" className="scroll-mt-28">
                    <h3 id="disclosure-title" className="text-[1.375rem] font-bold tracking-[-0.025em]">
                      {p.disclosure.title}
                    </h3>
                    <p className="mt-3 text-[1.0625rem] leading-relaxed text-ink/75">
                      <Marked text={p.disclosure.body} />
                    </p>
                    <p className="mt-3 text-[1.0625rem] leading-relaxed text-ink/75">
                      <span className="font-semibold text-ink">{p.disclosure.safeHarbourTitle}.</span> {p.disclosure.safeHarbour}
                    </p>
                    <p className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2">
                      <a
                        href={`mailto:${p.disclosure.email}`}
                        className="font-mono text-[0.9375rem] text-ink underline decoration-ink/30 underline-offset-[5px] hover:decoration-ink"
                      >
                        {p.disclosure.email}
                      </a>
                      <a
                        href={p.disclosure.securityTxt.href}
                        className="font-mono text-[0.9375rem] text-ink underline decoration-ink/30 underline-offset-[5px] hover:decoration-ink"
                      >
                        {p.disclosure.securityTxt.label}
                      </a>
                    </p>
                  </section>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <div aria-hidden data-header="dark" className="h-8 bg-navy-ink" />

      <FinalCta />
    </>
  );
}
