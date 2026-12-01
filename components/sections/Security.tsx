import Link from "next/link";
import { security } from "@/content/security";
import { Kicker, body, display } from "./lower/Type";
import { proofs } from "./lower/SecurityProofs";

/** Security: four promises as big statements on a navy-deep band, each with one proof object. */
export function SecuritySection() {
  const c = security;
  return (
    <section
      id="security"
      data-header="dark"
      aria-labelledby="security-title"
      className="relative bg-navy-deep py-28 text-white sm:py-36 lg:py-44"
    >
      <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-white/8" />
      <div className="container-x">
        <header className="grid gap-x-16 gap-y-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <Kicker>{c.kicker}</Kicker>
            <h2 id="security-title" className={`${display} mt-6 max-w-[12ch]`}>
              {c.title}
            </h2>
          </div>
          <div className="lg:col-span-4 lg:pb-3">
            <p className={`${body} text-white/72`}>{c.lede}</p>
            <Link
              href={c.link.href}
              className="mt-6 inline-flex text-[1.0625rem] font-medium text-white underline decoration-white/30 underline-offset-[6px] transition-[text-decoration-color] hover:decoration-white"
            >
              {c.link.label}
            </Link>
          </div>
        </header>

        <ul className="mt-20 grid grid-cols-[minmax(0,1fr)] gap-px overflow-hidden rounded-[18px] bg-white/10 ring-1 ring-white/10 sm:mt-24 lg:grid-cols-2">
          {c.promises.map((p, i) => {
            const Proof = proofs[i];
            return (
              <li key={p.title} className="flex min-w-0 flex-col bg-navy-deep p-6 sm:p-10 xl:p-14">
                <h3 className="max-w-[18ch] text-balance text-[1.875rem] font-bold leading-[1.04] tracking-[-0.035em] sm:text-[2.25rem] xl:text-[2.625rem]">
                  {p.title}
                </h3>
                <p className="mt-5 max-w-[34rem] text-pretty text-[1.0625rem] leading-[1.6] text-white/72 sm:text-[1.125rem]">{p.body}</p>
                <div className="mt-10 sm:mt-12 lg:mt-auto lg:pt-12">
                  <Proof />
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
