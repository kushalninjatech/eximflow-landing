import type { CSSProperties } from "react";
import { howItWorks } from "@/content/sections";
import { Check, Paperclip, Sparkle } from "../parts/Icons";

/*
 * The app window for "How it works", one state per step. Pure server markup.
 * `.hb` + `at(n)` marks an element that appears at beat n of the pinned story (see how-css.ts);
 * outside the pinned layout everything renders in its finished state.
 */

const w = howItWorks.window;

const at = (n: number) => ({ "--at": n }) as CSSProperties;

export function Dots({ className = "" }: { className?: string }) {
  return (
    <span aria-hidden className={`flex gap-1.5 ${className}`}>
      <span className="size-2.5 rounded-full bg-white/14" />
      <span className="size-2.5 rounded-full bg-white/14" />
      <span className="size-2.5 rounded-full bg-white/14" />
    </span>
  );
}

/** Window chrome shared by the three states on desktop. Purely visual. */
export function HowFrame() {
  return (
    <div aria-hidden className="hiw-frame">
      <div className="pointer-events-none absolute -inset-x-24 -inset-y-20 bg-[radial-gradient(50%_50%_at_55%_50%,rgb(10_210_238/0.13),transparent_72%)]" />
      <div className="relative h-full rounded-card border border-white/10 bg-navy-deep shadow-[0_0_0_1px_rgb(10_210_238/0.06),0_50px_120px_-40px_rgb(0_0_0/0.9),0_0_80px_-30px_rgb(10_210_238/0.35)]">
        <div className="flex h-11 items-center border-b border-white/8 px-4">
          <Dots />
        </div>
      </div>
    </div>
  );
}

/** One state of the window: its own chrome on phones, transparent over `HowFrame` on desktop. */
export function HowShot({ i }: { i: number }) {
  const State = [InboxState, DocumentState, ApprovalState][i];
  return (
    <div
      aria-hidden
      className="hiw-shot @container mt-8 overflow-hidden rounded-card border border-white/10 bg-navy-deep shadow-[0_40px_90px_-40px_rgb(0_0_0/0.9),0_0_60px_-30px_rgb(10_210_238/0.3)] sm:mt-10"
    >
      <div className="hiw-bar flex h-11 items-center gap-4 border-b border-white/8 px-4">
        <Dots className="hiw-dots" />
        <span className="text-[0.8125rem] font-medium text-white/60">{w.titles[i]}</span>
      </div>
      <State />
    </div>
  );
}

/* ---------------- 1 · It reads ---------------- */

