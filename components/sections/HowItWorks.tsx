import type { CSSProperties } from "react";
import { howItWorks } from "@/content/sections";
import { HowScroll } from "./story/HowScroll";
import { HowFrame, HowPhone, HowShot } from "./story/HowWindow";
import { howCss } from "./story/how-css";

/**
 * "AI drafts. You approve." Desktop: a ~3-screen sticky story, steps on the left, one app window
 * on the right that changes state with scroll. Phones, tablets and reduced motion: each step's
 * text followed by its own window in the finished state.
 */
export function HowItWorks() {
  const c = howItWorks;
  const [lead, ...rest] = c.title.split(". ");
  return (
    <section
      id="how-it-works"
      data-header="dark"
      aria-labelledby="how-title"
      className="relative bg-navy-ink pb-24 pt-24 text-white outline-none sm:pb-32 sm:pt-32 xl:pb-16 xl:pt-20"
    >
      {/* soft leading edge so the page rises out of the last film frame instead of cutting it */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 -top-40 h-40 bg-[linear-gradient(to_bottom,rgb(15_21_32/0),rgb(15_21_32/0.7)_60%,#0f1520)]" />
      <style href="eximflow-how" precedence="default">
        {howCss}
      </style>
      <HowScroll className="hiw relative">
        <div className="hiw-stage mx-auto max-w-[1240px]">
          <div className="min-w-0">
            <h2
              id="how-title"
              className="text-[clamp(2.75rem,1rem+3.9vw,6rem)] font-extrabold leading-[0.95] tracking-[-0.04em] [@media(min-width:1200px)_and_(max-height:820px)]:text-[clamp(2.75rem,0.5rem+4vw,4.5rem)]"
            >
              <span className="text-gradient">{lead}.</span>{" "}
              <br />
              {rest.join(". ")}
            </h2>
            <p className="mt-5 max-w-[30rem] text-pretty text-[1.125rem] leading-[1.55] text-white/72 lg:text-[1.1875rem] [@media(min-width:1200px)_and_(max-height:820px)]:mt-4 [@media(min-width:1200px)_and_(max-height:820px)]:text-[1.0625rem] [@media(min-width:1200px)_and_(max-height:820px)]:leading-[1.5]">{c.lede}</p>

            <ol data-rail className="mt-12 lg:mt-10 [@media(min-width:1200px)_and_(max-height:820px)]:mt-6">
              {c.steps.map((step, i) => (
                <li key={step.n} data-i={i} className="hiw-step mt-14 first:mt-0">
                  <div className="hiw-text relative pl-14 [@media(min-width:1200px)_and_(max-height:820px)]:pb-4!">
                    {/* rail segment: fills with scroll while this step is active */}
                    <span aria-hidden className="hiw-rail absolute bottom-0 left-[15px] top-[38px] w-0.5 rounded-full bg-white/10">
                      <span
                        className="hiw-fill absolute inset-0 origin-top rounded-full bg-[linear-gradient(180deg,#0ad2ee,#1586d2)] shadow-[0_0_10px_rgb(10_210_238/0.6)]"
                        style={{ "--i": i } as CSSProperties}
                      />
                    </span>
                    <span aria-hidden className="absolute left-0 top-0 grid size-[31px] place-items-center">
                      <span className="hiw-num absolute inset-0 rounded-full border border-white/25" />
                      <span className="hiw-num-on absolute inset-0 rounded-full border border-cyan bg-cyan/10 shadow-[0_0_18px_-2px_rgb(10_210_238/0.6)]" />
                      <span className="hiw-num relative text-[0.875rem] font-semibold tabular-nums text-white">{step.n}</span>
                    </span>
                    <h3 className="hiw-t text-[1.5rem] font-semibold leading-[31px] tracking-[-0.02em] lg:text-[1.625rem]">{step.title}</h3>
                    <p className="hiw-d mt-2 max-w-[34rem] text-pretty text-[1.0625rem] leading-[1.6] text-white/72 [@media(min-width:1200px)_and_(max-height:820px)]:text-[0.9375rem] [@media(min-width:1200px)_and_(max-height:820px)]:leading-[1.5]">
                      {step.body}
                    </p>
                    <p className="sr-only">{step.description}</p>
                  </div>
                  <HowShot i={i} />
                </li>
              ))}
            </ol>
          </div>
          <HowFrame />
          <HowPhone />
        </div>
      </HowScroll>
    </section>
  );
}
