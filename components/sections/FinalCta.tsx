import { finalCta } from "@/content/sections";
import { Button } from "@/components/ui/Button";
import { ArrowRight } from "./parts/Icons";
import { Eyebrow, ri } from "./parts/SectionHeader";

export function FinalCta() {
  const c = finalCta;
  return (
    <section
      id="final-cta"
      data-header="dark"
      aria-labelledby="final-cta-title"
      className="relative isolate overflow-hidden bg-navy py-28 text-white sm:py-36 lg:py-44"
    >
      {/* brand gradient glow + horizon line */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-[58%] h-[44rem] w-[80rem] max-w-[200vw] -translate-x-1/2 rounded-[50%] bg-[radial-gradient(closest-side,rgb(10_210_238/0.30),rgb(21_134_210/0.18)_45%,transparent_75%)] blur-2xl" />
        <div className="absolute left-1/2 top-[62%] h-[20rem] w-[36rem] -translate-x-[10%] rounded-[50%] bg-[radial-gradient(closest-side,rgb(249_125_91/0.16),transparent)] blur-2xl" />
        <div className="absolute inset-x-0 top-[88%] h-px bg-gradient-to-r from-transparent via-white/25 to-transparent" />
        <div className="absolute inset-0 [background-image:linear-gradient(rgb(255_255_255/0.04)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255/0.04)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(60%_50%_at_50%_40%,black,transparent)]" />
      </div>

      <div className="container-x text-center">
        <div data-reveal>
          <Eyebrow tone="dark">{c.eyebrow}</Eyebrow>
        </div>
        <h2
          id="final-cta-title"
          data-reveal
          style={ri(1)}
          className="mx-auto mt-5 max-w-[14ch] text-balance text-display font-extrabold tracking-display text-white"
        >
          {c.title}
        </h2>
        <p data-reveal style={ri(2)} className="mx-auto mt-6 max-w-[36rem] text-pretty text-lede text-white/75">
          {c.body}
        </p>
        <div
          data-reveal
          style={ri(3)}
          className="mx-auto mt-10 flex max-w-[26rem] flex-col gap-3 sm:max-w-none sm:flex-row sm:justify-center"
        >
          <Button href={c.primary.href} variant="light" size="lg" trackAs="final-band" className="w-full sm:w-auto">
            {c.primary.label}
            <ArrowRight className="size-4" />
          </Button>
          <Button href={c.secondary.href} variant="ghost-dark" size="lg" trackAs="final-band" className="w-full sm:w-auto">
            {c.secondary.label}
          </Button>
        </div>
        <p data-reveal style={ri(4)} className="mt-8 font-mono text-[0.75rem] text-white/60">
          {c.trust}
        </p>
      </div>
    </section>
  );
}
