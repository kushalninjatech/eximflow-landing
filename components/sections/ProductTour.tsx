import { productTour } from "@/content/sections";
import { TourController } from "./parts/TourController";
import { Pin, TourWindow } from "./story/TourWindow";
import { tourCss } from "./story/tour-css";

/**
 * Product tour: real screenshots of the web app in one big browser frame. A segmented control
 * (ARIA tablist) switches between five screens; numbered rings on the screenshot map to numbered
 * callouts underneath. A Light / Dark radio pair swaps every screen to its dark-mode capture
 * (CSS only). The window settles from a slight tilt the first time it scrolls into view.
 */
export function ProductTour() {
  const c = productTour;
  return (
    <section id="product" data-header="dark" aria-labelledby="product-title" className="relative overflow-x-clip bg-navy-ink py-24 text-white sm:py-32 lg:pb-40 lg:pt-28">
      <style href="eximflow-tour" precedence="default">
        {tourCss}
      </style>
      <div className="mx-auto max-w-[1280px] px-[clamp(1rem,0.4rem+3vw,2.5rem)]">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] lg:items-end lg:gap-16">
          <h2
            id="product-title"
            className="text-balance text-[clamp(2.75rem,1.2rem+5vw,6.5rem)] font-extrabold leading-[0.95] tracking-[-0.04em]"
          >
            {c.title}
          </h2>
          <p className="max-w-[30rem] text-pretty text-[1.125rem] leading-[1.55] text-white/72 lg:pb-2 lg:text-[1.1875rem]">{c.lede}</p>
        </div>

        <TourController className="tour mt-12 sm:mt-16">
          <div className="flex flex-col items-start gap-4 lg:flex-row lg:items-center lg:justify-between lg:gap-6">
            <div
              role="tablist"
              aria-label={c.tabsLabel}
              className="tour-tabs -mx-[clamp(1rem,0.4rem+3vw,2.5rem)] flex self-stretch overflow-x-auto px-[clamp(1rem,0.4rem+3vw,2.5rem)] py-1 sm:mx-0 sm:px-0 lg:self-auto"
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
                    className="h-10 shrink-0 cursor-pointer whitespace-nowrap rounded-full px-4 text-[0.9375rem] font-medium text-white/70 transition-colors duration-200 hover:text-white focus-visible:rounded-full! focus-visible:outline-offset-2 aria-selected:bg-white aria-selected:text-navy-ink sm:h-11 sm:px-5 sm:text-[1rem]"
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>

            <fieldset className="tour-theme shrink-0">
              <legend className="sr-only">{c.theme.label}</legend>
              <div className="flex gap-1 rounded-full border border-white/10 bg-white/[0.04] p-1 text-[0.875rem] font-medium">
                <input type="radio" name="tour-theme" id="tour-theme-light" value="light" defaultChecked className="sr-only" />
                <label htmlFor="tour-theme-light" className="flex h-8 cursor-pointer items-center rounded-full px-3.5 text-white/70 transition-colors hover:text-white">
                  {c.theme.light}
                </label>
                <input type="radio" name="tour-theme" id="tour-theme-dark" value="dark" className="sr-only" />
                <label htmlFor="tour-theme-dark" className="flex h-8 cursor-pointer items-center rounded-full px-3.5 text-white/70 transition-colors hover:text-white">
                  {c.theme.dark}
                </label>
              </div>
            </fieldset>
          </div>

          <div className="tour-panels mt-6 sm:mt-8">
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
                <TourWindow step={s} />
                <div className="mt-6 grid gap-x-12 gap-y-8 sm:mt-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.2fr)]">
                  <p className="text-balance text-[1.375rem] font-semibold leading-[1.25] tracking-[-0.02em] sm:text-[1.5rem]">{s.description}</p>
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
        </TourController>
      </div>
    </section>
  );
}
