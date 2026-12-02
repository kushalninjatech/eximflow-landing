import { integrations } from "@/content/integrations";
import { Kicker } from "./lower/Type";

/**
 * Works with, as one compact band: the five tools connected today in a row (name + one line), the planned
 * accounting connectors inline as "Coming soon", then portals, share links and carriers in one line.
 * Names as text only; no third-party logos are reproduced.
 */
export function WorksWith() {
  const c = integrations;
  return (
    <section id="integrations" data-header="dark" aria-labelledby="works-title" className="relative bg-navy-ink pb-20 pt-8 text-white lg:pt-10">
      <div className="container-x">
        <div className="border-t border-white/10 pt-12 sm:pt-14">
          <header className="grid grid-cols-[minmax(0,1fr)] gap-x-16 gap-y-5 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <Kicker>{c.kicker}</Kicker>
              <h2 id="works-title" className="mt-5 text-balance text-[clamp(2.25rem,1.3rem+2.6vw,3.5rem)] font-extrabold leading-[1] tracking-[-0.04em]">
                {c.title}
              </h2>
            </div>
            <p className="text-pretty text-[1.0625rem] leading-[1.6] text-white/72 sm:text-[1.125rem] lg:col-span-5 lg:pb-1">{c.lede}</p>
          </header>

          <ul aria-label={c.toolsLabel} className="mt-10 grid grid-cols-[minmax(0,1fr)] gap-x-8 sm:grid-cols-2 lg:grid-cols-5">
            {c.tools.map((t) => (
              <li key={t.name} className="border-t border-white/10 py-5">
                <h3 className="text-[1.375rem] font-bold leading-[1.1] tracking-[-0.03em] text-white">{t.name}</h3>
                <p className="mt-2 text-pretty text-[0.9375rem] leading-[1.55] text-white/72">{t.line}</p>
              </li>
            ))}
          </ul>

          <div className="mt-4 grid gap-x-16 gap-y-3 border-t border-white/10 pt-6 lg:grid-cols-12">
            <p className="text-[1rem] leading-[1.6] text-white/72 lg:col-span-4">
              <span className="mr-2.5 inline-flex -translate-y-px rounded-full border border-white/20 px-2.5 py-0.5 align-middle text-[0.8125rem] font-medium text-white">
                {c.soon.label}
              </span>
              <span className="font-semibold text-white">{c.soon.names}</span> {c.soon.line}
            </p>
            <p className="text-pretty text-[1rem] leading-[1.6] text-white/72 lg:col-span-8">{c.outside}</p>
          </div>
          <p className="mt-8 max-w-[44rem] text-[0.8125rem] leading-relaxed text-white/60">{c.note}</p>
        </div>
      </div>
    </section>
  );
}