function InboxState() {
  const m = w.inbox;
  return (
    <div className="flex">
      <ul className="hidden w-[13rem] shrink-0 border-r border-white/8 @min-[40rem]:block">
        {m.list.map((t, i) => (
          <li
            key={t.subject}
            className={`relative border-b border-white/6 px-4 py-3.5 ${i === 0 ? "bg-white/[0.05]" : ""}`}
          >
            {i === 0 && <span className="absolute inset-y-0 left-0 w-0.5 bg-cyan" />}
            <span className="flex items-baseline justify-between gap-2">
              <span className={`truncate text-[0.875rem] font-semibold ${i === 0 ? "text-white" : "text-white/80"}`}>{t.from}</span>
              <span className="shrink-0 text-[0.75rem] text-white/60">{t.time}</span>
            </span>
            <span className="mt-0.5 block truncate text-[0.8125rem] text-white/55">{t.subject}</span>
          </li>
        ))}
      </ul>

      <div className="min-w-0 flex-1 p-5 @min-[40rem]:px-6 @min-[40rem]:py-5">
        <div className="flex items-center gap-3">
          <span className="grid size-9 shrink-0 place-items-center rounded-full bg-navy text-[0.8125rem] font-semibold text-white ring-1 ring-white/10">
            {m.initials}
          </span>
          <span className="min-w-0 flex-1">
            <span className="block truncate text-[0.9375rem] font-semibold text-white">{m.from}</span>
            <span className="block truncate text-[0.8125rem] text-white/60">{m.address}</span>
          </span>
          <span className="shrink-0 font-mono text-[0.8125rem] text-white/60">{m.time}</span>
        </div>
        <p className="mt-4 text-[1.125rem] font-semibold tracking-[-0.01em] text-white">{m.subject}</p>
        <div className="mt-2 space-y-1.5 text-[0.875rem] leading-[1.6] text-white/70">
          {m.body.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
        <p className="mt-3 inline-flex items-center gap-2 rounded-chip border border-white/10 bg-white/[0.04] px-2.5 py-1.5 text-[0.8125rem] text-white/80">
          <Paperclip className="size-3.5 text-white/60" />
          <span className="font-mono">{m.attachment}</span>
          <span className="text-white/60">{m.attachmentMeta}</span>
        </p>

        <div
          className="hb relative mt-4 rounded-panel border border-cyan/25 bg-[linear-gradient(180deg,rgb(10_210_238/0.09),rgb(10_210_238/0.02))] p-4"
          style={at(1)}
        >
          <p className="flex items-center gap-2 text-[0.8125rem] font-medium text-cyan">
            <Sparkle className="size-4" />
            {m.summaryLabel}
          </p>
          <dl className="mt-3 space-y-2">
            {m.facts.map((f, k) => (
              <div key={f.k} className="hb grid grid-cols-[4.5rem_minmax(0,1fr)] gap-3" style={at(2 + k)}>
                <dt className="text-[0.8125rem] leading-6 text-white/60">{f.k}</dt>
                <dd className="text-[0.9375rem] leading-6 text-white">{f.v}</dd>
              </div>
            ))}
          </dl>
          <p className="hb mt-3 flex flex-wrap items-center gap-x-2.5 gap-y-1 border-t border-white/8 pt-3" style={at(5)}>
            <span className="text-[0.8125rem] text-white/60">{m.linkedLabel}</span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-cyan/12 px-2.5 py-0.5 font-mono text-[0.8125rem] font-medium text-cyan">
              <span className="size-1.5 rounded-full bg-cyan" />
              {m.linked}
            </span>
            <span className="text-[0.8125rem] text-white/60">{m.linkedMeta}</span>
          </p>
        </div>
      </div>
    </div>
  );
}

/* ---------------- 2 · It prepares and checks ---------------- */

function Field({
  k,
  v,
  code,
  flagged,
  beat,
  wide,
}: {
  k: string;
  v: string;
  code?: string;
  flagged?: boolean;
  beat: number;
  wide: boolean;
}) {
  return (
    <div className={`min-w-0 ${wide ? "col-span-2 @min-[30rem]:col-span-1" : ""}`}>
      <p className="text-[0.75rem] text-ink/75">{k}</p>
      <div className="relative mt-1 flex h-[2.125rem] items-center rounded-[6px] border border-ink/10 bg-white px-2.5">
        <span className="hb-out absolute left-2.5 h-2 w-2/3 rounded-full bg-ink/8" style={at(beat)} />
        <span className="hb flex min-w-0 items-baseline gap-2 text-[0.875rem] font-medium text-ink" style={at(beat)}>
          {v && <span className="truncate">{v}</span>}
          {code && <span className={`font-mono ${v ? "text-[0.8125rem] text-ink/75" : ""}`}>{code}</span>}
        </span>
        {flagged && (
          <span
            className="hb pointer-events-none absolute -inset-px rounded-[6px] shadow-[0_0_0_2px_#f97d5b,0_0_0_6px_rgb(249_125_91/0.18)]"
            style={at(14)}
          />
        )}
      </div>
    </div>
  );
}

function DocumentState() {
  const d = w.document;
  return (
    <div className="p-4 @min-[40rem]:px-6 @min-[40rem]:py-5">
      <div className="rounded-[10px] bg-paper p-4 text-ink shadow-[0_24px_50px_-24px_rgb(0_0_0/0.8)] @min-[40rem]:px-5 @min-[40rem]:py-4">
        <div className="border-b border-ink/10 pb-2.5">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <p className="text-[1.0625rem] font-bold tracking-[-0.01em]">
              {d.kind} <span className="ml-1.5 font-mono text-[0.8125rem] font-medium text-ink/75">{d.number}</span>
            </p>
            <span className="rounded-full bg-ink/8 px-2.5 py-0.5 text-[0.75rem] font-medium text-ink/75">{d.status}</span>
          </div>
          <p className="mt-0.5 text-[0.8125rem] text-ink/75">
            {d.filledFrom} · {d.date}
          </p>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-x-3 gap-y-2 @min-[30rem]:gap-x-4">
          {d.fields.map((f, k) => (
            <Field
              wide={k < 2}
              key={f.k}
              k={f.k}
              v={f.v}
              code={"code" in f ? f.code : undefined}
              flagged={"flagged" in f}
              beat={10 + Math.floor(k / 2)}
            />
          ))}
        </div>
        <p className="hb mt-3.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.8125rem] text-ink/75" style={at(14)}>
          {d.checkedLabel}
          {d.checked.map((c) => (
            <span key={c} className="inline-flex items-center gap-1 font-medium text-ink">
              <Check className="size-3.5 text-[#0a6b7a]" strokeWidth={2.2} />
              {c}
            </span>
          ))}
        </p>
      </div>

      <div
        className="hb relative z-10 -mt-4 ml-auto w-full max-w-[25rem] rounded-panel border border-coral/70 bg-navy px-4 py-3.5 shadow-[0_24px_50px_-20px_rgb(0_0_0/0.9),0_0_40px_-16px_rgb(249_125_91/0.5)] @min-[40rem]:mr-3"
        style={at(15)}
      >
        <p className="flex items-center gap-2 text-[0.8125rem] font-medium text-white/75">
          <span className="size-2 rounded-full bg-coral" />
          {d.findingLabel}
        </p>
        <p className="mt-1.5 text-[1rem] font-semibold text-white">{d.finding}</p>
        <div className="mt-1 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
          <p className="text-[0.8125rem] text-white/65">{d.findingSource}</p>
          <span className="rounded-full bg-white px-3 py-1 text-[0.8125rem] font-semibold text-navy-ink">{d.findingAction}</span>
        </div>
      </div>
    </div>
  );
}

/* ---------------- 3 · You approve ---------------- */

function ApprovalState() {
  const a = w.approval;
  return (
    <div className="flex h-[calc(100%-2.75rem)] flex-col p-5 @min-[40rem]:px-6 @min-[40rem]:py-6">
      <div className="flex flex-wrap items-center gap-3">
        <span className="inline-flex items-center gap-2 rounded-full bg-white/[0.06] px-2.5 py-1 text-[0.8125rem] font-medium text-white/85">
          <span className="size-1.5 rounded-full bg-cyan shadow-[0_0_8px_#0ad2ee]" />
          {a.badge}
        </span>
        <span className="font-mono text-[0.8125rem] text-white/60">{a.ref}</span>
      </div>
      <p className="mt-3 text-[1.375rem] font-semibold tracking-[-0.015em] text-white @min-[40rem]:text-[1.5rem]">{a.title}</p>

      <div className="mt-5 grid grid-cols-1 gap-5 @min-[40rem]:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        <div>
          <p className="text-[0.8125rem] text-white/60">{a.reasonsLabel}</p>
          <ul className="mt-3 space-y-3">
            {a.reasons.map((r, k) => (
              <li key={r} className="flex items-center gap-3 text-[0.9375rem] text-white/90">
                <span className="hb-pop grid size-6 shrink-0 place-items-center rounded-full bg-cyan/14 text-cyan" style={at(20 + k)}>
                  <Check className="size-3.5" strokeWidth={2.4} />
                </span>
                {r}
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-panel border border-white/8 bg-white/[0.03] p-4">
          <p className="text-[0.8125rem] text-white/60">
            {a.previewLabel} <span className="text-white/60">·</span> <span className="text-white/65">{a.to}</span>
          </p>
          <p className="mt-1.5 text-[0.9375rem] font-semibold text-white">{a.subject}</p>
          <p className="mt-1 text-[0.875rem] leading-[1.55] text-white/65">{a.preview}</p>
          <p className="mt-1.5 hidden text-[0.875rem] leading-[1.55] text-white/65 @min-[40rem]:block">{a.signoff}</p>
          <p className="mt-2.5 inline-flex items-center gap-1.5 rounded-chip border border-white/10 px-2 py-1 font-mono text-[0.75rem] text-white/75">
            <Paperclip className="size-3.5 text-white/55" />
            {a.attachment}
          </p>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/8 pt-5 @min-[40rem]:mt-auto">
        <div className="flex items-center gap-3">
          <span className="relative h-6 w-10 shrink-0 rounded-full bg-white/15">
            <span className="hb absolute inset-0 rounded-full bg-[linear-gradient(90deg,#0ad2ee,#1586d2)]" style={at(24)} />
            <span className="hb-knob absolute left-1 top-1 size-4 rounded-full bg-white shadow-[0_1px_3px_rgb(0_0_0/0.35)]" style={at(24)} />
          </span>
          <span>
            <span className="block text-[0.9375rem] font-medium text-white">{a.toggle}</span>
            <span className="block text-[0.75rem] text-white/60">{a.toggleNote}</span>
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="inline-flex h-10 items-center rounded-full border border-white/15 px-4 text-[0.875rem] font-medium text-white/85">
            {a.edit}
          </span>
          <span className="relative inline-grid h-10 min-w-[9.5rem] place-items-center rounded-full">
            <span
              className="hb-out col-start-1 row-start-1 inline-flex h-10 items-center justify-center rounded-full bg-white px-5 text-[0.875rem] font-semibold text-navy-ink"
              style={at(26)}
            >
              {a.approve}
            </span>
            <span
              className="hb col-start-1 row-start-1 inline-flex h-10 items-center justify-center gap-1.5 rounded-full border border-cyan/50 bg-cyan/10 px-4 text-[0.875rem] font-semibold text-cyan"
              style={at(26)}
            >
              <Check className="size-4" strokeWidth={2.4} />
              {a.sent}
            </span>
          </span>
        </div>
      </div>
      <p className="hb mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-[0.8125rem] text-white/55" style={at(27)}>
        <Check className="size-3.5 text-cyan" strokeWidth={2.2} />
        {a.logged}
        <span className="font-mono text-white/70">{a.loggedRef}</span>
        <span className="ml-auto hidden font-mono @min-[40rem]:inline">{a.loggedAt}</span>
      </p>
    </div>
  );
}
