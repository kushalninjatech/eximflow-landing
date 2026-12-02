import { Button } from "@/components/ui/Button";
import { sunrise as c } from "@/content/film";
import { cta } from "@/content/site";
import { GlassChip, Ov, Scrim, scrim } from "./parts";

/** Shot 1 · Sunrise at sea — the hero. */
export function Sunrise() {
  return (
    <>
      <Scrim in={0} out={0.36} gradient={scrim("to bottom", 0.8, 58, 0.5, 88)} phone={scrim("to bottom", 0.88, 56, 0.8, 94)} />

      <div className="absolute inset-x-0 top-[calc(var(--header-h)+clamp(1.5rem,7vh,5.5rem))] px-4 phone:top-[calc(var(--header-h)+3svh)] short:top-[calc(var(--header-h)+0.5rem)]">
        <div className="mx-auto flex max-w-[1240px] flex-col items-center text-center phone:items-start phone:text-left">
          <Ov in={c.eyebrow.in} out={c.eyebrow.out} fx="blur">
            {/* Category badge: readable sentence case on a solid pill (it sits over bright sky). */}
            <p className="hero-fade inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-navy-ink/60 py-1.5 pl-2 pr-4 text-[0.9375rem] font-medium leading-none text-white shadow-[0_8px_30px_-12px_rgb(0_0_0/0.6)] [--d:60ms] phone:text-[0.8125rem]">
              <span aria-hidden className="size-2.5 rounded-full bg-[linear-gradient(135deg,#12c8e6,#1586d2_55%,#f97d5b)] shadow-[0_0_10px_rgb(18_200_230/0.6)]" />
              {c.eyebrow.text}
            </p>
          </Ov>
          <Ov in={c.h1.in} out={c.h1.out} fx="blur" className="mt-4 short:mt-2">
            <h1 className="ov-text-shadow text-balance text-[clamp(2.5rem,0.8rem+5.2vw,6rem)] font-extrabold leading-[0.98] tracking-display phone:text-[clamp(2.4rem,10.5vw,3.4rem)] short:text-[clamp(1.9rem,1rem+3vw,2.8rem)]">
              {c.h1.words.map((w, i) => (
                <span key={w} className="hero-word" style={{ "--i": i } as React.CSSProperties}>
                  {w}
                  {i < c.h1.words.length - 1 ? " " : ""}
                  {i === c.h1.breakAfter && <br className="phone:hidden" />}
                </span>
              ))}
            </h1>
          </Ov>
          <Ov in={c.sub.in} out={c.sub.out} fx="blur" className="mt-6 max-w-[720px] short:mt-2">
            <p className="ov-text-shadow hero-fade text-[clamp(1.0625rem,0.95rem+0.4vw,1.3125rem)] leading-relaxed text-[var(--ov-muted)] [--d:320ms] short:text-base short:leading-snug">
              {c.sub.text}
            </p>
          </Ov>
          <Ov in={c.ctas.in} out={c.ctas.out} fx="blur" className="mt-7 w-full phone:mt-6 short:mt-3">
            <div className="hero-fade flex flex-wrap items-center justify-center gap-3 [--d:440ms] phone:flex-col phone:items-stretch">
              <Button href={cta.primary.href} variant="light" size="lg" trackAs="hero">
                {cta.primary.label}
              </Button>
              <Button href={cta.secondary.href} variant="ghost-dark" size="lg" trackAs="hero" className="bg-navy-ink/30">
                {cta.secondary.label}
              </Button>
            </div>
          </Ov>
          <Ov in={c.trust.in} out={c.trust.out} fx="blur" className="mt-5 short:hidden">
            <p className="hero-fade flex items-center gap-2 text-sm text-[var(--ov-muted)] [--d:560ms]">
              <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden className="shrink-0 text-cyan">
                <path d="M8 1l5.5 2v4.6c0 3.3-2.3 6-5.5 7.4C4.8 13.6 2.5 10.9 2.5 7.6V3L8 1z" fill="none" stroke="currentColor" strokeWidth="1.4" />
                <path d="M5.5 8l1.8 1.8L10.8 6" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
              </svg>
              {c.trust.text}
            </p>
          </Ov>
        </div>
      </div>

      {/* Scroll hint */}
      <Ov in={c.scrollHint.in} out={0.03} fx="fade" dur={0.02} className="absolute bottom-[max(1.5rem,4svh)] left-1/2 short:hidden">
        <div aria-hidden className="hero-fade flex -translate-x-1/2 flex-col items-center gap-2 [--d:900ms]">
          <span className="font-mono text-[0.68rem] uppercase tracking-[0.2em] text-white/70">{c.scrollHint.text}</span>
          <span className="h-10 w-px overflow-hidden bg-white/20">
            <span className="scroll-hint-line block h-full w-full bg-white" />
          </span>
        </div>
      </Ov>

      {/* Chip pinned to the EximFlow container as it fills the frame. */}
      <Ov in={c.containerChip.in} out={c.containerChip.out} fx="pop" anchor offset="0,-0.11" className="absolute left-0 top-0">
        <div className="-translate-x-1/2 -translate-y-full">
          <GlassChip className="px-3 py-2 text-[0.8rem] shadow-[0_12px_40px_-12px_rgb(10_210_238/0.5)]">
            <span className="size-1.5 rounded-full bg-cyan shadow-[0_0_8px_rgb(10_210_238/0.9)]" aria-hidden />
            <span className="font-semibold">{c.containerChip.code}</span>
            <span className="opacity-60">·</span>
            <span>{c.containerChip.party}</span>
            <span className="opacity-60 phone:hidden">·</span>
            <span className="text-cyan phone:hidden">{c.containerChip.lane}</span>
          </GlassChip>
          <span aria-hidden className="mx-auto block h-5 w-px bg-gradient-to-b from-white/70 to-transparent" />
        </div>
      </Ov>
    </>
  );
}
