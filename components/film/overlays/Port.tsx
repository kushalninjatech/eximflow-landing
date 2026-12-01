import { port as c } from "@/content/film";
import { formatDays, formatHms } from "@/lib/film/timeline";
import { Dot, Ov, Scrim, gutterR, h2Class, scrim } from "./parts";

/** Shot 3 · Out to the port — every cut-off on a live clock. */
export function Port() {
  const t = c.countdowns.tick;
  return (
    <>
      <Scrim in={0.15} out={0.93} gradient={scrim("to left", 0.7, 36, 0.3, 64)} />

      <div
        className={`absolute ${gutterR} top-1/2 flex w-[min(36vw,520px)] -translate-y-1/2 flex-col phone:inset-x-4 phone:top-[calc(var(--header-h)+3svh)] phone:bottom-[max(1rem,3svh)] phone:w-auto phone:translate-y-0`}
      >
        <Ov in={c.h2.in} out={c.h2.out}>
          <h2 className={h2Class}>{c.h2.text}</h2>
        </Ov>

        <ul className="mt-7 grid grid-cols-2 gap-2.5 phone:mt-auto" aria-label="Cut-offs for EXP-0418">
          {c.countdowns.items.map((item, i) => (
            <Ov key={item.label} as="li" in={c.countdowns.in + i * 0.03} out={c.countdowns.out} fx="pop">
              <div
                data-urgent={"start" in item ? String(item.start < 24 * 3600) : undefined}
                className="ov-glass flex h-full flex-col gap-0.5 rounded-panel px-3.5 py-2.5 transition-[border-color,box-shadow] duration-300"
              >
                <span className="font-mono text-[0.68rem] uppercase tracking-wider opacity-70">{item.label}</span>
                {"start" in item ? (
                  <span
                    data-countdown=""
                    data-start={item.start}
                    data-elapsed={t.elapsed}
                    data-tin={t.in}
                    data-tout={t.out}
                    data-days={"days" in item ? "true" : "false"}
                    className="font-mono text-[1.15rem] font-medium tabular-nums tracking-tight"
                  >
                    {"days" in item ? formatDays(item.start) : formatHms(item.start)}
                  </span>
                ) : (
                  <span className="flex items-center gap-2 font-mono text-[1.15rem] font-medium">
                    <Dot tone="amber" /> {item.status}
                  </span>
                )}
              </div>
            </Ov>
          ))}
        </ul>

        <Ov in={c.reminder.in} out={c.reminder.out} fx="pop" className="mt-2.5">
          <div className="ov-glass flex items-center gap-3 rounded-card px-4 py-3">
            <span className="grid size-8 shrink-0 place-items-center rounded-full bg-[#34d399]/15 text-[#34d399]" aria-hidden>
              <svg width="14" height="14" viewBox="0 0 16 16">
                <path d="M3 8.5l3.2 3L13 4.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <div className="min-w-0">
              <p className="text-[0.95rem] font-medium">{c.reminder.text}</p>
              <p className="font-mono text-[0.72rem] opacity-70">{c.reminder.meta}</p>
            </div>
          </div>
        </Ov>
      </div>
    </>
  );
}
