import { productTour } from "@/content/sections";
import { TourController } from "./parts/TourController";
import { Pin, TourWindow } from "./story/TourWindow";
import { tourCss } from "./story/tour-css";

/**
 * Product tour: one big app window. A segmented control (ARIA tablist) switches between four
 * panes; numbered rings on the window map to numbered callouts underneath. The window settles
 * from a slight tilt the first time it scrolls into view.
 */
export function ProductTour() {
  const c = productTour;
  return (
    <section id="product" data-header="dark" aria-labelledby="product-title" className="relative overflow-x-clip bg-navy-ink py-24 text-white sm:py-32 lg:pb-40 lg:pt-28">
      <style href="eximflow-tour" precedence="default">
        {tourCss}
      </style>
      <div className="mx-auto max-w-[1280px] px-[clamp(1rem,0.4rem+3vw,2.5rem)]">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,21rem)] lg:items-end lg:gap-16">
          <h2
            id="product-title"
            className="text-balance text-[clamp(2.75rem,1.2rem+5vw,6.5rem)] font-extrabold leading-[0.95] tracking-[-0.04em]"
          >
            {c.title}
          </h2>
          <p className="max-w-[30rem] text-pretty text-[1.125rem] leading-[1.55] text-white/72 lg:pb-2 lg:text-[1.25rem]">{c.lede}</p>
        </div>

        <TourController className="mt-12 sm:mt-16">
          <div
            role="tablist"
            aria-label={c.tabsLabel}
            className="tour-tabs -mx-[clamp(1rem,0.4rem+3vw,2.5rem)] flex overflow-x-auto px-[clamp(1rem,0.4rem+3vw,2.5rem)] py-1 sm:mx-0 sm:px-0"
          >
            <div className="flex shrink-0 gap-1 rounded-full border border-white/10 bg-white/[0.04] p-1">
              {c.steps.map((s, i) => (
                <button
                  key={s.id}
                  type="button"
                  role="tab"
                  id={`tour-tab-${s.id}`}
                  aria-controls={`tour-panel-${s.id}`}
                  aria-selected={i === 0}
                  tabIndex={i === 0 ? 0 : -1}
                  className="h-11 shrink-0 cursor-pointer whitespace-nowrap rounded-full px-5 text-[0.9375rem] font-medium text-white/65 transition-colors duration-200 hover:text-white focus-visible:rounded-full! focus-visible:outline-offset-2 aria-selected:bg-white aria-selected:text-navy-ink sm:px-6 sm:text-[1rem]"
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 sm:mt-8">
            <div className="tour-panels">
              {c.steps.map((s, i) => (
                <div
                  key={s.id}
                  role="tabpanel"
                  id={`tour-panel-${s.id}`}
                  aria-labelledby={`tour-tab-${s.id}`}
                  tabIndex={0}
                  inert={i !== 0}
                  data-on={i === 0 ? "" : undefined}
                  className="tour-panel bg-navy-ink outline-offset-4"
                >
                  <TourWindow step={s} index={i} />
                  <div className="mt-10 grid gap-x-12 gap-y-8 sm:mt-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.1fr)]">
                    <div>
                      <h3 className="text-balance text-[1.5rem] font-semibold leading-[1.15] tracking-[-0.02em] sm:text-[1.75rem]">{s.title}</h3>
                      <p className="mt-3 text-pretty text-[1.0625rem] leading-[1.6] text-white/72">{s.body}</p>
                    </div>
                    <ol className="grid gap-7 sm:grid-cols-3 sm:gap-6">
                      {s.callouts.map((co, n) => (
                        <li key={co.title} data-c={n + 1} className="flex gap-4 sm:block">
                          <Pin n={n + 1} />
                          <div className="sm:mt-4">
                            <p className="text-[1.0625rem] font-semibold leading-snug text-white">{co.title}</p>
                            <p className="mt-1.5 text-pretty text-[0.9875rem] leading-[1.6] text-white/72">{co.body}</p>
                          </div>
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </TourController>
      </div>
    </section>
  );
}
