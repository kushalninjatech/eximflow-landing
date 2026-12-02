import { security } from "@/content/security";
import { Lock } from "../parts/Icons";

/*
 * One concrete proof object per security promise, built in HTML (synthetic data).
 * They sit on navy-deep, so the panels use `navy` like cards inside the app chrome.
 */

const panel =
  "rounded-[14px] border border-white/10 bg-navy shadow-[inset_0_1px_0_rgb(255_255_255/0.06),0_30px_60px_-30px_rgb(0_0_0/0.7)]";

/** 1 · Nothing goes out without your rules: autonomy levels, two of them locked as never automatic. */
export function RulesProof() {
  const r = security.rules;
  return (
    <figure className={panel}>
      <figcaption className="flex items-center justify-between gap-4 px-5 py-3.5 text-[0.8125rem] text-white/60">
        <span className="font-medium text-white/80">{r.label}</span>
        <span>{security.isolation.you}</span>
      </figcaption>
      <ul>
        {r.items.map((it) => (
          <li key={it.action} className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2.5 border-t border-white/8 px-5 py-4 sm:flex-nowrap">
            <div className="min-w-0 sm:flex-1">
              <p className="text-[0.9375rem] font-medium leading-snug text-white">{it.action}</p>
              {it.locked && <p className="mt-1 text-[0.8125rem] leading-snug text-white/60">{r.lockedNote}</p>}
            </div>
            <p className="shrink-0 text-[0.8125rem] font-medium">
              <span className="sr-only">{r.settingLabel}: </span>
              {it.locked ? (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-navy-ink/70 px-3 py-1 text-white/85 ring-1 ring-white/12">
                  <Lock className="size-3.5" />
                  {it.setting}
                </span>
              ) : (
                <span className="inline-flex rounded-full bg-[linear-gradient(90deg,var(--color-cyan),var(--color-blue)_55%,var(--color-coral))] p-px">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-navy px-3 py-[3px] text-white">
                    <span aria-hidden className="size-1.5 rounded-full bg-cyan shadow-[0_0_8px_rgb(10_210_238/0.9)]" />
                    {it.setting}
                  </span>
                </span>
              )}
            </p>
          </li>
        ))}
      </ul>
    </figure>
  );
}

/** 2 · Your data stays yours: one company's data, walled off from every other, in its data region. */
export function IsolationProof() {
  const d = security.isolation;
  return (
    <figure className={`${panel} p-4 sm:p-5`}>
      <figcaption className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 px-1 pb-4 text-[0.8125rem] text-white/60">
        <span className="font-medium text-white/80">{d.region}</span>
        <span className="flex items-center gap-1.5">
          <Lock className="size-3.5" />
          {d.encrypted}
        </span>
      </figcaption>
      <div className="grid grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)_minmax(0,1fr)] gap-2.5">
        <div className="rounded-[10px] border border-cyan/45 bg-cyan/[0.06] p-3.5 shadow-[0_0_0_4px_rgb(10_210_238/0.06)]">
          <p className="text-[0.875rem] font-semibold leading-tight text-white">{d.you}</p>
          <ul className="mt-3 space-y-1.5">
            {d.yourData.map((k) => (
              <li key={k} className="flex items-center gap-2 rounded-[6px] bg-navy-ink/60 px-2 py-1.5 text-[0.8125rem] text-white/85">
                <span aria-hidden className="size-1.5 rounded-full bg-cyan" />
                {k}
              </li>
            ))}
          </ul>
        </div>
        {d.others.map((name, i) => (
          <div
            key={i}
            className="flex flex-col items-center justify-center gap-2 rounded-[10px] border border-white/10 bg-[repeating-linear-gradient(135deg,rgb(255_255_255/0.045)_0_6px,transparent_6px_12px)] p-3 text-center"
          >
            <span className="grid size-8 place-items-center rounded-full bg-navy-ink/80 text-white/70">
              <Lock className="size-4" />
            </span>
            <p className="text-[0.75rem] leading-tight text-white/70">{name}</p>
            <p className="text-[0.75rem] font-medium leading-tight text-white/85">{d.othersNote}</p>
          </div>
        ))}
      </div>
    </figure>
  );
}

