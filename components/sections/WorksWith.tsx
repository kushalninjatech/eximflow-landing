import { integrations } from "@/content/integrations";
import { Kicker, body, displaySm } from "./lower/Type";

/** Works with: a typographic list. Names as text only; no third-party logos are reproduced. */
export function WorksWith() {
  const c = integrations;
  return (
    <section
      id="integrations"
      data-header="dark"
      aria-labelledby="works-title"
      className="relative bg-navy-ink pb-28 pt-8 text-white sm:pb-36 lg:pb-44 lg:pt-16"
    >
      <div className="container-x">
        <div className="grid gap-x-16 gap-y-8 border-t border-white/10 pt-20 sm:pt-24 lg:grid-cols-12 lg:pt-28">
          <header className="lg:col-span-5">
            <div className="lg:sticky lg:top-[calc(var(--header-h)+4rem)]">
            <Kicker>{c.kicker}</Kicker>
            <h2 id="works-title" className={`${displaySm} mt-6`}>
              {c.title}
            </h2>
            <p className={`${body} mt-7 max-w-[30rem] text-white/72`}>{c.lede}</p>
            </div>
          </header>

          <div className="lg:col-span-7 lg:pt-12">
            <ul className="border-t border-white/10">
              {c.tools.map((t) => (
                <li
                  key={t.name}
                  className="grid gap-x-8 gap-y-2 border-b border-white/10 py-6 sm:grid-cols-[minmax(0,13rem)_minmax(0,1fr)] sm:items-baseline sm:py-7 xl:grid-cols-[minmax(0,15rem)_minmax(0,1fr)]"
                >
                  <h3 className="text-[1.75rem] font-bold leading-[1.05] tracking-[-0.035em] text-white sm:text-[2rem] xl:text-[2.25rem]">
                    {t.name}
                  </h3>
                  <p className="text-pretty text-[1.0625rem] leading-[1.55] text-white/72 sm:text-[1.125rem]">{t.line}</p>
                </li>
              ))}
            </ul>

            <div className="mt-14 sm:mt-16">
              <h3 className="max-w-[30rem] text-balance text-[1.5rem] font-bold leading-[1.15] tracking-[-0.03em] text-white sm:text-[1.75rem]">
                {c.partnersTitle}
              </h3>
              <p className="mt-4 max-w-[36rem] text-pretty text-[1.0625rem] leading-[1.6] text-white/72 sm:text-[1.125rem]">{c.partnersBody}</p>
              <p className="mt-8 text-[0.9375rem] text-white/60">{c.carriersLabel}</p>
              <ul className="mt-3 flex flex-wrap gap-x-8 gap-y-2">
                {c.carriers.map((name) => (
                  <li key={name} className="text-[1.375rem] font-semibold tracking-[-0.025em] text-white/85 sm:text-[1.5rem]">
                    {name}
                  </li>
                ))}
              </ul>
              <p className="mt-12 max-w-[40rem] text-[0.8125rem] leading-relaxed text-white/60">{c.note}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
