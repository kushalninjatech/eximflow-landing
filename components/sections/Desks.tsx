import { desks, levelNames, sampleNote, type Level } from "@/content/ai";
import { Lock } from "./parts/Icons";
import { Kicker, displaySm } from "./lower/Type";
import { AiMark } from "./ai/AiMark";
import { AutonomyWindow } from "./ai/Autonomy";
import { Frame } from "./ai/Frame";

/** "A. B." → ["A.", "B."], so two-sentence headlines break at the sentence. */
const sentences = (t: string) => t.split(/(?<=\.)\s+/);

/** The level as a dark-native chip (same shapes as the app's, on navy). */
function DarkLevel({ level }: { level: Level }) {
  if (level === "act_then_tell")
    return (
      <span className="inline-flex rounded-full bg-[linear-gradient(90deg,var(--color-cyan),var(--color-blue)_55%,var(--color-coral))] p-px">
        <span className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-navy-ink py-1 pe-3 ps-1.5 text-[0.9375rem] font-medium text-white">
          <AiMark size={16} />
          {levelNames[level]}
        </span>
      </span>
    );
  const unsure = level === "ask_if_unsure";
  return (
    <span
      className={`inline-flex items-center gap-2 whitespace-nowrap rounded-full border px-3 py-1 text-[0.9375rem] font-medium ${
        unsure ? "border-cyan/40 bg-cyan/[0.08] text-white" : "border-white/20 text-white"
      }`}
    >
      <span aria-hidden className={`size-1.5 rounded-full ${unsure ? "bg-cyan" : "bg-white/50"}`} />
      {levelNames[level]}
    </span>
  );
}

/**
 * Desks that draft, people who decide. The four desks, compact; the three modes as one line of steps
 * (Off → Shadow mode → On); the autonomy levels beside a hard "Never automatic" box (the limits, stated
 * plainly); and one strong visual: a rendition of the app's Autonomy page.
 */
export function DesksSection() {
  const c = desks;
  return (
    <section id="desks" data-header="dark" aria-labelledby="desks-title" className="relative bg-navy-ink pb-20 pt-8 text-white lg:pt-10">
      <div className="container-x">
        <header className="border-t border-white/10 pt-12 sm:pt-14">
          <Kicker>{c.kicker}</Kicker>
          <div className="mt-6 grid gap-x-16 gap-y-6 lg:grid-cols-12 lg:items-end">
            <h2 id="desks-title" className={`${displaySm} lg:col-span-7`}>
              {sentences(c.title).map((t) => (
                <span key={t} className="block">
                  {t}
                </span>
              ))}
            </h2>
            <p className="text-pretty text-[1.0625rem] leading-[1.6] text-white/72 sm:text-[1.125rem] lg:col-span-5 lg:pb-1">{c.lede}</p>
          </div>
        </header>

        {/* The desks */}
        <ul aria-label={c.rosterLabel} className="mt-8 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-4">
          {c.roster.map((d) => (
            <li key={d.name} className="border-t border-white/10 py-5">
              <h3 className="flex items-center gap-2.5 text-[1.25rem] font-bold leading-tight tracking-[-0.03em]">
                <AiMark size={20} />
                {d.name}
              </h3>
              <p className="mt-2 text-pretty text-[1rem] leading-[1.55] text-white/72">{d.purpose}</p>
            </li>
          ))}
        </ul>

        {/* Modes: one line of three steps */}
        <div className="mt-5 rounded-[16px] border border-white/10 bg-navy-deep/70 px-5 py-4 sm:px-6">
          <p className="text-[1.0625rem] font-semibold leading-snug">{c.modesTitle}</p>
          <ol aria-label={c.modesLabel} className="mt-3 grid gap-3 sm:grid-cols-3 sm:gap-6">
            {c.modes.map((m, i) => (
              <li key={m.name} className="relative flex gap-3">
                <span
                  aria-hidden
                  className={`mt-[0.45rem] size-[9px] shrink-0 rounded-full ${
                    i === 0 ? "bg-white/40" : i === 1 ? "bg-white" : "bg-cyan shadow-[0_0_10px_rgb(10_210_238/0.8)]"
                  }`}
                />
                <p className="text-[0.9375rem] leading-[1.5] text-white/72">
                  <span className="font-semibold text-white">{m.name}.</span> {m.body}
                </p>
              </li>
            ))}
          </ol>
        </div>

        {/* Autonomy and its limits */}
        <div className="mt-10 grid gap-x-14 gap-y-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <h3 className="text-[clamp(1.75rem,1.2rem+1.6vw,2.375rem)] font-extrabold leading-[1.03] tracking-[-0.04em]">
              {sentences(c.autonomy.title).map((t) => (
                <span key={t} className="block">
                  {t}
                </span>
              ))}
            </h3>
            <p className="mt-3 text-pretty text-[1rem] leading-[1.6] text-white/72">{c.autonomy.body}</p>
            <ul aria-label={c.autonomy.levelsLabel} className="mt-5 space-y-2.5">
              {c.autonomy.levels.map((l) => (
                <li key={l.id} className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                  <DarkLevel level={l.id} />
                  <span className="text-[0.9375rem] leading-[1.5] text-white/72">{l.body}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-[20px] border border-white/15 bg-navy-deep p-6 shadow-[inset_0_1px_0_rgb(255_255_255/0.06)] sm:p-7 lg:col-span-7">
            <div className="flex items-start gap-4">
              <span aria-hidden className="grid size-11 shrink-0 place-items-center rounded-[11px] bg-white text-navy-ink">
                <Lock className="size-5" strokeWidth={1.8} />
              </span>
              <div>
                <h3 className="text-[1.625rem] font-bold leading-[1.1] tracking-[-0.035em] sm:text-[2rem]">{c.never.title}</h3>
                <p className="mt-1 text-[1rem] leading-[1.5] text-white/72">{c.never.hint}</p>
              </div>
            </div>
            <ul className="mt-5 grid gap-x-8 border-t border-white/10 sm:grid-cols-2">
              {c.never.items.map((item) => (
                <li key={item} className="flex items-start gap-3 border-b border-white/10 py-2 text-[0.9875rem] font-medium leading-snug text-white">
                  <Lock className="mt-[0.2rem] size-4 shrink-0 text-white/60" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <Frame className="mt-8" url={c.matrix.url} note={sampleNote} label={c.matrix.figureLabel}>
          <AutonomyWindow />
        </Frame>
      </div>
    </section>
  );
}
