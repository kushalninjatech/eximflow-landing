import type { CSSProperties, ReactNode } from "react";
import { purser, sampleNote, type AnswerPart, type CiteKind, type Thread } from "@/content/ai";
import { LogoMark } from "@/components/ui/Logo";
import { AiMark } from "./AiMark";
import { Frame } from "./Frame";
import { PlayOnce } from "./PlayOnce";

/*
 * Purser, asked by the visitor. Three real exporter questions sit above a faithful HTML rendition of the
 * Purser page (web app, light theme). They are native radios: click or arrow keys pick one, and `:has()`
 * shows that conversation; no JavaScript beyond PlayOnce. Each answer arrives the way the app shows it:
 * "Working on it…", then the answer line by line while its cited records appear in the sources rail.
 * The first answer plays once, the first time the block is in view; reduced motion shows answers at once.
 * Transform/opacity only.
 */
const n = purser.threads.length;
const others = Array.from({ length: n - 1 }, (_, i) => i + 1);
export const purserCss = `
.pq{display:none}
.pq[data-q="0"]{display:contents}
.pw:has(.pq-in:checked:not(#pq-0)) .pq[data-q="0"]{display:none}
${others.map((i) => `.pw:has(#pq-${i}:checked) .pq[data-q="${i}"]`).join(",")}{display:contents}
.pq-tab{cursor:pointer;transition:background-color .2s ease,color .2s ease,border-color .2s ease}
.pq-tab:hover{border-color:rgb(255 255 255/.4)}
.pq-in:checked+.pq-tab{background:#fff;color:var(--color-navy-ink);border-color:#fff}
.pq-in:focus-visible+.pq-tab{outline:2px solid var(--color-cyan);outline-offset:3px}
.pw-think,.pw-empty{display:none}
.pw[data-armed] .pw-think{display:flex}
.pw[data-armed] .pw-empty{display:block}
.pw[data-armed] .pw-a,.pw[data-armed] .pw-src{opacity:0}
@media (prefers-reduced-motion:no-preference){
  .pw[data-play] .pw-think{animation:pw-out .3s ease .9s both}
  .pw[data-play] .pw-empty{animation:pw-out .2s ease 1.2s both}
  .pw[data-play] .pw-a{animation:pw-in .7s var(--ease-out-expo) both;animation-delay:calc(1s + var(--i)*.3s)}
  .pw[data-play] .pw-src{animation:pw-in .55s var(--ease-out-expo) both;animation-delay:calc(1.3s + var(--i)*.25s)}
  .pw[data-play] .pw-chip::after{animation:pw-ring 1.2s ease-out both;animation-delay:calc(1.3s + var(--i)*.25s)}
}
.pw-chip{position:relative}
.pw-chip::after{content:"";position:absolute;inset:-3px;border-radius:9px;box-shadow:0 0 0 2px rgb(10 210 238/.55),0 0 14px rgb(10 210 238/.45);opacity:0;pointer-events:none}
@keyframes pw-in{from{opacity:0;transform:translate3d(0,8px,0)}to{opacity:1;transform:none}}
@keyframes pw-out{to{opacity:0}}
@keyframes pw-ring{0%{opacity:0}25%{opacity:1}100%{opacity:0}}
`;

const iv = (k: number) => ({ "--i": k }) as CSSProperties;

const icon = {
  ship: <path d="M3 17h18l-2 4H5zM6 17V9h12v8M9 9V5h6v4" />,
  doc: <path d="M7 3h7l5 5v13H7zM14 3v5h5" />,
  inv: (
    <>
      <rect x="3" y="6" width="18" height="12" rx="2" />
      <path d="M7 10h4M7 14h7" />
    </>
  ),
  party: <path d="M4 21V5l8-2v18M12 9l8 2v10M4 21h16M8 8v.01M8 12v.01M8 16v.01M16 14v.01M16 17v.01" />,
} satisfies Record<CiteKind, ReactNode>;

/** A cited record, as the app renders it inside an answer and in the sources rail. */
function Cite({ kind, children, className = "", style }: { kind: CiteKind; children: ReactNode; className?: string; style?: CSSProperties }) {
  const mono = kind === "ship" || kind === "inv";
  return (
    <span
      style={style}
      className={`inline-flex h-[22px] max-w-full items-center gap-1 rounded-[6px] border border-action/25 bg-action/[0.06] px-1.5 align-[-5px] text-[12.5px] font-medium leading-none text-action ${className}`}
    >
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden className="shrink-0 opacity-70">
        {icon[kind]}
      </svg>
      <span className={`truncate ${mono ? "font-mono text-[11.5px]" : ""}`}>{children}</span>
    </span>
  );
}

function Parts({ parts }: { parts: readonly AnswerPart[] }) {
  return (
    <>
      {parts.map((p, k) =>
        "text" in p ? (
          <span key={k}>{p.text}</span>
        ) : (
          <Cite key={k} kind={p.kind} className="mx-0.5">
            {p.cite}
          </Cite>
        ),
      )}
    </>
  );
}

function Kbd({ children }: { children: ReactNode }) {
  return <kbd className="grid h-5 min-w-5 place-items-center rounded-[5px] border border-line bg-paper px-1 font-sans text-[11px] text-muted">{children}</kbd>;
}

function DraftCard({ d, compact = false }: { d: NonNullable<Thread["draft"]>; compact?: boolean }) {
  return (
    <div className={`rounded-[12px] border border-line bg-white ${compact ? "p-3.5" : "flex items-center gap-3 px-4 py-3.5"}`}>
      {!compact && <AiMark size={20} />}
      <div className="min-w-0 flex-1">
        <p className="flex items-center gap-2 text-[11.5px] font-medium uppercase tracking-[0.04em] text-muted">
          {d.kind}
          <span className="flex items-center gap-1 normal-case tracking-normal text-ink/80">
            <span aria-hidden className="size-1.5 rounded-full bg-coral" />
            {d.status}
          </span>
        </p>
        <p className="mt-1 text-[13.5px] font-medium leading-[19px]">{d.title}</p>
      </div>
      <span aria-hidden className={`flex shrink-0 items-center justify-center gap-1.5 rounded-[8px] border border-line px-3 py-1.5 text-[13px] font-medium ${compact ? "mt-3" : "@max-[36rem]:hidden"}`}>
        {d.action} <span>→</span>
      </span>
    </div>
  );
}

/** One conversation: the chat column body. Its pieces animate in when it is shown. */
function ThreadBody({ th }: { th: Thread }) {
  const a = purser.app;
  let k = 0;
  return (
    <>
      <div className="flex justify-end">
        <p className="max-w-[85%] rounded-[16px] rounded-br-[6px] bg-paper/70 px-4 py-2.5 text-[14.5px] leading-[22px] ring-1 ring-line/70">
          <span className="sr-only">Question: </span>
          {th.question}
        </p>
      </div>
      <article aria-label={`${a.author}'s answer`} className="mt-6">
        <div className="flex items-center gap-2">
          <AiMark size={18} />
          <span className="text-[13px] font-semibold">{a.author}</span>
          <time className="text-[12px] tabular-nums text-muted">{a.time}</time>
        </div>
        <div className="relative mt-2 @min-[48rem]:ps-[26px]">
          <p aria-hidden className="pw-think absolute top-0 items-center gap-2 text-[13px] text-muted">
            <span className="flex gap-1">
              <span className="size-1.5 rounded-full bg-cyan" />
              <span className="size-1.5 rounded-full bg-blue" />
              <span className="size-1.5 rounded-full bg-coral" />
            </span>
            {a.thinking}
          </p>
          <p aria-hidden className="pw-a flex items-center gap-1.5 text-[12px] text-muted" style={iv(k++)}>
            <span className="text-[10px]">›</span>
            {th.checked}
          </p>
          <div className="mt-3 flex flex-col gap-3 text-[14.5px] leading-[24px]">
            {th.blocks.map((b, bi) =>
              "p" in b ? (
                <p key={bi} className="pw-a" style={iv(k++)}>
                  <Parts parts={b.p} />
                </p>
              ) : (
                <ul key={bi} className="flex list-disc flex-col gap-1.5 ps-5 marker:text-ink/40">
                  {b.ul.map((li, li_) => (
                    <li key={li_} className="pw-a ps-1" style={iv(k++)}>
                      <Parts parts={li} />
                    </li>
                  ))}
                </ul>
              ),
            )}
          </div>
          {th.draft && (
            <div className="pw-a mt-4" style={iv(k++)}>
              <p className="mb-2 text-[12.5px] text-muted">{th.draft.label}</p>
              <DraftCard d={th.draft} />
            </div>
          )}
          {/* Sources inline when the rail is hidden (narrow windows), as in the app. */}
          <div className="pw-a mt-4 flex flex-wrap gap-1.5 @min-[50rem]:hidden" style={iv(k++)}>
            {th.sources.flatMap((g) =>
              g.items.map((s) => (
                <Cite key={s} kind={g.kind}>
                  {s}
                </Cite>
              )),
            )}
          </div>
        </div>
      </article>
    </>
  );
}

