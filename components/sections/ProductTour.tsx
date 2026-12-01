import { productTour } from "@/content/sections";
import { SectionHeader, ri } from "./parts/SectionHeader";
import { TourController } from "./parts/TourController";
import { AppChrome, TourImage, panes } from "./parts/TourMocks";

export function ProductTour() {
  const c = productTour;
  return (
    <section id="product" data-header="light" aria-labelledby="product-title" className="relative bg-white py-24 sm:py-32 lg:py-40">
      <div className="container-x">
        <SectionHeader id="product-title" eyebrow={c.eyebrow} title={c.title} lede={c.lede} />

        <TourController className="mt-14 sm:mt-20 lg:grid lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)] lg:gap-14 xl:gap-20">
          {/* Desktop: one sticky app frame; panes crossfade as captions pass the middle of the viewport. */}
          <div className="hidden lg:block">
            <div
              data-tour-frame
              className="sticky top-[calc(var(--header-h)+2.5rem)] h-[min(36rem,calc(100svh-var(--header-h)-5rem))]"
            >
              <div aria-hidden className="absolute -inset-10 -z-10 rounded-[40px] bg-[radial-gradient(60%_60%_at_30%_30%,rgb(10_210_238/0.14),transparent_70%),radial-gradient(50%_50%_at_80%_80%,rgb(22_115_200/0.12),transparent_70%)] blur-2xl" />
              <AppChrome>
                {c.steps.map((step, i) => {
                  const Pane = panes[i];
                  return (
                    <div
                      key={step.id}
                      data-tour-pane
                      data-i={i}
                      data-current={i === 0 ? "" : undefined}
                      inert={i !== 0}
                      className="absolute inset-0 translate-y-2 opacity-0 transition-[opacity,transform] duration-500 ease-out-expo data-current:translate-y-0 data-current:opacity-100"
                    >
                      {step.image ? <TourImage step={step} index={i} /> : <Pane />}
                    </div>
                  );
                })}
              </AppChrome>
            </div>
          </div>

          {/* Captions. On phones and tablets each caption carries its own pane below it. */}
          <ol className="relative space-y-16 sm:space-y-20 lg:space-y-0">
            <span aria-hidden className="absolute bottom-[12vh] left-0 top-[12vh] hidden w-px bg-line lg:block" />
            {c.steps.map((step, i) => {
              const Pane = panes[i];
              return (
                <li
                  key={step.id}
                  data-tour-step
                  data-i={i}
                  data-current={i === 0 ? "" : undefined}
                  className="group/cap relative lg:flex lg:min-h-[72vh] lg:items-center lg:pl-10"
                >
                  <span
                    aria-hidden
                    className="absolute left-0 top-1/2 hidden h-24 w-[2px] -translate-y-1/2 scale-y-0 bg-action transition-transform duration-500 ease-out-expo group-data-current/cap:scale-y-100 lg:block"
                  />
                  <div data-reveal style={ri(1)}>
                    <p className="font-mono text-[0.75rem] font-medium uppercase tracking-[0.16em] text-[#0a6b7a]">
                      {String(i + 1).padStart(2, "0")} · {step.label}
                    </p>
                    <h3 className="mt-3 text-balance text-[1.625rem] font-bold leading-[1.12] tracking-[-0.03em] text-ink transition-colors duration-500 sm:text-[2rem] lg:text-muted lg:group-data-current/cap:text-ink">
                      {step.title}
                    </h3>
                    <p className="mt-3 max-w-[32rem] text-pretty text-[1.0625rem] leading-relaxed text-muted">{step.body}</p>
                    <ol className="mt-6 space-y-3">
                      {step.points.map((pt, n) => (
                        <li key={pt} className="flex items-start gap-3 text-[0.98rem] text-ink">
                          <span className="mt-px grid size-6 shrink-0 place-items-center rounded-full border border-ink/15 font-mono text-[0.6875rem] font-medium text-ink transition-colors duration-500 lg:group-data-current/cap:border-action lg:group-data-current/cap:bg-action lg:group-data-current/cap:text-white">
                            {n + 1}
                          </span>
                          <span className="pt-0.5">{pt}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                  <div data-reveal style={ri(2)} className="mt-8 lg:hidden">
                    <div className="overflow-hidden rounded-card border border-ink/10 bg-white shadow-[0_2px_4px_rgb(15_21_32/0.04),0_30px_70px_-36px_rgb(15_21_32/0.45)]">
                      <div aria-hidden className="flex items-center gap-1.5 border-b border-ink/[0.07] bg-[#f7f7f5] px-3.5 py-2.5">
                        <span className="size-2 rounded-full bg-ink/15" />
                        <span className="size-2 rounded-full bg-ink/15" />
                        <span className="size-2 rounded-full bg-ink/15" />
                        <span className="ml-2 font-mono text-[0.6875rem] text-muted">{step.label}</span>
                      </div>
                      {step.image ? <TourImage step={step} index={i} on /> : <Pane on />}
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </TourController>
      </div>
    </section>
  );
}
