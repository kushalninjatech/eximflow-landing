import type { ReactNode } from "react";
import { tourMock, type TourStep } from "@/content/sections";
import { Check, Grid, Ledger, Ledger2, Mail, Paperclip, Search, Shield, Ship } from "../parts/Icons";

/*
 * The Meridian Exports app, rebuilt in HTML from the brand tokens so it is crisp at any size.
 * One window per tour pane. The window adapts to its own width (container queries): the
 * sidebar and secondary columns drop away on phones.
 */

const m = tourMock;

/* ---------------- hotspot ring ---------------- */

/** Numbered ring around a region of the mock; `n` matches the numbered callout under the window. */
function Hot({ n, className = "", children }: { n: number; className?: string; children: ReactNode }) {
  return (
    <div data-h={n} className={`relative ${className}`}>
      {children}
      <span
        aria-hidden
        className="tour-ring pointer-events-none absolute -inset-1.5 rounded-[14px] border-[1.5px] border-cyan/80 shadow-[0_0_0_4px_rgb(10_210_238/0.1),0_0_24px_rgb(10_210_238/0.22)]"
      />
      <Pin n={n} className="tour-pin absolute! -left-3.5 -top-3.5 z-10" />
    </div>
  );
}

export function Pin({ n, className = "" }: { n: number; className?: string }) {
  return (
    <span
      aria-hidden
      className={`tour-num relative grid size-7 shrink-0 place-items-center rounded-full bg-cyan text-[0.8125rem] font-bold text-navy-ink shadow-[0_6px_16px_-4px_rgb(10_210_238/0.7)] transition-shadow ${className}`}
    >
      {n}
    </span>
  );
}

/* ---------------- chrome ---------------- */

const navIcons = [Grid, Ledger, Shield, Ship, Mail, Ledger2];

function Sidebar({ active }: { active: number }) {
  return (
    <div className="hidden w-[14.5rem] shrink-0 flex-col border-r border-white/8 bg-navy-ink/45 @min-[60rem]:flex">
      <div className="flex items-center gap-3 px-4 py-4">
        <span className="grid size-9 shrink-0 place-items-center rounded-[9px] bg-[linear-gradient(135deg,#0ad2ee,#1586d2)] text-[0.875rem] font-bold text-navy-ink">
          M
        </span>
        <span className="min-w-0">
          <span className="block truncate text-[0.9375rem] font-semibold text-white">{m.tenant}</span>
          <span className="block truncate text-[0.8125rem] text-white/60">{m.tenantSub}</span>
        </span>
      </div>
      <ul className="mt-2 space-y-0.5 px-2.5">
        {m.nav.map((label, i) => {
          const Icon = navIcons[i];
          const on = i === active;
          return (
            <li
              key={label}
              className={`flex items-center gap-3 rounded-[9px] px-3 py-2.5 text-[0.9375rem] ${
                on ? "bg-white/[0.07] font-medium text-white" : "text-white/60"
              }`}
            >
              <Icon className={`size-[1.125rem] shrink-0 ${on ? "text-cyan" : ""}`} />
              <span className="truncate">{label}</span>
              {i === 2 && (
                <span className="ml-auto rounded-full bg-cyan/15 px-2 text-[0.75rem] font-semibold leading-5 text-cyan">4</span>
              )}
            </li>
          );
        })}
      </ul>
      <div className="mt-auto flex items-center gap-3 border-t border-white/8 px-4 py-3.5">
        <span className="grid size-8 place-items-center rounded-full bg-navy text-[0.75rem] font-semibold text-white ring-1 ring-white/10">
          {m.user.initials}
        </span>
        <span className="truncate text-[0.875rem] text-white/75">{m.user.name}</span>
      </div>
    </div>
  );
}

