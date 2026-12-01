import { sail as c } from "@/content/film";
import { GlassChip, Ov, Scrim, gutter, gutterR, h2Class, scrim } from "./parts";

/** Shot 4 · Top-down sail — tracked port to port. */
export function Sail() {
  const n = c.route.events.length;
  return (
    <>
      <Scrim in={0.08} out={0.97} gradient={scrim("160deg", 0.6, 30, 0.15, 60)} />

      <div className={`absolute ${gutter} top-[calc(var(--header-h)+clamp(2rem,10vh,7rem))] w-[min(40vw,560px)] phone:top-[calc(var(--header-h)+3svh)] phone:w-[calc(100%-2rem)]`}>
        <Ov in={c.h2.in} out={c.h2.out}>
          <h2 className={h2Class}>{c.h2.text}</h2>
        </Ov>
      </div>

      {/* Pin that follows the ship (tracked per frame in the manifest). */}
      <Ov in={c.pin.in} out={c.pin.out} fx="pop" anchor className="absolute left-0 top-0">
        <div className="flex -translate-y-1/2 items-center">
          <span className="relative -ml-2 grid size-4 place-items-center" aria-hidden>
            <span className="pulse-ring absolute inset-0 rounded-full bg-cyan/60" />
            <span className="relative size-2.5 rounded-full bg-cyan ring-2 ring-white" />
          </span>
          <span aria-hidden className="h-px w-[clamp(1.5rem,4vw,3.5rem)] bg-white/70" />
          <GlassChip className="flex-col items-start! gap-0.5! px-3! py-2!">
            <span className="text-[0.8rem] font-semibold">{c.pin.vessel}</span>
            <span className="text-[0.72rem] text-cyan">{c.pin.eta}</span>
          </GlassChip>
        </div>
      </Ov>

      {/* Route line with milestone events */}
      <Ov
        in={c.route.in}
        out={c.route.out}
        className={`absolute ${gutter} bottom-[max(2rem,9vh)] w-[min(560px,46vw)] phone:bottom-[calc(7.5rem+3svh)] phone:w-[calc(100%-2rem)]`}
      >
        <div data-prog="" data-prog-in={c.route.in} data-prog-out={c.route.in + 0.25} className="ov-glass rounded-card px-4 pb-3 pt-4" style={{ "--prog": 0 } as React.CSSProperties}>
          <div className="relative mx-2 h-px bg-white/25">
            <div className="absolute inset-y-0 left-0 w-full origin-left bg-gradient-to-r from-cyan to-blue" style={{ transform: "scaleX(var(--prog))" }} />
          </div>
          <ol className="relative -mt-[7px] flex justify-between" aria-label="Shipment milestones">
            {c.route.events.map((e, i) => (
              <li key={e} data-at={(i / (n - 1)).toFixed(3)} data-lit="false" className="flex flex-col items-center gap-2 first:items-start last:items-end">
                <span className="step-dot block size-3.5 rounded-full border-2 border-white/40 bg-navy-deep" aria-hidden />
                <span className="font-mono text-[0.72rem] whitespace-nowrap">{e}</span>
              </li>
            ))}
          </ol>
        </div>
      </Ov>

      {/* Alert */}
      <div className={`absolute ${gutterR} bottom-[max(2rem,9vh)] w-[min(360px,30vw)] phone:inset-x-4 phone:bottom-[max(1rem,3svh)] phone:w-auto`}>
        <Ov in={c.alert.in} out={c.alert.out} fx="pop">
          <div className="ov-glass rounded-card border-[#fbbf24]/60! p-4">
            <div className="flex items-center gap-2 font-mono text-[0.7rem] uppercase tracking-wider text-[#fcd34d]">
              <span className="size-1.5 rounded-full bg-[#fbbf24]" aria-hidden /> Alert · EXP-0418
            </div>
            <p className="mt-1.5 text-[0.95rem] font-medium">{c.alert.text}</p>
            <p className="font-mono text-[0.75rem] opacity-70">{c.alert.meta}</p>
          </div>
        </Ov>
      </div>
    </>
  );
}
