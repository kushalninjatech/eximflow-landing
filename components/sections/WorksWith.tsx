import { worksWith } from "@/content/sections";
import { Chat, Grid, Ledger, Mail } from "./parts/Icons";
import { SectionHeader, ri } from "./parts/SectionHeader";

/** Generic category glyphs: no third-party logos are reproduced. */
const icons = { mail: Mail, chat: Chat, ledger: Ledger, sheet: Grid } as const;

export function WorksWith() {
  const c = worksWith;
  return (
    <section id="integrations" data-header="light" aria-labelledby="works-title" className="relative bg-paper py-24 sm:py-32 lg:py-40">
      <div className="container-x">
        <SectionHeader id="works-title" eyebrow={c.eyebrow} title={c.title} lede={c.lede} />

        <ul className="mt-14 grid grid-cols-1 gap-2.5 sm:mt-16 sm:grid-cols-2 sm:gap-3 md:grid-cols-3 lg:grid-cols-5">
          {c.tools.map((t, i) => {
            const Icon = icons[t.icon];
            return (
            <li
              key={t.name}
              data-reveal
              style={ri(i + 1)}
              className={`group flex items-center gap-4 rounded-card border border-ink/[0.07] bg-white p-5 shadow-[0_1px_2px_rgb(15_21_32/0.04)] transition-[box-shadow,transform] duration-300 ease-out-expo hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-24px_rgb(15_21_32/0.35)] max-sm:py-4 sm:flex-col sm:items-start sm:gap-0 sm:p-6 ${
                i === c.tools.length - 1 ? "sm:max-md:col-span-2" : ""
              }`}
            >
              <span
                aria-hidden
                className="grid size-11 shrink-0 place-items-center rounded-panel bg-gradient-to-br from-navy to-navy-ink text-cyan shadow-[inset_0_1px_0_rgb(255_255_255/0.12)]"
              >
                <Icon className="size-5" />
              </span>
              <div className="min-w-0">
                <h3 className="text-[1.0625rem] font-semibold tracking-[-0.02em] text-ink sm:mt-6 sm:text-[1.125rem]">{t.name}</h3>
                <p className="mt-0.5 text-[0.875rem] leading-snug text-muted sm:mt-1.5 sm:text-[0.9375rem]">{t.detail}</p>
              </div>
            </li>
            );
          })}
        </ul>

        <div
          data-reveal
          style={ri(2)}
          className="mt-3 grid gap-8 rounded-card border border-ink/[0.07] bg-white p-6 sm:p-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-12 lg:p-10"
        >
          <div>
            <h3 className="text-balance text-[1.5rem] font-bold leading-tight tracking-[-0.03em] text-ink sm:text-[1.75rem]">
              {c.partnersTitle}
            </h3>
            <p className="mt-3 max-w-[30rem] text-pretty text-[1rem] leading-relaxed text-muted">{c.partnersBody}</p>
          </div>
          <div className="space-y-6">
            {c.partnerGroups.map((g) => (
              <div key={g.label}>
                <p className="font-mono text-[0.6875rem] font-medium uppercase tracking-[0.16em] text-[#0a6b7a]">{g.label}</p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {g.names.map((name) => (
                    <li
                      key={name}
                      className="rounded-full border border-ink/10 bg-paper px-3.5 py-1.5 text-[0.9375rem] font-medium tracking-[-0.01em] text-ink"
                    >
                      {name}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <p className="mt-6 max-w-[48rem] text-[0.8125rem] leading-relaxed text-muted">{c.note}</p>
      </div>
    </section>
  );
}