/** 3 · Instructions hidden in emails are never followed: a lookalike sender asking to change the bank account. */
export function InjectionProof() {
  const m = security.injection;
  return (
    <figure className={`${panel} overflow-hidden`}>
      <div className="space-y-1 border-b border-white/8 px-5 py-3.5 text-[0.8125rem]">
        <p className="flex gap-2 text-white/60">
          <span className="w-14 shrink-0">From</span>
          <span className="min-w-0 truncate font-mono text-white/85">{m.from}</span>
        </p>
        <p className="flex gap-2 text-white/60">
          <span className="w-14 shrink-0">Subject</span>
          <span className="min-w-0 truncate font-mono text-white/85">{m.subject}</span>
        </p>
      </div>
      <blockquote className="px-5 py-5 text-[0.9375rem] leading-[1.6] text-white/80">
        {m.before}
        <del className="text-white/60 decoration-coral decoration-2">
          <span className="sr-only">Struck through, not followed: </span>
          {m.instruction}
        </del>
        {m.after}
      </blockquote>
      <figcaption className="flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-coral/25 bg-coral/[0.07] px-5 py-3.5">
        <span className="inline-flex items-center gap-2 rounded-full border border-coral/60 px-2.5 py-1 text-[0.8125rem] font-medium text-white">
          <span aria-hidden className="size-1.5 rounded-full bg-coral shadow-[0_0_8px_rgb(249_125_91/0.9)]" />
          {m.flag}
        </span>
        <span className="text-[0.8125rem] text-white/72">{m.note}</span>
      </figcaption>
    </figure>
  );
}

/** 3, compact: the same flagged email as one strip (home page). */
export function InjectionStrip() {
  const m = security.injection;
  return (
    <figure className={`${panel} grid grid-cols-[minmax(0,1fr)] overflow-hidden lg:grid-cols-[minmax(0,21rem)_minmax(0,1fr)_auto] lg:items-center`}>
      <div className="space-y-1 border-b border-white/8 px-5 py-3.5 text-[0.8125rem] lg:border-b-0 lg:border-r">
        <p className="flex gap-2 text-white/60">
          <span className="w-14 shrink-0">From</span>
          <span className="min-w-0 truncate font-mono text-white/85">{m.from}</span>
        </p>
        <p className="flex gap-2 text-white/60">
          <span className="w-14 shrink-0">Subject</span>
          <span className="min-w-0 truncate font-mono text-white/85">{m.subject}</span>
        </p>
      </div>
      <blockquote className="px-5 py-3.5 text-[0.9375rem] leading-[1.55] text-white/80">
        {m.before}
        <del className="text-white/60 decoration-coral decoration-2">
          <span className="sr-only">Struck through, not followed: </span>
          {m.instruction}
        </del>
        {m.after}
      </blockquote>
      <figcaption className="flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-coral/25 bg-coral/[0.07] px-5 py-3.5 lg:max-w-[17rem] lg:self-stretch lg:border-l lg:border-t-0">
        <span className="inline-flex items-center gap-2 rounded-full border border-coral/60 px-2.5 py-1 text-[0.8125rem] font-medium text-white">
          <span aria-hidden className="size-1.5 rounded-full bg-coral shadow-[0_0_8px_rgb(249_125_91/0.9)]" />
          {m.flag}
        </span>
        <span className="text-[0.8125rem] text-white/72">{m.note}</span>
      </figcaption>
    </figure>
  );
}

/** 4 · Every action on the record: the audit trail of EXP-0418. */
export function AuditProof() {
  const a = security.audit;
  return (
    <figure className={panel}>
      <figcaption className="flex items-center justify-between gap-4 px-5 py-3.5 text-[0.8125rem]">
        <span className="flex items-center gap-2.5">
          <span className="font-medium text-white/80">{a.label}</span>
          <span className="font-mono text-white/60">{a.ref}</span>
        </span>
        <span aria-hidden className="rounded-full border border-white/15 px-2.5 py-0.5 text-white/72">
          {a.export}
        </span>
      </figcaption>
      <ol className="pb-2">
        {a.entries.map((e) => {
          const hl = "highlight" in e && e.highlight;
          return (
            <li
              key={e.t + e.text}
              className={`relative grid grid-cols-[3rem_minmax(0,1fr)] gap-x-3 border-t border-white/8 px-5 py-3 text-[0.875rem] leading-snug sm:grid-cols-[3rem_6.5rem_minmax(0,1fr)] ${
                hl ? "bg-white/[0.04]" : ""
              }`}
            >
              {hl && <span aria-hidden className="absolute inset-y-0 left-0 w-[2px] bg-cyan" />}
              <span className="font-mono tabular-nums text-white/60">{e.t}</span>
              <span className={`max-sm:hidden ${hl ? "font-medium text-white" : "text-white/72"}`}>{e.who}</span>
              <span className={hl ? "font-medium text-white" : "text-white/80"}>
                <span className="sm:hidden">{e.who}: </span>
                {e.text}
              </span>
            </li>
          );
        })}
      </ol>
    </figure>
  );
}

export const proofs = [RulesProof, IsolationProof, InjectionProof, AuditProof];
