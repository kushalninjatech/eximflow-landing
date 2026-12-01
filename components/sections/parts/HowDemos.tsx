import { howItWorks } from "@/content/sections";
import { Check, Paperclip, Sparkle } from "./Icons";

/*
 * Looping UI demos for "How it works". Pure CSS keyframes on one 10 s cycle.
 * Base styles are the *finished* state, so reduced motion (animation: none) shows a complete card.
 * `.hiw-demo[data-play]` (set by PlayWhenVisible) runs them; off-screen they pause.
 */

const CYCLE = "10s";

/** Fade/rise in between `a`% and `b`%, hold, fade out near the end of the cycle. */
function rise(name: string, a: number, b: number) {
  return `@keyframes ${name}{0%,${a}%{opacity:0;transform:translateY(8px)}${b}%,90%{opacity:1;transform:none}97%,100%{opacity:0;transform:none}}`;
}
/** Left-to-right typing reveal. */
function type(name: string, a: number, b: number) {
  return `@keyframes ${name}{0%,${a}%{clip-path:inset(0 100% 0 0)}${b}%,90%{clip-path:inset(0 0 0 0);opacity:1}97%,100%{clip-path:inset(0 0 0 0);opacity:0}}`;
}

const d = howItWorks.demo;

const css = [
  `.hiw-demo [class*="hiw-"]{animation-duration:${CYCLE};animation-iteration-count:infinite;animation-timing-function:cubic-bezier(.16,1,.3,1);animation-fill-mode:both}`,
  `.js .hiw-demo:not([data-play]) *{animation-play-state:paused!important}`,
  // 1 · reads
  rise("hiw-k-mail", 0, 6),
  `.hiw-mail{animation-name:hiw-k-mail}`,
  rise("hiw-k-panel", 16, 24),
  `.hiw-panel{animation-name:hiw-k-panel}`,
  ...d.inbox.summary.map((_, i) => type(`hiw-k-sum${i}`, 26 + i * 10, 34 + i * 10)),
  ...d.inbox.summary.map((_, i) => `.hiw-sum${i}{animation-name:hiw-k-sum${i};animation-timing-function:steps(18,end)!important}`),
  rise("hiw-k-link", 60, 66),
  `.hiw-link{animation-name:hiw-k-link}`,
  `@keyframes hiw-k-ping{0%{transform:scale(1);opacity:.6}70%,100%{transform:scale(2.6);opacity:0}}`,
  `.hiw-ping{animation:hiw-k-ping 1.6s cubic-bezier(.16,1,.3,1) infinite!important}`,
  // 2 · prepares and checks
  ...d.document.fields.map((_, i) => type(`hiw-k-f${i}`, 6 + i * 7, 12 + i * 7)),
  ...d.document.fields.map((_, i) => `.hiw-f${i}{animation-name:hiw-k-f${i};animation-timing-function:steps(14,end)!important}`),
  `@keyframes hiw-k-scan{0%,46%{opacity:0;transform:translateY(0)}48%{opacity:1}62%{opacity:1;transform:translateY(var(--scan-h,150px))}64%,100%{opacity:0;transform:translateY(var(--scan-h,150px))}}`,
  `.hiw-scan{opacity:0;animation-name:hiw-k-scan;animation-timing-function:linear!important}`,
  `@keyframes hiw-k-flag{0%,62%{box-shadow:inset 0 0 0 1px rgb(31 42 58/.08);background:#f4f4f1}66%,90%{box-shadow:inset 0 0 0 1.5px #f97d5b;background:#fff4f0}97%,100%{box-shadow:inset 0 0 0 1px rgb(31 42 58/.08);background:#f4f4f1}}`,
  `.hiw-flag{box-shadow:inset 0 0 0 1.5px #f97d5b;background:#fff4f0;animation-name:hiw-k-flag}`,
  rise("hiw-k-finding", 66, 72),
  `.hiw-finding{animation-name:hiw-k-finding}`,
  rise("hiw-k-checked", 64, 68),
  `.hiw-checked{animation-name:hiw-k-checked}`,
  // 3 · approve
  ...d.approval.reasons.map((_, i) => `@keyframes hiw-k-r${i}{0%,${6 + i * 6}%{opacity:0;transform:scale(.4)}${10 + i * 6}%,90%{opacity:1;transform:none}97%,100%{opacity:0}}`),
  ...d.approval.reasons.map((_, i) => `.hiw-r${i}{animation-name:hiw-k-r${i}}`),
  `@keyframes hiw-k-track{0%,36%{background:#d4d6da}42%,92%{background:#1673c8}98%,100%{background:#d4d6da}}`,
  `.hiw-track{background:#1673c8;animation-name:hiw-k-track}`,
  `@keyframes hiw-k-knob{0%,36%{transform:translateX(0)}42%,92%{transform:translateX(14px)}98%,100%{transform:translateX(0)}}`,
  `.hiw-knob{transform:translateX(14px);animation-name:hiw-k-knob}`,
  `@keyframes hiw-k-press{0%,56%{transform:none}58%{transform:scale(.95)}61%,100%{transform:none}}`,
  `.hiw-press{animation-name:hiw-k-press}`,
  `@keyframes hiw-k-label{0%,59%{opacity:1}62%,92%{opacity:0}97%,100%{opacity:1}}`,
  `.hiw-label{animation-name:hiw-k-label}`,
  `@keyframes hiw-k-sent{0%,59%{opacity:0;transform:translateY(6px)}63%,92%{opacity:1;transform:none}97%,100%{opacity:0}}`,
  `.hiw-sent{opacity:0;animation-name:hiw-k-sent}`,
  `@keyframes hiw-k-cursor{0%,30%{opacity:0;transform:translate(40px,40px)}36%{opacity:1;transform:translate(0,0)}40%{transform:translate(0,0) scale(.85)}44%{transform:translate(0,0)}50%{transform:translate(-6px,46px)}57%{transform:translate(-6px,46px)}58%{transform:translate(-6px,46px) scale(.85)}61%{transform:translate(-6px,46px)}70%,100%{opacity:0;transform:translate(-6px,46px)}}`,
  `.hiw-cursor{opacity:0;animation-name:hiw-k-cursor}`,
  `@media (prefers-reduced-motion:reduce){.hiw-demo *{animation:none!important}}`,
].join("\n");

