import { documents as c } from "@/content/film";
import { Dot, GlassChip, Ov, Scrim, gutter, gutterR, h2Class, scrim } from "./parts";

/** Shot 2 · Into the container — reads and builds documents. */
export function Documents() {
  return (
    <>
      <Scrim in={0.1} out={0.97} gradient={scrim("to right", 0.62, 30, 0.25, 58)} />

      {/* Headline swap: both live in the same grid cell. */}
      <div
        className={`absolute ${gutter} top-1/2 grid w-[min(42vw,600px)] -translate-y-1/2 phone:top-[calc(var(--header-h)+3svh)] phone:w-[calc(100%-2rem)] phone:translate-y-0`}
      >
        <Ov in={c.h2a.in} out={c.h2a.out} className="[grid-area:1/1]">
          <h2 className={h2Class}>{c.h2a.text}</h2>
        </Ov>
        <Ov in={c.h2b.in} out={c.h2b.out} className="[grid-area:1/1]">
          <p className={h2Class} role="heading" aria-level={2}>
            <span data-scramble data-text={c.h2b.text}>
              {c.h2b.text}
            </span>
          </p>
        </Ov>
      </div>

      {/* Labels beside the floating sheets */}
      <ul
        className={`absolute ${gutterR} top-[22%] flex flex-col items-end gap-2.5 phone:inset-x-4 phone:top-auto phone:bottom-[calc(13rem+4svh)] phone:flex-row phone:flex-wrap phone:items-start phone:justify-start`}
        aria-label="Documents read"
      >
        {c.sheets.items.map((s, i) => (
          <Ov key={s.label} as="li" in={c.sheets.in + i * 0.035} out={c.sheets.out} fx="pop">
            <GlassChip>
              <Dot tone={s.status as "green" | "coral" | "cyan"} />
              {s.label}
            </GlassChip>
          </Ov>
        ))}
      </ul>

      {/* Evidence + finding cards */}
      <div className={`absolute ${gutterR} bottom-[max(2rem,9vh)] flex w-[min(400px,34vw)] flex-col gap-3 phone:inset-x-4 phone:bottom-[max(1rem,3svh)] phone:w-auto`}>
        <Ov in={c.evidence.in} out={c.evidence.out} fx="pop">
          <div className="ov-glass rounded-card p-4">
            <div className="flex items-center justify-between font-mono text-[0.7rem] uppercase tracking-wider opacity-70">
              <span>Field · {c.evidence.field}</span>
              <span>{c.evidence.source}</span>
            </div>
            <div className="mt-2 flex items-center justify-between gap-3">
              <span className="rounded-md border border-cyan/60 bg-cyan/10 px-2 py-1 font-mono text-[0.95rem] font-medium">
                {c.evidence.value}
              </span>
              <span className="font-mono text-sm text-[#34d399]">{c.evidence.confidence}</span>
            </div>
          </div>
        </Ov>
        <Ov in={c.finding.in} out={c.finding.out} fx="pop">
          <div className="ov-glass rounded-card border-coral/80! p-4 shadow-[0_0_0_1px_rgb(249_125_91/0.25),0_18px_50px_-20px_rgb(249_125_91/0.5)]!">
            <div className="flex items-center gap-2 font-mono text-[0.7rem] uppercase tracking-wider text-[#ffb39e]">
              <Dot tone="coral" /> Finding · {c.finding.doc}
            </div>
            <p className="mt-1.5 text-[0.95rem] font-medium">{c.finding.text}</p>
          </div>
        </Ov>
      </div>
    </>
  );
}
