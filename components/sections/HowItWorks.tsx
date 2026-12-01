import { howItWorks } from "@/content/sections";
import { ApproveDemo, ChecksDemo, HowDemoStyles, ReadsDemo, demoStage } from "./parts/HowDemos";
import { PlayWhenVisible } from "./parts/PlayWhenVisible";
import { SectionHeader, ri } from "./parts/SectionHeader";

const demos = [ReadsDemo, ChecksDemo, ApproveDemo];

export function HowItWorks() {
  const c = howItWorks;
  return (
    <section
      id="how-it-works"
      data-header="light"
      aria-labelledby="how-title"
      className="relative scroll-mt-0 overflow-hidden bg-paper py-24 outline-none sm:py-32 lg:py-40"
    >
      <HowDemoStyles />
      <div className="container-x">
        <SectionHeader id="how-title" eyebrow={c.eyebrow} title={c.title} lede={c.lede} />

        <ol className="mt-14 grid gap-5 sm:mt-20 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {c.steps.map((step, i) => {
            const Demo = demos[i];
            return (
              <li key={step.n} data-reveal style={ri(i + 1)} className={i === 2 ? "md:col-span-2 lg:col-span-1" : ""}>
                <article className="group flex h-full flex-col overflow-hidden rounded-card border border-ink/[0.07] bg-white shadow-[0_1px_2px_rgb(15_21_32/0.04),0_24px_60px_-36px_rgb(15_21_32/0.35)]">
                  <PlayWhenVisible className={demoStage}>
                    <div aria-hidden="true">
                      <Demo />
                    </div>
                  </PlayWhenVisible>
                  <div className="flex flex-1 flex-col p-6 sm:p-7">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-[0.8125rem] font-medium text-[#0a6b7a]">{step.n}</span>
                      <span aria-hidden className="h-px flex-1 bg-ink/10" />
                    </div>
                    <h3 className="mt-4 text-[1.5rem] font-bold leading-tight tracking-[-0.025em] text-ink">{step.title}</h3>
                    <p className="mt-2.5 text-pretty text-[0.98rem] leading-relaxed text-muted">{step.body}</p>
                    <p className="sr-only">{step.description}</p>
                  </div>
                </article>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
