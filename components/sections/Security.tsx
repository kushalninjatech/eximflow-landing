import Link from "next/link";
import { security } from "@/content/sections";
import { Chip } from "@/components/ui/Chip";
import { ArrowRight, EyeOff, Ledger, Lock, Shield } from "./parts/Icons";
import { SectionHeader, ri } from "./parts/SectionHeader";

const icons = [Shield, Lock, EyeOff, Ledger];

export function SecuritySection() {
  const c = security;
  return (
    <section
      id="security"
      data-header="dark"
      aria-labelledby="security-title"
      className="relative overflow-hidden bg-navy-ink py-24 text-white sm:py-32 lg:py-40"
    >
      <div aria-hidden className="pointer-events-none absolute -right-40 top-10 h-[36rem] w-[36rem] rounded-full bg-[radial-gradient(closest-side,rgb(21_134_210/0.22),transparent)]" />
      <div aria-hidden className="pointer-events-none absolute -left-32 bottom-0 h-[28rem] w-[28rem] rounded-full bg-[radial-gradient(closest-side,rgb(10_210_238/0.10),transparent)]" />

      <div className="container-x relative">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader id="security-title" tone="dark" eyebrow={c.eyebrow} title={c.title} lede={c.lede} />
          <div data-reveal style={ri(3)} className="shrink-0">
            <Link
              href={c.link.href}
              className="group inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-[0.9375rem] font-medium text-white transition-colors hover:border-white/40 hover:bg-white/5"
            >
              {c.link.label}
              <ArrowRight className="size-4 transition-transform duration-300 ease-out-expo group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>

        <div className="mt-14 grid gap-4 sm:mt-16 lg:grid-cols-12">
          <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
            {c.promises.map((p, i) => {
              const Icon = icons[i];
              return (
                <li
                  key={p.title}
                  data-reveal
                  style={ri(i + 1)}
                  className="flex flex-col rounded-card border border-white/10 bg-white/[0.04] p-6 sm:p-7"
                >
                  <span className="grid size-11 place-items-center rounded-panel border border-cyan/25 bg-cyan/10 text-cyan">
                    <Icon className="size-5" />
                  </span>
                  <h3 className="mt-6 text-balance text-[1.25rem] font-semibold leading-snug tracking-[-0.02em] text-white">{p.title}</h3>
                  <p className="mt-2.5 flex-1 text-pretty text-[0.9375rem] leading-relaxed text-white/70">{p.body}</p>
                  <ul className="mt-5 flex flex-wrap gap-1.5">
                    {p.proof.map((t) => (
                      <li key={t}>
                        <Chip tone="glass" className="text-[0.71875rem]! text-white/80!">
                          {t}
                        </Chip>
                      </li>
                    ))}
                  </ul>
                </li>
              );
            })}
          </ul>

          <figure data-reveal style={ri(3)} className="glass flex flex-col rounded-card p-6 sm:p-7 lg:col-span-4">
            <figcaption className="flex items-center justify-between gap-3">
              <span className="font-mono text-[0.6875rem] font-medium uppercase tracking-[0.14em] text-cyan">{c.auditLabel}</span>
              <span aria-hidden className="size-2 rounded-full bg-[#34d399] shadow-[0_0_10px_rgb(52_211_153/0.8)]" />
            </figcaption>
            <ol className="relative mt-6 space-y-5 before:absolute before:bottom-2 before:left-[3px] before:top-2 before:w-px before:bg-white/15">
              {c.audit.map((e, i) => (
                <li key={e.t + e.text} className="relative flex gap-4 pl-5">
                  <span
                    aria-hidden
                    className={`absolute left-0 top-[0.4rem] size-[7px] rounded-full ${i === 3 ? "bg-cyan" : "bg-white/50"}`}
                  />
                  <span className="w-11 shrink-0 font-mono text-[0.8125rem] tabular-nums text-white/60">{e.t}</span>
                  <span className={`text-[0.9375rem] leading-snug ${i === 3 ? "font-medium text-white" : "text-white/80"}`}>{e.text}</span>
                </li>
              ))}
            </ol>
            <div className="mt-8 border-t border-white/10 pt-6 lg:mt-auto">
              <p className="font-mono text-[0.6875rem] font-medium uppercase tracking-[0.14em] text-white/60">{c.rulesLabel}</p>
              <ul className="mt-4 space-y-2">
                {c.rules.map((r) => (
                  <li key={r.action} className="flex items-center justify-between gap-3 rounded-panel bg-white/[0.05] px-3 py-2.5">
                    <span className="text-[0.875rem] leading-snug text-white/85">{r.action}</span>
                    <span
                      className={`shrink-0 rounded-full px-2 py-0.5 font-mono text-[0.6875rem] ${
                        r.setting === "Allowed" ? "bg-cyan/15 text-cyan" : "bg-white/10 text-white/85"
                      }`}
                    >
                      {r.setting}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </figure>
        </div>
      </div>
    </section>
  );
}