/** One conversation: the sources rail. */
function ThreadSources({ th }: { th: Thread }) {
  let k = 0;
  return (
    <div className="relative mt-3">
      <p aria-hidden className="pw-empty absolute top-0 text-[13px] text-muted">
        {purser.app.sourcesEmpty}
      </p>
      {th.sources.map((g, gi) => (
        <div key={g.label} className={gi ? "mt-5" : ""}>
          <p className="pw-src text-[12.5px] font-medium text-ink/80" style={iv(k)}>
            {g.label}
          </p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {g.items.map((s) => (
              <Cite key={s} kind={g.kind} className="pw-src pw-chip" style={iv(k++)}>
                {s}
              </Cite>
            ))}
          </div>
        </div>
      ))}
      {th.draft && (
        <div className="pw-src mt-5" style={iv(k++)}>
          <p className="mb-2 text-[12.5px] font-medium text-ink/80">{th.draft.label}</p>
          <DraftCard d={th.draft} compact />
        </div>
      )}
    </div>
  );
}

export function PurserDemo() {
  const a = purser.app;
  const threads = purser.threads;
  return (
    <PlayOnce className="pw">
      <fieldset className="min-w-0">
        <legend className="mb-4 text-[0.9375rem] font-medium text-white/72">{purser.askLabel}</legend>
        <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap">
          {threads.map((th, i) => (
            <span key={th.question} className="contents">
              <input type="radio" name="pq" id={`pq-${i}`} value={i} defaultChecked={i === 0} className="pq-in sr-only" />
              <label
                htmlFor={`pq-${i}`}
                className="pq-tab flex items-center gap-2.5 rounded-[14px] border sm:rounded-full border-white/15 py-2.5 pe-5 ps-3 text-left text-[0.9375rem] font-medium leading-snug text-white sm:text-[1rem]"
              >
                <AiMark size={18} />
                {th.question}
              </label>
            </span>
          ))}
        </div>
      </fieldset>

      <Frame className="mt-5 sm:mt-6" url={a.url} note={sampleNote} label={purser.figureLabel}>
        <div className="@container bg-paper font-sans text-ink">
          {/* App top bar (decorative chrome) */}
          <div aria-hidden className="flex h-12 items-center gap-3 px-3 @min-[48rem]:px-4">
            <LogoMark size={16} className="shrink-0" />
            <p className="flex min-w-0 items-center gap-1.5 text-[13px]">
              {a.crumbs.map((c, k) => (
                <span key={c} className="flex items-center gap-1.5 text-muted">
                  {k > 0 && <span className="text-ink/40">›</span>}
                  {c}
                </span>
              ))}
              {threads.map((th, i) => (
                <span key={th.question} data-q={i} className="pq">
                  <span className="flex min-w-0 items-center gap-1.5 @max-[40rem]:hidden">
                    <span className="text-ink/40">›</span>
                    <span className="truncate font-medium text-ink">{th.question}</span>
                  </span>
                </span>
              ))}
            </p>
            <div className="ml-auto flex shrink-0 items-center gap-2.5">
              <span className="hidden h-8 w-[17rem] items-center gap-2 rounded-[8px] border border-line bg-white px-2.5 text-[13px] text-muted @min-[72rem]:flex">
                <span className="text-ink/50">#</span>
                <span className="truncate">{a.lookup}</span>
                <span className="ml-auto">
                  <Kbd>⌘K</Kbd>
                </span>
              </span>
              <span className="hidden items-center gap-2 text-[13px] font-medium @min-[56rem]:flex">
                <span className="grid size-6 place-items-center rounded-full bg-action text-[11px] font-semibold text-white">{a.waiting.count}</span>
                {a.waiting.label}
              </span>
              <span className="flex h-8 items-center gap-2 rounded-[8px] border border-line bg-white px-2.5 text-[13px] font-medium">
                <AiMark size={14} />
                {a.ask}
                <span className="hidden gap-0.5 @min-[30rem]:flex">
                  <Kbd>⌘</Kbd>
                  <Kbd>J</Kbd>
                </span>
              </span>
              <span className="grid size-7 place-items-center rounded-full bg-action/10 text-[11px] font-semibold text-ink">{a.avatar}</span>
            </div>
          </div>

          {/* Main panel */}
          <div className="mx-2 mb-2 flex overflow-hidden rounded-[12px] border border-line bg-white @min-[48rem]:mx-3 @min-[48rem]:mb-3 @min-[60rem]:h-[32rem]">
            {/* Conversations */}
            <div aria-hidden className="hidden w-[15rem] shrink-0 flex-col border-r border-line p-2.5 @min-[66rem]:flex">
              <span className="flex h-9 items-center justify-center gap-2 rounded-[8px] border border-line text-[13.5px] font-medium">
                <span className="text-[15px] leading-none">+</span> {a.newConversation}
              </span>
              <span className="mt-2 flex h-8 items-center gap-2 rounded-[8px] border border-line px-2.5 text-[13px] text-muted">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                  <circle cx="11" cy="11" r="6" />
                  <path d="M20 20l-4.5-4.5" />
                </svg>
                {a.searchConversations}
              </span>
              <div className="mt-4">
                <p className="px-3 text-[12px] text-muted">{a.today}</p>
                {threads.map((th, i) => (
                  <div key={th.question} data-q={i} className="pq">
                    <div className="mt-1 rounded-[8px] bg-line/70 px-3 py-2">
                      <p className="truncate text-[13.5px] font-medium">{th.question}</p>
                      <p className="mt-0.5 text-[12px] text-muted">{a.now}</p>
                    </div>
                  </div>
                ))}
              </div>
              {a.history.map((g) => (
                <div key={g.group} className="mt-4">
                  <p className="px-3 text-[12px] text-muted">{g.group}</p>
                  {g.items.map((h) => (
                    <div key={h.title} className="mt-1 px-3 py-2">
                      <p className="truncate text-[13.5px] font-medium">{h.title}</p>
                      <p className="mt-0.5 text-[12px] text-muted">
                        {"skill" in h && h.skill && <span>✧ {a.skillLabel} · </span>}
                        {h.meta}
                      </p>
                    </div>
                  ))}
                </div>
              ))}
              <p className="mt-auto border-t border-line px-3 pt-3 text-[12.5px] text-muted">› {a.archived}</p>
            </div>

            {/* Thread */}
            <div className="flex min-w-0 flex-1 flex-col">
              <div aria-hidden className="flex h-12 shrink-0 items-center gap-3 border-b border-line px-4 @min-[48rem]:px-6">
                {threads.map((th, i) => (
                  <span key={th.question} data-q={i} className="pq">
                    <span className="truncate text-[15px] font-semibold">{th.question}</span>
                  </span>
                ))}
                <span className="ml-auto text-muted">···</span>
              </div>
              <div className="min-h-0 flex-1 px-4 py-5 @min-[48rem]:px-6 @min-[48rem]:py-6">
                {threads.map((th, i) => (
                  <div key={th.question} data-q={i} className="pq">
                    <ThreadBody th={th} />
                  </div>
                ))}
              </div>
              <div aria-hidden className="shrink-0 px-4 pb-4 @min-[48rem]:px-6">
                <div className="flex h-12 items-center rounded-[12px] border border-line bg-white pe-2 ps-4 text-[14.5px] text-muted shadow-[0_1px_2px_rgb(0_0_0/0.04)]">
                  {a.composer}
                  <span className="ml-auto grid size-8 place-items-center rounded-[8px] bg-ink/25 text-white">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden>
                      <path d="M12 19V5M6 11l6-6 6 6" />
                    </svg>
                  </span>
                </div>
                <p className="mt-2 hidden text-[12px] text-muted @min-[40rem]:block">{a.composerHint}</p>
              </div>
            </div>

            {/* Sources rail */}
            <div className="hidden w-[18rem] shrink-0 flex-col border-l border-line p-5 @min-[50rem]:flex">
              <p className="text-[13px] font-medium text-muted">{a.sourcesTitle}</p>
              {threads.map((th, i) => (
                <div key={th.question} data-q={i} className="pq">
                  <ThreadSources th={th} />
                </div>
              ))}
              <p className="mt-auto pt-6 text-[12px] leading-[18px] text-muted">{a.rule}</p>
            </div>
          </div>
        </div>
      </Frame>
    </PlayOnce>
  );
}