export function HowDemoStyles() {
  return (
    <style href="eximflow-hiw" precedence="medium">
      {css}
    </style>
  );
}

const stage =
  "hiw-demo relative h-[360px] overflow-hidden rounded-t-card border-b border-ink/[0.06] " +
  "bg-[radial-gradient(120%_90%_at_50%_0%,rgb(10_210_238/0.10),transparent_60%),linear-gradient(#fbfbf9,#f4f4f1)]";

const dotGrid =
  "pointer-events-none absolute inset-0 opacity-60 [background-image:radial-gradient(rgb(31_42_58/0.09)_1px,transparent_1px)] [background-size:16px_16px] [mask-image:linear-gradient(to_bottom,black,transparent_85%)]";

/* ---------------- 1 · It reads ---------------- */

export function ReadsDemo() {
  const m = d.inbox;
  return (
    <div className="absolute inset-0 p-5">
      <div aria-hidden className={dotGrid} />
      <div className="hiw-mail relative rounded-panel border border-ink/[0.08] bg-white p-3.5 shadow-[0_12px_32px_-18px_rgb(15_21_32/0.35)]">
        <div className="flex items-center gap-2.5">
          <span className="relative grid size-8 shrink-0 place-items-center rounded-full bg-navy font-mono text-[0.6875rem] font-medium text-white">
            {m.initials}
            <span className="absolute -right-0.5 -top-0.5 size-2.5 rounded-full border-2 border-white bg-action" />
            <span className="hiw-ping absolute -right-0.5 -top-0.5 size-2.5 rounded-full bg-action" />
          </span>
          <div className="min-w-0 flex-1">
            <div className="flex items-baseline justify-between gap-2">
              <p className="truncate text-[0.8125rem] font-semibold text-ink">{m.from}</p>
              <p className="shrink-0 font-mono text-[0.6875rem] text-muted">{m.time}</p>
            </div>
            <p className="truncate text-[0.8125rem] font-medium text-ink">{m.subject}</p>
          </div>
        </div>
        <p className="mt-2 line-clamp-1 text-[0.75rem] text-muted">{m.preview}</p>
        <p className="mt-2.5 inline-flex items-center gap-1.5 rounded-md border border-ink/10 bg-paper px-2 py-1 font-mono text-[0.6875rem] text-ink">
          <Paperclip className="size-3" />
          {m.attachment}
        </p>
      </div>

      <div className="hiw-panel relative mt-3 rounded-panel bg-navy p-3.5 text-white shadow-[0_18px_40px_-20px_rgb(15_21_32/0.8)] ring-1 ring-white/10">
        <p className="flex items-center gap-1.5 font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-cyan">
          <Sparkle className="size-3.5" />
          {m.summaryLabel}
        </p>
        <ul className="mt-2.5 space-y-1.5">
          {m.summary.map((line, i) => (
            <li key={line} className={`hiw-sum${i} flex items-center gap-2 text-[0.8125rem] text-white/90`}>
              <span className="size-1 shrink-0 rounded-full bg-cyan" />
              {line}
            </li>
          ))}
        </ul>
        <p className="hiw-link mt-3 inline-flex items-center gap-2 rounded-md bg-white/10 px-2 py-1 font-mono text-[0.6875rem] text-white/85">
          {m.linkedLabel}
          <span className="text-cyan">{m.linked}</span>
        </p>
      </div>
    </div>
  );
}

