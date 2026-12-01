import { handles } from "@/content/sections";
import { SectionHeader, ri } from "./parts/SectionHeader";

/** Accent per phase: win the order (cyan) → ship it (blue) → get paid (coral). */
function phase(i: number) {
  return i < 3 ? "bg-cyan" : i < 7 ? "bg-blue" : "bg-coral";
}

export function Handles() {
  const c = handles;
  const n = c.stages.length;
  return (
    <section
      id="handles"
      data-header="dark"
      aria-labelledby="handles-title"
      className="relative overflow-hidden bg-navy-deep py-24 text-white sm:py-32 lg:py-40"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 [background-image:linear-gradient(rgb(255_255_255/0.035)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255/0.035)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(70%_60%_at_50%_30%,black,transparent)]"
      />
      <div aria-hidden className="pointer-events-none absolute -top-40 left-1/2 h-[32rem] w-[60rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(10_210_238/0.16),transparent)]" />

      <div className="container-x relative">
        <SectionHeader id="handles-title" tone="dark" eyebrow={c.eyebrow} title={c.title} lede={c.lede} />

        {/* Flow rail (desktop): the nine stages in order on one line. Decorative; the tiles below carry the content. */}
        <div aria-hidden data-reveal style={ri(3)} className="relative mt-16 hidden md:block">
          <div className="absolute left-[calc(100%/18)] right-[calc(100%/18)] top-[5px] h-px bg-gradient-to-r from-cyan via-blue to-coral opacity-70" />
          <ol className="relative grid" style={{ gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))` }}>
            {c.stages.map((s, i) => (
              <li key={s.name} className="flex flex-col items-center gap-3 text-center">
                <span className={`size-[11px] rounded-full ring-4 ring-navy-deep ${phase(i)}`} />
                <span className="font-mono text-[0.6875rem] uppercase tracking-[0.12em] text-white/70">{s.name}</span>
              </li>
            ))}
          </ol>
        </div>

        <ol className="mt-12 grid gap-3 sm:grid-cols-2 md:mt-14 lg:grid-cols-3 lg:gap-4">
          {c.stages.map((s, i) => (
            <li
              key={s.name}
              data-reveal
              style={ri((i % 3) + 1)}
              className="group relative flex flex-col rounded-card border border-white/10 bg-white/[0.035] p-6 transition-colors duration-300 hover:border-white/20 hover:bg-white/[0.06] max-sm:p-5 sm:p-7"
            >
              <div className="flex items-center gap-3">
                <span className={`size-2 rounded-full ${phase(i)}`} aria-hidden />
                <span className="font-mono text-[0.75rem] text-white/60">
                  {String(i + 1).padStart(2, "0")}
                  <span className="sr-only"> of {n}</span>
                </span>
                {i < n - 1 && (
                  <span aria-hidden className="ml-auto hidden font-mono text-[0.75rem] text-white/40 sm:inline transition-transform duration-300 group-hover:translate-x-0.5">
                    →
                  </span>
                )}
              </div>
              <h3 className="mt-3 text-[1.25rem] sm:mt-5 sm:text-[1.375rem] font-semibold tracking-[-0.02em] text-white">{s.name}</h3>
              <ul className="mt-4 flex flex-wrap gap-1.5 sm:block sm:space-y-2">
                {s.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-white/12 bg-white/[0.04] px-2.5 py-1 text-[0.8125rem] leading-snug text-white/80 sm:flex sm:items-start sm:gap-2.5 sm:rounded-none sm:border-0 sm:bg-transparent sm:p-0 sm:text-[0.9375rem] sm:text-white/75"
                  >
                    <span aria-hidden className="mt-[0.55rem] hidden h-px w-3 shrink-0 bg-white/35 sm:block" />
                    {item}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