function Topbar({ title }: { title: string }) {
  return (
    <div className="flex h-14 shrink-0 items-center gap-4 border-b border-white/8 px-4 @min-[44rem]:px-6">
      <span className="text-[0.9375rem] font-semibold text-white @min-[60rem]:hidden">{title}</span>
      <span className="hidden h-9 w-full max-w-[24rem] items-center gap-2.5 rounded-[9px] border border-white/8 bg-white/[0.04] px-3 text-[0.875rem] text-white/60 @min-[44rem]:flex">
        <Search className="size-4 shrink-0" />
        <span className="truncate">{m.search}</span>
      </span>
      <span className="ml-auto flex items-center gap-2 text-[0.8125rem] text-white/60">
        <span className="size-1.5 rounded-full bg-cyan shadow-[0_0_8px_#0ad2ee]" />
        <span className="hidden @min-[36rem]:inline">{m.operations.cutoffsNote}</span>
      </span>
    </div>
  );
}

const card = "rounded-panel border border-white/8 bg-navy";

/* ---------------- 1 · Operations ---------------- */

function OperationsPane() {
  const o = m.operations;
  const [urgent, ...rest] = o.cutoffs;
  return (
    <div>
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <p className="text-[1.375rem] font-semibold tracking-[-0.02em] text-white @min-[44rem]:text-[1.5rem]">{o.greeting}</p>
        <p className="text-[0.875rem] text-white/60">{o.summary}</p>
      </div>
      <div className="mt-5 grid grid-cols-1 gap-5 @min-[44rem]:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)]">
        <Hot n={1}>
          <div className={`${card} p-2`}>
            <p className="flex items-center justify-between px-3 pb-1.5 pt-2 text-[0.9375rem] font-semibold text-white">
              {o.decisionsLabel}
              <span className="text-[0.8125rem] font-medium text-white/60">{o.decisions.length + 2}</span>
            </p>
            <ul>
              {o.decisions.map((d, i) => (
                <li
                  key={d.ref + d.text}
                  className={`flex items-center gap-3 border-t border-white/6 px-3 py-3 first:border-t-0 ${i > 2 ? "hidden @min-[36rem]:flex" : ""}`}
                >
                  <span className="min-w-0 flex-1">
                    <span className="block font-mono text-[0.8125rem] text-white/60">{d.ref}</span>
                    <span className="mt-0.5 block truncate text-[0.9375rem] text-white/90">{d.text}</span>
                  </span>
                  <span
                    className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1 text-[0.8125rem] font-medium ${
                      d.tone === "coral" ? "border border-coral/60 text-white" : "bg-white/[0.08] text-white"
                    }`}
                  >
                    {d.tone === "coral" && <span className="size-1.5 rounded-full bg-coral" />}
                    {d.tag}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </Hot>
        <div className={`${card} p-2`}>
          <p className="flex items-center justify-between px-3 pb-2.5 pt-2 text-[0.9375rem] font-semibold text-white">
            {o.cutoffsLabel}
            <span className="flex items-center gap-1.5 text-[0.8125rem] font-medium text-cyan">
              <span className="size-1.5 rounded-full bg-cyan" />
              {o.cutoffsNote}
            </span>
          </p>
          <Hot n={3} className="mx-1">
            <div className="flex items-center justify-between gap-3 rounded-[10px] border border-coral/60 bg-coral/[0.08] px-3 py-2.5">
              <span className="min-w-0">
                <span className="block truncate text-[0.9375rem] font-medium text-white">{urgent.what}</span>
                <span className="block font-mono text-[0.8125rem] text-white/55">{urgent.ref}</span>
              </span>
              <span className="font-mono text-[1.0625rem] font-medium tabular-nums text-coral">{urgent.left}</span>
            </div>
          </Hot>
          <Hot n={2} className="mx-1 mt-3">
            <ul className="space-y-1">
              {rest.map((c) => (
                <li key={c.ref + c.what} className="flex items-center justify-between gap-3 rounded-[10px] bg-white/[0.04] px-3 py-2.5">
                  <span className="min-w-0">
                    <span className="block truncate text-[0.9375rem] font-medium text-white">{c.what}</span>
                    <span className="block font-mono text-[0.8125rem] text-white/55">{c.ref}</span>
                  </span>
                  <span className="font-mono text-[1.0625rem] tabular-nums text-white/90">{c.left}</span>
                </li>
              ))}
            </ul>
          </Hot>
          <div className="h-1" />
        </div>
      </div>
      <ul className="mt-5 hidden grid-cols-3 gap-4 @min-[44rem]:grid">
        {o.stats.map((st) => (
          <li key={st.k} className={`${card} px-4 py-3.5`}>
            <span className="block font-mono text-[1.5rem] font-medium tracking-[-0.02em] text-white">{st.v}</span>
            <span className="mt-0.5 block text-[0.875rem] text-white/55">{st.k}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ---------------- 2 · Document review ---------------- */

function ReviewPane() {
  const r = m.review;
  const evidence: Record<number, string> = {
    1: "shadow-[inset_0_0_0_1.5px_#1586d2] bg-blue/[0.07]",
    3: "shadow-[inset_0_0_0_1.5px_#1586d2] bg-blue/[0.07]",
    4: "shadow-[inset_0_0_0_2px_#f97d5b] bg-coral/[0.08]",
    5: "shadow-[inset_0_0_0_1.5px_rgb(31_42_58/0.4)] bg-ink/[0.03]",
  };
  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
        <div className="min-w-0">
          <p className="text-[1.375rem] font-semibold tracking-[-0.02em] text-white @min-[44rem]:text-[1.5rem]">{r.docTitle}</p>
          <p className="mt-0.5 text-[0.875rem] text-white/60">{r.docMeta}</p>
        </div>
        <div className="hidden items-center gap-2 @min-[44rem]:flex">
          <span className="inline-flex h-9 items-center rounded-full border border-white/15 px-4 text-[0.875rem] font-medium text-white/85">
            {r.actions[1]}
          </span>
          <span className="inline-flex h-9 items-center rounded-full bg-white px-4 text-[0.875rem] font-semibold text-navy-ink">
            {r.actions[0]}
          </span>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-5 @min-[44rem]:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <Hot n={1}>
          <div className="rounded-[10px] bg-paper p-4 text-ink shadow-[0_24px_50px_-24px_rgb(0_0_0/0.8)]">
            <div className="flex items-baseline justify-between border-b border-ink/10 pb-2.5">
              <span className="text-[0.9375rem] font-bold">{r.docKind}</span>
              <span className="text-[0.8125rem] text-ink/75">{r.page}</span>
            </div>
            <ul className="mt-2.5 space-y-1.5">
              {r.lines.map((l, i) => (
                <li key={l.k} className={`rounded-[6px] px-2.5 py-1.5 ${evidence[i] ?? ""} ${i === 0 || i === 2 ? "hidden @min-[36rem]:block" : ""}`}>
                  <span className="block text-[0.75rem] text-ink/75">{l.k}</span>
                  <span className="block truncate font-mono text-[0.875rem] text-ink">{l.v}</span>
                </li>
              ))}
            </ul>
          </div>
        </Hot>
        <div>
          <p className="text-[0.9375rem] font-semibold text-white">{r.fieldsLabel}</p>
          <ul className="mt-3 space-y-2.5">
            {r.fields.map((f) => {
              const row = (
                <div
                  className={`rounded-[10px] border px-3.5 py-2.5 ${
                    f.state === "mismatch" ? "border-coral/60 bg-coral/[0.07]" : "border-white/8 bg-navy"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[0.8125rem] text-white/55">{f.k}</span>
                    <span className="flex shrink-0 items-center gap-2 text-[0.8125rem]">
                      <span
                        className={`rounded-full px-2 font-mono leading-5 ${
                          f.state === "check" ? "bg-white/12 text-white" : "bg-cyan/12 text-cyan"
                        }`}
                      >
                        {f.conf}
                      </span>
                      <span className="text-white/60">{f.page}</span>
                    </span>
                  </div>
                  <p className="mt-1 truncate font-mono text-[0.9375rem] font-medium text-white">{f.v}</p>
                  {f.state === "mismatch" && <p className="mt-0.5 text-[0.8125rem] text-white/70">{r.mismatchNote}</p>}
                  {f.state === "check" && <p className="mt-0.5 text-[0.8125rem] text-white/70">{r.checkNote}</p>}
                </div>
              );
              return (
                <li key={f.k} className={f.state === "ok" ? "hidden @min-[36rem]:block" : ""}>
                  {f.state === "check" ? <Hot n={2}>{row}</Hot> : f.state === "mismatch" ? <Hot n={3}>{row}</Hot> : row}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
      <div className="mt-5 hidden flex-wrap items-center gap-2 @min-[44rem]:flex">
        <span className="mr-1 text-[0.8125rem] text-white/55">{r.crossCheckLabel}</span>
        {r.crossCheck.map((x) => (
          <span
            key={x.doc}
            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[0.8125rem] font-medium ${
              x.ok ? "bg-white/[0.06] text-white/85" : "border border-coral/60 text-white"
            }`}
          >
            {x.ok ? <Check className="size-3.5 text-cyan" strokeWidth={2.2} /> : <span className="size-1.5 rounded-full bg-coral" />}
            {x.doc}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ---------------- 3 · Approvals ---------------- */

function ApprovalsPane() {
  const a = m.approvals;
  return (
    <div className="grid grid-cols-1 gap-6 @min-[60rem]:grid-cols-[13.5rem_minmax(0,1fr)]">
      <div className="hidden @min-[60rem]:block">
        <p className="text-[0.875rem] font-semibold text-white/80">{a.queueLabel}</p>
        <ul className="mt-3 space-y-2">
          {a.queue.map((q, i) => (
            <li
              key={q.ref}
              className={`relative rounded-[10px] border px-3 py-2.5 ${
                i === 0 ? "border-cyan/35 bg-cyan/[0.06]" : "border-white/8 bg-navy"
              }`}
            >
              <span className="block font-mono text-[0.8125rem] text-white/60">{q.ref}</span>
              <span className="mt-0.5 block text-[0.875rem] leading-snug text-white/90">{q.text}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="min-w-0">
        <p className="inline-flex items-center gap-2 rounded-full bg-white/[0.06] px-2.5 py-1 text-[0.8125rem] font-medium text-white/85">
          <span className="size-1.5 rounded-full bg-cyan shadow-[0_0_8px_#0ad2ee]" />
          {a.badge}
        </p>
        <p className="mt-3 text-[1.375rem] font-semibold tracking-[-0.02em] text-white @min-[44rem]:text-[1.5rem]">{a.title}</p>
        <p className="mt-1 text-[0.875rem] text-white/60">
          <span className="text-white/85">{a.why}:</span> {a.whyText}
        </p>
        <div className="mt-5 grid grid-cols-1 gap-5 @min-[44rem]:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <Hot n={1}>
            <div className={`${card} h-full p-4`}>
              <p className="text-[0.875rem] font-semibold text-white">{a.reasoningLabel}</p>
              <ul className="mt-3 space-y-3">
                {a.reasoning.map((t) => (
                  <li key={t} className="flex gap-3 text-[0.9375rem] leading-snug text-white/85">
                    <span className="grid size-5 shrink-0 place-items-center rounded-full bg-cyan/14 text-cyan">
                      <Check className="size-3" strokeWidth={2.6} />
                    </span>
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </Hot>
          <Hot n={2}>
            <div className={`${card} h-full p-4`}>
              <p className="text-[0.875rem] font-semibold text-white">{a.previewLabel}</p>
              <p className="mt-2 truncate text-[0.8125rem] text-white/55">{a.to}</p>
              <p className="mt-1 truncate text-[0.9375rem] font-semibold text-white">{a.subject}</p>
              <p className="mt-1.5 line-clamp-4 text-[0.875rem] leading-[1.55] text-white/65">{a.body}</p>
              <p className="mt-3 inline-flex items-center gap-1.5 rounded-chip border border-white/10 px-2 py-1 font-mono text-[0.75rem] text-white/75">
                <Paperclip className="size-3.5 text-white/55" />
                {a.attachment}
              </p>
            </div>
          </Hot>
        </div>
        <Hot n={3} className="mt-5 inline-block max-w-full">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3 p-1">
            <div className="flex items-center gap-2">
              <span className="inline-flex h-10 items-center rounded-full bg-white px-5 text-[0.875rem] font-semibold text-navy-ink">
                {a.approve}
              </span>
              <span className="inline-flex h-10 items-center rounded-full border border-white/15 px-4 text-[0.875rem] font-medium text-white/85">
                {a.edit}
              </span>
              <span className="hidden h-10 items-center px-2 text-[0.875rem] font-medium text-white/60 @min-[36rem]:inline-flex">
                {a.reject}
              </span>
            </div>
            <span className="flex items-center gap-2.5 text-[0.875rem] text-white/85">
              <span className="relative h-6 w-10 rounded-full bg-white/15">
                <span className="absolute left-1 top-1 size-4 rounded-full bg-white/80" />
              </span>
              {a.toggle}
            </span>
          </div>
        </Hot>
        <div className="mt-5 hidden border-t border-white/8 pt-3.5 @min-[44rem]:block">
          <p className="text-[0.8125rem] font-medium text-white/55">{a.historyLabel}</p>
          <ol className="mt-1.5 space-y-1">
            {a.history.map((h) => (
              <li key={h.text} className="flex items-baseline gap-4 text-[0.875rem] text-white/70">
                <span className="font-mono text-[0.8125rem] text-white/60">{h.t}</span>
                {h.text}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}

/* ---------------- 4 · Shipments ---------------- */

function ShipmentsPane() {
  const s = m.shipments;
  const [tlLabel, tlRef] = s.timelineLabel.split(" · ");
  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-[1.375rem] font-semibold tracking-[-0.02em] text-white @min-[44rem]:text-[1.5rem]">{s.title}</p>
        <Hot n={1}>
          <div className="flex rounded-full border border-white/8 bg-white/[0.04] p-1 text-[0.875rem] font-medium">
            {s.views.map((v, i) => (
              <span key={v} className={`rounded-full px-3.5 py-1 ${i === 0 ? "bg-white text-navy-ink" : "text-white/65"}`}>
                {v}
              </span>
            ))}
          </div>
        </Hot>
      </div>
      <div className="mt-5 grid grid-cols-1 gap-3 @min-[36rem]:grid-cols-2 @min-[56rem]:grid-cols-4">
        {s.columns.map((col, ci) => (
          <div key={col.stage} className={`min-w-0 rounded-panel bg-white/[0.03] p-2 ${ci === 0 || ci === 3 ? "hidden @min-[36rem]:block" : ""}`}>
            <p className="flex items-center justify-between px-1.5 pb-2 pt-1 text-[0.875rem] font-medium text-white/85">
              {col.stage}
              <span className="text-[0.8125rem] text-white/60">{col.cards.length}</span>
            </p>
            <div className="space-y-2">
              {col.cards.map((c) => {
                const alert = "alert" in c && c.alert;
                const body = (
                  <div className={`rounded-[10px] border p-3 ${alert ? "border-coral/60 bg-coral/[0.07]" : "border-white/8 bg-navy"}`}>
                    <p className="flex items-center justify-between font-mono text-[0.8125rem] font-medium text-white">
                      {c.ref}
                      {alert && <span className="size-2 rounded-full bg-coral" />}
                    </p>
                    <p className="mt-1 truncate text-[0.9375rem] font-medium text-white/90">{c.buyer}</p>
                    <p className="truncate font-mono text-[0.75rem] text-white/60">{c.route}</p>
                    <p className="mt-2 line-clamp-2 text-[0.8125rem] leading-snug text-white/65">{c.note}</p>
                  </div>
                );
                return alert ? (
                  <Hot key={c.ref} n={2}>
                    {body}
                  </Hot>
                ) : (
                  <div key={c.ref}>{body}</div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
      <Hot n={3} className="mt-5">
        <div className={`${card} p-4`}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-[0.875rem] font-semibold text-white">
              {tlLabel} <span className="ml-1 font-mono font-medium text-white/55">{tlRef}</span>
            </p>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-coral/60 px-2.5 py-0.5 font-mono text-[0.8125rem] text-white">
              <span className="size-1.5 rounded-full bg-coral" />
              {s.timelineAlert}
            </span>
          </div>
          <ol className="relative mt-4 hidden grid-cols-5 @min-[36rem]:grid">
            <span aria-hidden className="absolute left-[10%] right-[10%] top-[5px] h-px bg-[linear-gradient(90deg,#0ad2ee,#1586d2_80%,#f97d5b)]" />
            {s.timeline.map((t, i) => {
              const last = i === s.timeline.length - 1;
              return (
                <li key={t} className="relative flex min-w-0 flex-col items-center text-center">
                  <span className={`size-[11px] rounded-full ring-4 ring-navy ${last ? "bg-coral" : "bg-cyan"}`} />
                  <span className="mt-2 text-[0.8125rem] font-medium text-white/90">{t}</span>
                  <span className="text-[0.75rem] text-white/60">{s.timelineDates[i]}</span>
                </li>
              );
            })}
          </ol>
          <p className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-[10px] bg-cyan/[0.07] px-3 py-2 text-[0.875rem] text-white/85">
            <span className="flex items-center gap-2">
              <span className="size-1.5 rounded-full bg-cyan" />
              {s.draft}
            </span>
            <span className="font-medium text-cyan">{s.draftAction}</span>
          </p>
        </div>
      </Hot>
    </div>
  );
}

const panes = [OperationsPane, ReviewPane, ApprovalsPane, ShipmentsPane];

/* ---------------- window ---------------- */

export function TourWindow({ step, index }: { step: TourStep; index: number }) {
  const Pane = panes[index];
  return (
    <div className="tour-settle @container overflow-hidden rounded-card border border-white/10 bg-navy-deep shadow-[0_0_0_1px_rgb(10_210_238/0.05),0_60px_140px_-50px_rgb(0_0_0/0.95),0_0_100px_-40px_rgb(10_210_238/0.35)]">
      <div className="flex h-10 items-center gap-1.5 border-b border-white/8 bg-navy-ink/40 px-4">
        <span className="size-2.5 rounded-full bg-white/14" />
        <span className="size-2.5 rounded-full bg-white/14" />
        <span className="size-2.5 rounded-full bg-white/14" />
      </div>
      {step.image ? (
        <ScreenshotPane step={step} />
      ) : (
        <div aria-hidden className="flex @min-[60rem]:h-[42rem]">
          <Sidebar active={index} />
          <div className="@container flex min-w-0 flex-1 flex-col">
            <Topbar title={step.label} />
            <div className="tour-body min-h-0 flex-1 px-4 pb-6 pt-5 @min-[44rem]:px-7 @min-[44rem]:pt-6">
              <Pane />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ---------------- real screenshot (when provided in content) ---------------- */

function ScreenshotPane({ step }: { step: TourStep }) {
  const img = step.image!;
  const base = img.src.replace(/\.[a-z0-9]+$/i, "");
  return (
    <div className="tour-body relative">
      <picture>
        <source type="image/avif" srcSet={`${base}.avif`} />
        <source type="image/webp" srcSet={`${base}.webp`} />
        <img src={img.src} alt={img.alt} width={img.width} height={img.height} loading="lazy" decoding="async" className="block h-auto w-full" />
      </picture>
      {step.hotspots?.map((h, i) => (
        <div
          key={h.label}
          className="absolute"
          style={{ left: `${h.x * 100}%`, top: `${h.y * 100}%`, width: `${h.w * 100}%`, height: `${h.h * 100}%` }}
        >
          <Hot n={i + 1} className="h-full w-full">
            <span className="sr-only">{h.label}</span>
          </Hot>
        </div>
      ))}
    </div>
  );
}
