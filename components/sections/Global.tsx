/* eslint-disable @next/next/no-img-element -- inline SVG flags as data URIs; next/image adds nothing */
import type { ReactNode } from "react";
import { sampleNote } from "@/content/ai";
import { global } from "@/content/global";
import { ProductShot } from "@/components/ui/ProductShot";
import { Kicker, body, displaySm } from "./lower/Type";
import { Frame } from "./ai/Frame";
import { flags } from "./ai/flags";

/** A small light card cut from the product UI, on the navy page, with the sample-data note under it. */
function ProductCard({ label, children }: { label: string; children: ReactNode }) {
  return (
    <figure className="min-w-0">
      <div className="overflow-hidden rounded-[12px] bg-white font-sans text-ink shadow-[0_0_0_1px_rgb(255_255_255/0.06),0_30px_70px_-35px_rgb(0_0_0/0.9)]">
        {children}
      </div>
      <figcaption className="mt-2 flex items-center justify-end gap-2 text-[0.8125rem] text-white/60">
        <span className="sr-only">{label}. </span>
        <span aria-hidden className="size-1 rounded-full bg-white/40" />
        {sampleNote}
      </figcaption>
    </figure>
  );
}

const h3 = "text-[1.375rem] font-bold leading-tight tracking-[-0.03em] sm:text-[1.5rem]";
const h4 = "mb-3 text-[1.0625rem] font-semibold tracking-[-0.015em] text-white";

/**
 * Global, in one screen: country packs (the app's list, with flags) and two small product cards
 * (currencies kept apart, cut-offs in the port's time) on the left; the seven languages and the
 * Operations home in Arabic, right to left and in dark mode, on the right. No motion.
 */
export function GlobalSection() {
  const c = global;
  const p = c.packs;
  return (
    <section id="global" data-header="dark" aria-labelledby="global-title" className="relative bg-navy-ink pb-24 pt-8 text-white sm:pb-28 lg:pt-10">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[60rem] bg-[radial-gradient(45%_45%_at_75%_45%,rgb(21_134_210/0.12),transparent_70%)]"
      />
      <div className="container-x relative">
        <header className="grid grid-cols-[minmax(0,1fr)] gap-x-16 gap-y-6 border-t border-white/10 pt-16 sm:pt-20 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Kicker>{c.kicker}</Kicker>
            <h2 id="global-title" className={`${displaySm} mt-6 max-w-[16ch]`}>
              {c.title}
            </h2>
          </div>
          <p className={`${body} text-white/72 lg:col-span-5 lg:pb-2`}>{c.lede}</p>
        </header>

        <div className="mt-12 grid grid-cols-[minmax(0,1fr)] gap-x-14 gap-y-14 sm:mt-14 lg:grid-cols-12">
          {/* Country packs, currencies, port time */}
          <div className="min-w-0 lg:col-span-6">
            <h3 className={h3}>{p.title}</h3>
            <p className="mt-2.5 text-pretty text-[1rem] leading-[1.6] text-white/72">{p.body}</p>
            <ul aria-label={p.listLabel} className="mt-5 grid grid-cols-[minmax(0,1fr)] gap-x-6 border-t border-white/10 sm:grid-cols-2">
              {p.items.map((it) => (
                <li key={it.code} className="flex items-center gap-3 border-b border-white/10 py-2.5">
                  <img src={flags[it.code]} alt="" width={21} height={14} className="h-3.5 w-[21px] shrink-0 rounded-[2px] object-cover ring-1 ring-white/20" />
                  <span className="min-w-0 truncate text-[0.9375rem] font-medium">{it.name}</span>
                  {"home" in it && it.home && (
                    <span className="shrink-0 rounded-full bg-white/10 px-1.5 py-px text-[0.6875rem] font-medium text-white ring-1 ring-white/15">
                      <span aria-hidden>{p.homeShort}</span>
                      <span className="sr-only">{p.home}</span>
                    </span>
                  )}
                  <span className="ml-auto shrink-0 font-mono text-[0.8125rem] text-white/72">{it.currency}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              <div className="min-w-0">
                <h3 className={h4}>{c.money.title}</h3>
                <ProductCard label={c.money.figureLabel}>
                  <div className="px-4 pb-3 pt-3.5">
                    <p className="text-[12.5px] font-medium text-muted">{c.money.label}</p>
                    <ul className="mt-1.5 grid grid-cols-2 gap-x-3 gap-y-0.5">
                      {c.money.rows.map((r) => (
                        <li key={r.currency} className="text-[15px] font-semibold tabular-nums">
                          {r.amount} <span className="text-[11.5px] font-medium text-muted">{r.currency}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="mt-1.5 text-[12px] text-muted">{c.money.note}</p>
                  </div>
                </ProductCard>
              </div>
              <div className="min-w-0">
                <h3 className={h4}>{c.time.title}</h3>
                <ProductCard label={c.time.figureLabel}>
                  <ul>
                    {c.time.items.map((t, i) => (
                      <li key={t.what} className={`px-4 py-3 ${i ? "border-t border-line" : ""}`}>
                        <p className="flex items-center gap-2 text-[12.5px] font-medium">
                          {t.what}
                          <span className="rounded-[4px] bg-paper px-1.5 py-px font-mono text-[11px] text-muted">{t.port}</span>
                        </p>
                        <p className="mt-1 font-mono text-[13.5px] text-ink">{t.when}</p>
                      </li>
                    ))}
                  </ul>
                </ProductCard>
              </div>
            </div>
          </div>

          {/* Languages, right to left, dark mode */}
          <div className="min-w-0 lg:col-span-6">
            <h3 className={h3}>{c.languages.title}</h3>
            <p className="mt-2.5 max-w-[38rem] text-pretty text-[1rem] leading-[1.6] text-white/72">{c.languages.body}</p>
            <ul aria-label={c.languages.listLabel} className="mt-5 flex flex-wrap items-baseline gap-x-5 gap-y-1">
              {c.languages.items.map((l) => (
                <li
                  key={l.lang}
                  lang={l.lang}
                  dir={"dir" in l ? l.dir : undefined}
                  className="text-[1.375rem] font-bold leading-[1.35] tracking-[-0.015em] text-white sm:text-[1.625rem]"
                >
                  {l.name}
                </li>
              ))}
            </ul>
            <Frame className="mt-6" note={sampleNote}>
              <ProductShot name={c.languages.shot.name} alt={c.languages.shot.alt} sizes="(min-width: 1280px) 560px, (min-width: 1024px) 46vw, 100vw" />
            </Frame>
          </div>
        </div>
      </div>
    </section>
  );
}
