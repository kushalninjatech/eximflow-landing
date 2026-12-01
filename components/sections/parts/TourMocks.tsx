import type { ReactNode } from "react";
import { tourMock, type TourStep } from "@/content/sections";
import { Chip } from "@/components/ui/Chip";
import { Grid, Ledger, Mail, Search, Shield, Ship } from "./Icons";

/*
 * Crisp HTML mocks of the EximFlow app for the product tour. Built from tokens so they stay
 * sharp at any DPR. Layout adapts to its own width via container queries (`@container`).
 */

const m = tourMock;

/* ---------------- hotspot ---------------- */

/**
 * Region highlighted while its step is current. `n` matches the numbered caption point.
 * `on` renders it permanently active (mobile panes, which always show their own step).
 */
export function Spot({
  step,
  n,
  on = false,
  className = "",
  children,
}: {
  step: number;
  n: number;
  on?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div
      data-spot
      data-i={step}
      data-current={on || step === 0 ? "" : undefined}
      className={`group/spot relative rounded-[10px] transition-shadow duration-500 ease-out-expo data-current:shadow-[0_0_0_2px_#1673c8,0_0_0_7px_rgb(22_115_200/0.14)] ${className}`}
    >
      {children}
      <span
        aria-hidden
        className="pointer-events-none absolute -right-2 -top-2 z-10 grid size-5 scale-50 place-items-center rounded-full bg-action font-mono text-[0.625rem] font-semibold text-white opacity-0 shadow-[0_4px_12px_rgb(22_115_200/0.5)] transition-[opacity,transform] duration-500 ease-out-expo group-data-current/spot:scale-100 group-data-current/spot:opacity-100"
      >
        {n}
        <span className="absolute inset-0 animate-ping rounded-full bg-action/40 motion-reduce:hidden" />
      </span>
    </div>
  );
}

/* ---------------- app chrome (desktop frame) ---------------- */

const navIcons = [Grid, Ledger, Shield, Ship, Mail, Ledger];

export function AppChrome({ children }: { children: ReactNode }) {
  return (
    <div className="flex h-full overflow-hidden rounded-card border border-ink/10 bg-white text-ink shadow-[0_2px_4px_rgb(15_21_32/0.04),0_40px_100px_-40px_rgb(15_21_32/0.45)]">
      {/* sidebar */}
      <div className="flex w-14 shrink-0 flex-col border-r border-ink/[0.07] bg-[#f7f7f5] xl:w-[11rem]">
        <div className="flex items-center gap-2.5 border-b border-ink/[0.07] px-3 py-3 xl:px-3.5">
          <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-navy font-mono text-[0.75rem] font-semibold text-white">M</span>
          <span className="hidden min-w-0 xl:block">
            <span className="block truncate text-[0.78rem] font-semibold">{m.tenant}</span>
            <span className="block truncate text-[0.6875rem] text-muted">{m.tenantSub}</span>
          </span>
        </div>
        <ul className="space-y-0.5 p-2">
          {m.nav.map((label, i) => {
            const Icon = navIcons[i];
            return (
              <li
                key={label}
                data-tour-nav={i < 4 ? "" : undefined}
                data-i={i < 4 ? i : undefined}
                data-current={i === 0 ? "" : undefined}
                className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-[0.8125rem] text-muted transition-colors duration-300 data-current:bg-white data-current:font-medium data-current:text-ink data-current:shadow-[0_1px_2px_rgb(15_21_32/0.08),0_0_0_1px_rgb(15_21_32/0.05)]"
              >
                <Icon className="size-4 shrink-0" />
                <span className="hidden truncate xl:inline">{label}</span>
                {i === 2 && (
                  <span className="ml-auto hidden rounded-full bg-action px-1.5 font-mono text-[0.625rem] leading-4 text-white xl:inline">
                    4
                  </span>
                )}
              </li>
            );
          })}
        </ul>
      </div>
      {/* main */}
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex h-12 shrink-0 items-center gap-3 border-b border-ink/[0.07] px-4">
          <span className="flex h-8 min-w-0 flex-1 items-center gap-2 rounded-lg bg-[#f4f4f1] px-2.5 text-[0.75rem] text-muted">
            <Search className="size-3.5 shrink-0" />
            <span className="truncate">{m.search}</span>
          </span>
          <span className="grid size-7 shrink-0 place-items-center rounded-full bg-[#e3f1fb] font-mono text-[0.625rem] font-semibold text-[#0f4f8a]">
            {m.user.initials}
          </span>
        </div>
        <div className="relative min-h-0 flex-1">{children}</div>
      </div>
    </div>
  );
}