/* ---------------- 2 · It prepares and checks ---------------- */

export function ChecksDemo() {
  const m = d.document;
  return (
    <div className="absolute inset-0 p-5">
      <div aria-hidden className={dotGrid} />
      <div className="relative rounded-panel border border-ink/[0.08] bg-white p-3.5 shadow-[0_12px_32px_-18px_rgb(15_21_32/0.35)]">
        <div className="flex items-center justify-between gap-2 border-b border-ink/[0.07] pb-2.5">
          <p className="min-w-0">
            <span className="block truncate font-mono text-[0.6875rem] font-medium uppercase tracking-[0.12em] text-ink">{m.label}</span>
            <span className="block font-mono text-[0.625rem] text-muted">{m.number}</span>
          </p>
          <span className="shrink-0 rounded bg-[#fff3d6] px-1.5 py-0.5 font-mono text-[0.625rem] font-medium text-[#7a5300]">{m.status}</span>
        </div>
        <div className="relative mt-2.5 space-y-1.5 [--scan-h:150px]">
          {m.fields.map((f, i) => (
            <div key={f.k} className="flex items-center gap-2">
              <span className="w-[4.75rem] shrink-0 text-[0.6875rem] text-muted">{f.k}</span>
              <span
                className={`flex h-6 min-w-0 flex-1 items-center rounded-md px-2 ${
                  "flagged" in f ? "hiw-flag" : "bg-paper shadow-[inset_0_0_0_1px_rgb(31_42_58/0.08)]"
                }`}
              >
                <span className={`hiw-f${i} truncate font-mono text-[0.71875rem] text-ink`}>{f.v}</span>
              </span>
            </div>
          ))}
          <span className="hiw-scan absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan to-transparent shadow-[0_0_12px_2px_rgb(10_210_238/0.55)]" />
        </div>
        <p className="hiw-checked mt-2.5 flex items-center gap-1.5 text-[0.6875rem] text-muted">
          <Check className="size-3 text-[#0a6b7a]" />
          {m.checkedAgainst}
        </p>
      </div>
      <div className="hiw-finding relative -mt-1 ml-5 mr-1 rounded-panel border border-coral/60 bg-white p-3 shadow-[0_18px_40px_-18px_rgb(249_125_91/0.55)]">
        <p className="flex items-center gap-1.5 font-mono text-[0.625rem] font-medium uppercase tracking-[0.14em] text-[#b44a2c]">
          <span className="size-1.5 rounded-full bg-coral" />
          {m.findingLabel}
        </p>
        <p className="mt-1 text-[0.8125rem] font-semibold text-ink">{m.finding}</p>
        <p className="mt-0.5 text-[0.6875rem] text-muted">{m.findingSource}</p>
      </div>
    </div>
  );
}

