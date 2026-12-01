import { clouds as c } from "@/content/film";
import { Dot, GlassChip, Ov, Scrim, gutter, h2Class, scrim } from "./parts";

/** Shot 5 · Through the clouds — paid, and every incentive claimed. Text tone follows frame luminance. */
export function Clouds() {
  const n = c.realisation.steps.length;
  return (
    <>
      <Scrim in={0.05} out={0.97} gradient={scrim("to right", 0.62, 36, 0.25, 64)} />

      <div
        className={`absolute ${gutter} top-1/2 w-[min(44vw,620px)] -translate-y-[60%] phone:top-[calc(var(--header-h)+3svh)] phone:w-[calc(100%-2rem)] phone:translate-y-0`}
      >
        <Ov in={c.h2.in} out={c.h2.out}>
          <h2 className={h2Class}>{c.h2.text}</h2>
        </Ov>
        <ul className="mt-7 flex flex-wrap gap-2.5" aria-label="Payments and incentives">
          {c.chips.items.map((chip, i) => (
            <Ov key={chip.text} as="li" in={c.chips.in + i * 0.035} out={c.chips.out} fx="pop">
              <GlassChip>
                <Dot tone={chip.tone as "coral" | "green" | "cyan"} />
                {chip.text}
              </GlassChip>
            </Ov>
          ))}
        </ul>
      </div>

      {/* Realisation bar */}
      <Ov
        in={c.realisation.in}
        out={c.realisation.out}
        className="absolute bottom-[max(2rem,8vh)] left-1/2 w-[min(720px,calc(100%-2rem))] -translate-x-1/2 phone:bottom-[max(1rem,3svh)]"
      >
        <div
          data-prog=""
          data-prog-in={c.realisation.fill.in}
          data-prog-out={c.realisation.fill.out}
          className="ov-glass rounded-card px-5 pb-3.5 pt-3"
          style={{ "--prog": 0 } as React.CSSProperties}
        >
          <div className="mb-3 flex items-center justify-between font-mono text-[0.7rem] uppercase tracking-wider opacity-75">
            <span>Realisation · INV/26-27/0371</span>
            <span>USD 48,200</span>
          </div>
          <div className="relative mx-1.5 h-[3px] rounded-full bg-current/15">
            <div className="absolute inset-y-0 left-0 w-full origin-left rounded-full bg-gradient-to-r from-cyan via-blue to-coral" style={{ transform: "scaleX(var(--prog))" }} />
          </div>
          <ol className="relative -mt-[8px] flex justify-between">
            {c.realisation.steps.map((s, i) => (
              <li key={s} data-at={(i / (n - 1)).toFixed(3)} data-lit="false" className="flex flex-col items-center gap-2 first:items-start last:items-end">
                <span className="step-dot block size-3.5 rounded-full border-2 border-current/40 bg-navy-deep" aria-hidden />
                <span className="font-mono text-[0.72rem] whitespace-nowrap">{s}</span>
              </li>
            ))}
          </ol>
        </div>
      </Ov>
    </>
  );
}