/* ---------------- shared bits ---------------- */

function PaneTitle({ title, sub }: { title: string; sub?: string }) {
  return (
    <div className="mb-3.5 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
      <p className="text-[1.0625rem] font-semibold tracking-[-0.02em] text-ink">{title}</p>
      {sub && <p className="text-[0.75rem] text-muted">{sub}</p>}
    </div>
  );
}

function Label({ children }: { children: ReactNode }) {
  return <p className="mb-2 font-mono text-[0.625rem] font-medium uppercase tracking-[0.14em] text-muted">{children}</p>;
}

const tagTone = {
  action: "bg-[#e3f1fb] text-[#0f4f8a]",
  coral: "bg-[#fde9e2] text-[#9a3a1f]",
} as const;

/* ---------------- 1 · Operations ---------------- */

export function OperationsPane({ on = false }: { on?: boolean }) {
  const o = m.operations;
  return (
    <div className="@container h-full p-4">
      <PaneTitle title={o.greeting} sub={o.summary} />
      <div className="grid gap-3 @min-[25rem]:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <Spot step={0} n={1} on={on}>
          <div className="rounded-panel border border-ink/[0.08] p-3">
            <Label>{o.decisionsLabel}</Label>
            <ul className="divide-y divide-ink/[0.06]">
              {o.decisions.map((d) => (
                <li key={d.ref + d.text} className="flex items-center gap-2 py-2">
                  <span className="min-w-0 flex-1">
                    <span className="block font-mono text-[0.625rem] text-muted">{d.ref}</span>
                    <span className="block truncate text-[0.75rem] font-medium text-ink">{d.text}</span>
                  </span>
                  <span className={`shrink-0 rounded-md px-1.5 py-0.5 text-[0.625rem] font-medium ${tagTone[d.tone]}`}>{d.tag}</span>
                </li>
              ))}
            </ul>
          </div>
        </Spot>
        <Spot step={0} n={2} on={on}>
          <div className="rounded-panel border border-ink/[0.08] bg-navy p-3 text-white">
            <p className="mb-2 font-mono text-[0.625rem] font-medium uppercase tracking-[0.14em] text-cyan">{o.cutoffsLabel}</p>
            <ul className="space-y-1.5">
              {o.cutoffs.map((c) => (
                <li key={c.ref + c.what} className="flex items-center justify-between gap-2 rounded-lg bg-white/[0.06] px-2 py-1.5">
                  <span className="min-w-0">
                    <span className="block truncate text-[0.71875rem] font-medium text-white">{c.what}</span>
                    <span className="block font-mono text-[0.625rem] text-white/65">{c.ref}</span>
                  </span>
                  <span
                    className={`shrink-0 font-mono text-[0.75rem] tabular-nums ${c.urgent ? "text-coral" : "text-white/90"}`}
                  >
                    {c.left}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </Spot>
      </div>
      <ul className="mt-3 grid grid-cols-3 gap-2">
        {o.stats.map((st) => (
          <li key={st.k} className="rounded-panel border border-ink/[0.08] px-3 py-2.5">
            <span className="block font-mono text-[1rem] font-medium tracking-[-0.02em] text-ink">{st.v}</span>
            <span className="mt-0.5 block text-[0.625rem] leading-tight text-muted">{st.k}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ---------------- 2 · Document review ---------------- */

export function ReviewPane({ on = false }: { on?: boolean }) {
  const r = m.review;
  return (
    <div className="@container h-full p-4">
      <PaneTitle title={r.docTitle} sub={r.docMeta} />
      <div className="grid gap-3 @min-[25rem]:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]">
        <Spot step={1} n={1} on={on}>
          <div className="rounded-panel border border-ink/[0.08] bg-[#fbfbf9] p-3">
            <div className="mb-2 flex items-center justify-between">
              <span className="font-mono text-[0.625rem] uppercase tracking-[0.14em] text-muted">{r.docKind}</span>
              <span className="font-mono text-[0.625rem] text-muted">{r.page}</span>
            </div>
            <ul className="space-y-1.5">
              {r.lines.map((l, i) => {
                const box = i === 1 || i === 3 ? "cyan" : i === 4 ? "coral" : i === 5 ? "amber" : null;
                return (
                  <li
                    key={l.k}
                    className={`relative rounded px-1.5 py-1 ${
                      box === "cyan"
                        ? "shadow-[inset_0_0_0_1.5px_rgb(10_160_190)] bg-cyan/[0.06]"
                        : box === "coral"
                          ? "shadow-[inset_0_0_0_1.5px_#f97d5b] bg-coral/[0.06]"
                          : box === "amber"
                            ? "shadow-[inset_0_0_0_1.5px_#f5a524] bg-[#fff8e6]"
                            : ""
                    }`}
                  >
                    <span className="block text-[0.5625rem] uppercase tracking-[0.08em] text-muted">{l.k}</span>
                    <span className="block truncate font-mono text-[0.6875rem] text-ink">{l.v}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        </Spot>
        <div>
          <Label>{r.fieldsLabel}</Label>
          <ul className="space-y-1.5">
            {r.fields.map((f) => {
              const row = (
                <div
                  className={`rounded-lg border p-2 ${
                    f.state === "mismatch"
                      ? "border-coral/60 bg-[#fff7f4]"
                      : f.state === "check"
                        ? "border-[#f5a524]/60 bg-[#fffaf0]"
                        : "border-ink/[0.08]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[0.6875rem] text-muted">{f.k}</span>
                    <span className="flex shrink-0 items-center gap-1 font-mono text-[0.625rem] text-muted">
                      <span
                        className={`rounded px-1 ${
                          f.state === "check" ? "bg-[#fff3d6] text-[#7a5300]" : "bg-[#e7f6ee] text-[#0f6b43]"
                        }`}
                      >
                        {f.conf}
                      </span>
                      {f.page}
                    </span>
                  </div>
                  <p className="mt-0.5 truncate font-mono text-[0.71875rem] font-medium text-ink">{f.v}</p>
                  {f.state === "mismatch" && <p className="mt-0.5 text-[0.625rem] text-[#9a3a1f]">{r.mismatchNote}</p>}
                  {f.state === "check" && <p className="mt-0.5 text-[0.625rem] text-[#7a5300]">{r.checkNote}</p>}
                </div>
              );
              return (
                <li key={f.k}>
                  {f.state === "check" ? (
                    <Spot step={1} n={2} on={on}>
                      {row}
                    </Spot>
                  ) : f.state === "mismatch" ? (
                    <Spot step={1} n={3} on={on}>
                      {row}
                    </Spot>
                  ) : (
                    row
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-1.5 rounded-panel border border-ink/[0.08] px-3 py-2.5">
        <span className="mr-1 font-mono text-[0.625rem] uppercase tracking-[0.14em] text-muted">{r.crossCheckLabel}</span>
        {r.crossCheck.map((x) => (
          <span
            key={x.doc}
            className={`inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[0.65625rem] font-medium ${
              x.ok ? "bg-[#e7f6ee] text-[#0f6b43]" : "bg-[#fde9e2] text-[#9a3a1f]"
            }`}
          >
            {x.ok ? "✓" : "!"} {x.doc}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ---------------- 3 · Approvals ---------------- */

export function ApprovalsPane({ on = false }: { on?: boolean }) {
  const a = m.approvals;
  return (
    <div className="@container h-full p-4">
      <div className="grid gap-3 @2xl:grid-cols-[11rem_1fr]">
        <ul className="hidden space-y-1.5 @2xl:block">
          {a.queue.map((q, i) => (
            <li
              key={q.ref}
              className={`rounded-lg border p-2 ${i === 0 ? "border-action/40 bg-[#f3f8fd]" : "border-ink/[0.08]"}`}
            >
              <span className="block font-mono text-[0.625rem] text-muted">{q.ref}</span>
              <span className="block truncate text-[0.71875rem] font-medium text-ink">{q.text}</span>
            </li>
          ))}
        </ul>
        <div className="min-w-0">
          <p className="inline-flex items-center gap-1.5 rounded-full bg-[#fff3d6] px-2 py-0.5 text-[0.6875rem] font-medium text-[#7a5300]">
            <span className="size-1.5 rounded-full bg-[#f5a524]" />
            {a.badge}
          </p>
          <p className="mt-1.5 text-[1.0625rem] font-semibold tracking-[-0.02em] text-ink">{a.title}</p>
          <p className="mt-1 text-[0.71875rem] text-muted">
            <span className="font-medium text-ink">{a.why}:</span> {a.whyText}
          </p>
          <div className="mt-3 grid gap-3 @min-[25rem]:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
            <Spot step={2} n={1} on={on}>
              <div className="h-full rounded-panel border border-ink/[0.08] p-3">
                <Label>{a.reasoningLabel}</Label>
                <ul className="space-y-1.5">
                  {a.reasoning.map((t) => (
                    <li key={t} className="flex gap-1.5 text-[0.71875rem] leading-snug text-ink">
                      <span className="mt-[0.3rem] size-1.5 shrink-0 rounded-full bg-[#1e9e6a]" />
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </Spot>
            <Spot step={2} n={2} on={on}>
              <div className="h-full rounded-panel border border-ink/[0.08] bg-[#fbfbf9] p-3">
                <Label>{a.previewLabel}</Label>
                <p className="truncate font-mono text-[0.625rem] text-muted">{a.to}</p>
                <p className="mt-1 truncate text-[0.71875rem] font-semibold text-ink">{a.subject}</p>
                <p className="mt-1 line-clamp-4 text-[0.6875rem] leading-relaxed text-muted">{a.body}</p>
                <p className="mt-1.5 inline-flex rounded border border-ink/10 bg-white px-1.5 py-0.5 font-mono text-[0.625rem] text-ink">
                  {a.attachment}
                </p>
              </div>
            </Spot>
          </div>
          <Spot step={2} n={3} on={on} className="mt-3 inline-block">
            <div className="flex items-center gap-1.5 p-0.5">
              <span className="inline-flex h-8 items-center rounded-full bg-action px-3.5 text-[0.75rem] font-medium text-white">
                {a.approve}
              </span>
              <span className="inline-flex h-8 items-center rounded-full border border-ink/15 px-3 text-[0.75rem] font-medium text-ink">
                {a.edit}
              </span>
              <span className="inline-flex h-8 items-center rounded-full px-2.5 text-[0.75rem] font-medium text-muted">{a.reject}</span>
            </div>
          </Spot>
        </div>
      </div>
    </div>
  );
}

/* ---------------- 4 · Shipments ---------------- */

export function ShipmentsPane({ on = false }: { on?: boolean }) {
  const s = m.shipments;
  return (
    <div className="@container flex h-full flex-col p-4">
      <div className="mb-3 flex items-center justify-between gap-3">
        <p className="text-[1.0625rem] font-semibold tracking-[-0.02em] text-ink">{s.title}</p>
        <Spot step={3} n={1} on={on}>
          <div className="flex rounded-lg bg-[#f1f1ee] p-0.5 text-[0.6875rem] font-medium">
            {s.views.map((v, i) => (
              <span
                key={v}
                className={`rounded-md px-2.5 py-1 ${i === 0 ? "bg-white text-ink shadow-[0_1px_2px_rgb(15_21_32/0.1)]" : "text-muted"}`}
              >
                {v}
              </span>
            ))}
          </div>
        </Spot>
      </div>
      <div className="grid grid-cols-2 gap-2 @md:grid-cols-3 @3xl:grid-cols-4">
        {s.columns.map((col, ci) => (
          <div
            key={col.stage}
            className={`min-w-0 rounded-panel bg-[#f4f4f1] p-1.5 ${ci === 3 ? "@md:hidden @3xl:block" : ""}`}
          >
            <p className="flex items-center justify-between px-1 pb-1.5 pt-0.5 text-[0.6875rem] font-medium text-ink">
              {col.stage}
              <span className="font-mono text-[0.625rem] text-muted">{col.cards.length}</span>
            </p>
            <div className="space-y-1.5">
              {col.cards.map((c) => {
                const card = (
                  <div
                    className={`rounded-lg border bg-white p-2 shadow-[0_1px_2px_rgb(15_21_32/0.05)] ${
                      "alert" in c && c.alert ? "border-coral/60" : "border-ink/[0.07]"
                    }`}
                  >
                    <p className="font-mono text-[0.625rem] font-medium text-ink">{c.ref}</p>
                    <p className="truncate text-[0.6875rem] font-medium text-ink">{c.buyer}</p>
                    <p className="truncate font-mono text-[0.5625rem] text-muted">{c.route}</p>
                    <p
                      className={`mt-1 line-clamp-2 text-[0.625rem] leading-snug ${
                        "alert" in c && c.alert ? "text-[#9a3a1f]" : "text-muted"
                      }`}
                    >
                      {c.note}
                    </p>
                  </div>
                );
                return "alert" in c && c.alert ? (
                  <Spot key={c.ref} step={3} n={3} on={on}>
                    {card}
                  </Spot>
                ) : (
                  <div key={c.ref}>{card}</div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
      <Spot step={3} n={2} on={on} className="mt-3">
        <div className="rounded-panel border border-ink/[0.08] p-3">
          <div className="mb-2 flex items-center justify-between gap-2">
            <Label>{s.timelineLabel}</Label>
            <Chip tone="coral" className="py-0! text-[0.625rem]!">
              {s.timelineAlert}
            </Chip>
          </div>
          <ol className="relative grid" style={{ gridTemplateColumns: `repeat(${s.timeline.length}, minmax(0, 1fr))` }}>
            <span aria-hidden className="absolute left-[10%] right-[10%] top-[3px] h-px bg-action/40" />
            {s.timeline.map((t, i) => (
              <li key={t} className="relative flex min-w-0 flex-col items-center text-center">
                <span className={`size-2 rounded-full ring-2 ring-white ${i < s.timeline.length - 1 ? "bg-action" : "bg-coral"}`} />
                <span className="mt-1.5 max-w-full break-words text-[0.5625rem] leading-tight text-ink">{t}</span>
              </li>
            ))}
          </ol>
        </div>
      </Spot>
    </div>
  );
}

export const panes = [OperationsPane, ReviewPane, ApprovalsPane, ShipmentsPane];

/* ---------------- real screenshot (when provided) ---------------- */

export function TourImage({ step, index, on = false }: { step: TourStep; index: number; on?: boolean }) {
  const img = step.image;
  if (!img) return null;
  const base = img.src.replace(/\.[a-z0-9]+$/i, "");
  return (
    <div className="relative">
      <picture>
        <source type="image/avif" srcSet={`${base}.avif`} />
        <source type="image/webp" srcSet={`${base}.webp`} />
        <img
          src={img.src}
          alt={img.alt}
          width={img.width}
          height={img.height}
          loading="lazy"
          decoding="async"
          className="block h-auto w-full rounded-card"
        />
      </picture>
      {step.hotspots?.map((h, i) => (
        <div
          key={h.label}
          className="absolute"
          style={{ left: `${h.x * 100}%`, top: `${h.y * 100}%`, width: `${h.w * 100}%`, height: `${h.h * 100}%` }}
        >
          <Spot step={index} n={i + 1} on={on} className="h-full w-full">
            <span className="sr-only">{h.label}</span>
          </Spot>
        </div>
      ))}
    </div>
  );
}