/* ---------------- 3 · You approve ---------------- */

export function ApproveDemo() {
  const m = d.approval;
  return (
    <div className="absolute inset-0 p-5">
      <div aria-hidden className={dotGrid} />
      <div className="relative rounded-panel border border-ink/[0.08] bg-white p-3.5 shadow-[0_12px_32px_-18px_rgb(15_21_32/0.35)]">
        <p className="inline-flex items-center gap-1.5 rounded-full bg-[#fff3d6] px-2 py-0.5 text-[0.6875rem] font-medium text-[#7a5300]">
          <span className="size-1.5 rounded-full bg-[#f5a524]" />
          {m.badge}
        </p>
        <p className="mt-2 text-[0.875rem] font-semibold leading-snug text-ink">{m.title}</p>
        <p className="mt-2.5 font-mono text-[0.625rem] uppercase tracking-[0.14em] text-muted">{m.reasonsLabel}</p>
        <ul className="mt-1.5 space-y-1">
          {m.reasons.map((r, i) => (
            <li key={r} className="flex items-center gap-2 text-[0.75rem] text-ink">
              <span className={`hiw-r${i} grid size-4 shrink-0 place-items-center rounded-full bg-[#e3f1fb] text-action`}>
                <Check className="size-2.5" strokeWidth={2.4} />
              </span>
              {r}
            </li>
          ))}
        </ul>
        <p className="mt-2.5 line-clamp-2 rounded-md bg-paper px-2.5 py-2 text-[0.71875rem] leading-relaxed text-muted">{m.preview}</p>

        <div className="relative mt-3 flex items-center gap-2.5">
          <span className="hiw-track relative h-[18px] w-8 shrink-0 rounded-full">
            <span className="hiw-knob absolute left-0.5 top-0.5 size-3.5 rounded-full bg-white shadow-[0_1px_3px_rgb(0_0_0/0.25)]" />
          </span>
          <span className="text-[0.75rem] font-medium text-ink">{m.toggle}</span>
        </div>

        <div className="relative mt-3 flex items-center gap-2">
          <span className="hiw-press relative inline-flex h-8 items-center justify-center rounded-full bg-action px-3.5 text-[0.75rem] font-medium text-white">
            <span className="hiw-label">{m.approve}</span>
            <span className="hiw-sent absolute inset-0 flex items-center justify-center gap-1 rounded-full bg-[#0f7a4f]">
              <Check className="size-3" strokeWidth={2.4} />
              {m.sent}
            </span>
          </span>
          <span className="inline-flex h-8 items-center rounded-full border border-ink/15 px-3 text-[0.75rem] font-medium text-ink">
            {m.edit}
          </span>
          {/* pointer that flips the switch, then presses the button */}
          <svg
            viewBox="0 0 16 20"
            className="hiw-cursor pointer-events-none absolute -top-[2.4rem] left-[0.6rem] h-5 w-4 drop-shadow-[0_2px_3px_rgb(0_0_0/0.3)]"
          >
            <path d="M1 1l13 9.5-5.6 1.1 3.2 6.4-2.4 1.2-3.2-6.4L1 17z" fill="#1f2a3a" stroke="#fff" strokeWidth="1.2" />
          </svg>
        </div>
      </div>
    </div>
  );
}

export const demoStage = stage;
