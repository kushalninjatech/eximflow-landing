import Link from "next/link";
import { security } from "@/content/security";
import { Check } from "./parts/Icons";
import { Marked } from "./parts/Marked";
import { Kicker, displaySm } from "./lower/Type";
import { InjectionStrip } from "./lower/SecurityProofs";

/**
 * Security, compact: the four promises in one row, the most memorable proof (an instruction to change the
 * bank account, struck through and flagged) as one strip, the settings every workspace has as one list,
 * and the link to /security for the detail and the other proofs.
 */
export function SecuritySection() {
  const c = security;
  return (
    <section id="security" data-header="dark" aria-labelledby="security-title" className="relative bg-navy-deep py-20 text-white sm:py-24">
      <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-white/8" />
      <div className="container-x">
        <header className="grid grid-cols-[minmax(0,1fr)] gap-x-16 gap-y-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Kicker>{c.kicker}</Kicker>
            <h2 id="security-title" className={`${displaySm} mt-6 max-w-[13ch]`}>
              {c.title}
            </h2>
          </div>
          <div className="lg:col-span-5 lg:pb-2">
            <p className="text-pretty text-[1.0625rem] leading-[1.6] text-white/72 sm:text-[1.125rem]">{c.lede}</p>
            <Link
              href={c.link.href}
              className="mt-4 inline-flex text-[1.0625rem] font-medium text-white underline decoration-white/30 underline-offset-[6px] transition-[text-decoration-color] hover:decoration-white"
            >
              {c.link.label}
            </Link>
          </div>
        </header>

        <ul className="mt-12 grid grid-cols-[minmax(0,1fr)] gap-px overflow-hidden rounded-[16px] bg-white/10 ring-1 ring-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {c.promises.map((p) => (
            <li key={p.title} className="min-w-0 bg-navy-deep p-6 sm:p-7">
              <h3 className="text-balance text-[1.3125rem] font-bold leading-[1.12] tracking-[-0.03em]">{p.title}</h3>
              <p className="mt-3 text-pretty text-[0.9375rem] leading-[1.6] text-white/72">{p.body}</p>
            </li>
          ))}
        </ul>

        <div className="mt-6">
          <InjectionStrip />
          <p className="mt-2.5 flex items-center justify-end gap-2 text-[0.8125rem] text-white/60">
            <span aria-hidden className="size-1 rounded-full bg-white/40" />
            {c.sample}
          </p>
        </div>

        <div className="mt-8 grid gap-x-16 gap-y-4 border-t border-white/10 pt-7 lg:grid-cols-12">
          <h3 className="text-[1.125rem] font-semibold tracking-[-0.015em] lg:col-span-3">{c.factsTitle}</h3>
          <ul className="flex flex-wrap gap-x-7 gap-y-3 lg:col-span-9">
            {c.facts.map((f) => (
              <li key={f.title} className="flex items-start gap-2 text-[0.9375rem] leading-[1.5] text-white/85">
                <Check className="mt-[0.2rem] size-4 shrink-0 text-cyan" strokeWidth={2} />
                <span>
                  {f.title}
                  {f.body.includes("[CONFIRM") && (
                    <>
                      {" "}
                      <Marked text={f.body.slice(f.body.indexOf("[CONFIRM"))} tone="dark" />
                    </>
                  )}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
