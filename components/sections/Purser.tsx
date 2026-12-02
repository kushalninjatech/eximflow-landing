import { purser } from "@/content/ai";
import { Kicker, body, displaySm } from "./lower/Type";
import { PurserDemo, purserCss } from "./ai/PurserWindow";

/**
 * Purser: the product's named assistant. The visitor picks one of three real exporter questions and the
 * rendition of the Purser page answers it, citing records. Under it, the promise in the product's own words
 * beside three short points.
 */
export function PurserSection() {
  const c = purser;
  const point = "text-[1.1875rem] font-bold leading-tight tracking-[-0.025em]";
  const pointBody = "mt-2 text-pretty text-[1rem] leading-[1.55] text-white/72";
  return (
    <section id="ai" data-header="dark" aria-labelledby="ai-title" className="relative bg-navy-ink py-24 text-white sm:py-28">
      <style href="eximflow-purser" precedence="default">
        {purserCss}
      </style>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-[18rem] h-[56rem] bg-[radial-gradient(50%_45%_at_50%_40%,rgb(21_134_210/0.13),transparent_70%)]"
      />
      <div className="container-x relative">
        <header className="grid gap-x-16 gap-y-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Kicker>{c.kicker}</Kicker>
            <h2 id="ai-title" className={`${displaySm} mt-6 max-w-[11ch]`}>
              {c.title}
            </h2>
          </div>
          <p className={`${body} text-white/72 lg:col-span-5 lg:pb-2`}>{c.lede}</p>
        </header>

        <div className="mt-10 sm:mt-12">
          <PurserDemo />
        </div>

        <div className="mt-12 grid gap-x-14 gap-y-10 sm:mt-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-balance text-[clamp(1.75rem,1.2rem+1.6vw,2.5rem)] font-extrabold leading-[1.06] tracking-[-0.035em]">
              <span className="text-gradient">{c.promise.lead}</span> {c.promise.rest}
            </p>
            <p className="mt-4 text-[1.0625rem] leading-[1.6] text-white/72">{c.promise.note}</p>
          </div>
          <div className="grid gap-x-8 gap-y-8 sm:grid-cols-3 lg:col-span-7">
            {c.points.map((p) => (
              <div key={p.title}>
                <h3 className={point}>{p.title}</h3>
                <p className={pointBody}>{p.body}</p>
              </div>
            ))}
            <div>
              <h3 className={`${point} flex flex-wrap items-center gap-2.5`}>
                <span className="flex gap-1">
                  <span className="sr-only">{c.shortcut.keysLabel}: </span>
                  {c.shortcut.keys.map((k) => (
                    <kbd
                      key={k}
                      aria-hidden
                      className="grid size-8 place-items-center rounded-[8px] border border-white/15 bg-navy text-[0.9375rem] font-semibold text-white shadow-[inset_0_-2px_0_rgb(0_0_0/0.35),inset_0_1px_0_rgb(255_255_255/0.08)]"
                    >
                      {k}
                    </kbd>
                  ))}
                </span>
                {c.shortcut.title}
              </h3>
              <p className={pointBody}>
                {c.shortcut.body} <q className="whitespace-nowrap text-white">{c.shortcut.example}</q>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
