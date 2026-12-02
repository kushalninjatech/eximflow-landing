import type { CSSProperties, ReactNode, SVGProps } from "react";
import { ProductShot } from "@/components/ui/ProductShot";
import { howItWorks, type CheckFinding, type InboxThread } from "@/content/sections";
import { Chat, Check, Mail, Sparkle } from "../parts/Icons";

/*
 * The app window for "How it works", one state per step, rebuilt in HTML from the web app's own
 * components (inbox smart card, document check, approval detail) and its light theme. The product
 * palette lives on `.pui` as `--p-*` variables (how-css.ts); coral/cyan only appear in the AI mark.
 * Pure server markup. `.hb` + `at(n)` marks an element that appears at beat n of the pinned story
 * (see how-css.ts); outside the pinned layout everything renders in its finished state.
 */

const w = howItWorks.window;

const at = (n: number) => ({ "--at": n }) as CSSProperties;
const cx = (...c: (string | false | undefined)[]) => c.filter(Boolean).join(" ");

/* ---------------- small product icons (stroke, like the app's) ---------------- */

function I({ d, ...p }: SVGProps<SVGSVGElement> & { d: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.4} strokeLinecap="round" strokeLinejoin="round" aria-hidden {...p}>
      <path d={d} />
    </svg>
  );
}
const LinkIcon = (p: SVGProps<SVGSVGElement>) => <I d="M6.6 9.4l2.8-2.8M7.4 4.6l.9-.9a2.6 2.6 0 013.7 3.7l-.9.9M8.6 11.4l-.9.9a2.6 2.6 0 01-3.7-3.7l.9-.9" {...p} />;
const Send = (p: SVGProps<SVGSVGElement>) => <I d="M14 2L7.2 8.8M14 2l-4.3 12-2.5-5.2L2 6.3z" {...p} />;
const Doc = (p: SVGProps<SVGSVGElement>) => <I d="M9.5 1.8H4.6a1 1 0 00-1 1v10.4a1 1 0 001 1h6.8a1 1 0 001-1V4.6zM9.5 1.8v2.8h2.8" {...p} />;
const Chevron = (p: SVGProps<SVGSVGElement>) => <I d="M6 3.5L10.5 8 6 12.5" {...p} />;
const ChevronDown = (p: SVGProps<SVGSVGElement>) => <I d="M3.5 6l4.5 4.5L12.5 6" {...p} />;
const Pencil = (p: SVGProps<SVGSVGElement>) => <I d="M10.6 2.6l2.8 2.8-7.9 7.9H2.7v-2.8zM9.2 4l2.8 2.8" {...p} />;
const Close = (p: SVGProps<SVGSVGElement>) => <I d="M4 4l8 8M12 4l-8 8" {...p} />;
const Undo = (p: SVGProps<SVGSVGElement>) => <I d="M5.5 3.5L2.5 6.5l3 3M2.8 6.5h6.7a4 4 0 010 8H7" {...p} />;

/** The AI mark: the cyan → blue → coral gradient square. Only on AI content, as in the app. */
function AiMark({ size = 14 }: { size?: number }) {
  return (
    <span aria-hidden className="p-ai grid shrink-0 place-items-center rounded-[4.5px]" style={{ width: size, height: size }}>
      <svg viewBox="0 0 16 16" width={size} height={size}>
        <path d="M8 3.2c.35 2.45 1.35 3.45 3.8 3.8-2.45.35-3.45 1.35-3.8 3.8C7.65 8.35 6.65 7.35 4.2 7 6.65 6.65 7.65 5.65 8 3.2Z" fill="#fff" transform="translate(0 1)" />
      </svg>
    </span>
  );
}

function Kbd({ children, inverse }: { children: ReactNode; inverse?: boolean }) {
  return (
    <span
      className={cx(
        "hidden h-[18px] min-w-[18px] items-center justify-center rounded-[4px] px-1 font-mono text-[10px] @min-[40rem]:inline-flex",
        inverse ? "bg-white/15 text-white/80" : "border border-(--p-ln) text-(--p-i4)",
      )}
    >
      {children}
    </span>
  );
}

export function Dots({ className = "" }: { className?: string }) {
  return (
    <span aria-hidden className={`flex w-[42px] shrink-0 gap-1.5 ${className}`}>
      <span className="size-2.5 rounded-full bg-white/14" />
      <span className="size-2.5 rounded-full bg-white/14" />
      <span className="size-2.5 rounded-full bg-white/14" />
    </span>
  );
}

const frameShadow = "shadow-[0_0_0_1px_rgb(10_210_238/0.06),0_50px_120px_-40px_rgb(0_0_0/0.9),0_0_80px_-30px_rgb(10_210_238/0.35)]";

/** Window chrome shared by the three states in the pinned layout. Purely visual. */
export function HowFrame() {
  return (
    <div aria-hidden className="hiw-frame">
      <div className="pointer-events-none absolute -inset-x-24 -inset-y-20 bg-[radial-gradient(50%_50%_at_55%_50%,rgb(10_210_238/0.13),transparent_72%)]" />
      <div className={`relative h-full overflow-hidden rounded-card border border-white/10 bg-paper ${frameShadow}`}>
        <div className="flex h-11 items-center border-b border-white/8 bg-navy-deep px-4">
          <Dots />
        </div>
      </div>
      <p className="absolute left-1 top-[calc(100%+0.625rem)] text-[0.8125rem] text-white/70">{w.sampleData}</p>
    </div>
  );
}

/** "Approve from your phone": the real phone screenshot, beside the window in step 3 (pinned layout only). */
export function HowPhone() {
  return (
    <div aria-hidden className="hiw-phone hb" style={at(25)}>
      <div className="rounded-[30px] bg-[#0b0f17] p-[6px] shadow-[0_0_0_1px_rgb(255_255_255/0.14),0_40px_80px_-24px_rgb(0_0_0/0.95),0_0_60px_-20px_rgb(10_210_238/0.35)]">
        <div className="overflow-hidden rounded-[24px]">
          <ProductShot name={w.phone.shot} alt={w.phone.alt} sizes="184px" />
        </div>
      </div>
    </div>
  );
}

/** One state of the window: its own chrome when stacked; transparent over `HowFrame` when pinned. */
export function HowShot({ i }: { i: number }) {
  const State = [InboxState, DocumentState, ApprovalState][i];
  return (
    <div aria-hidden className="hiw-wrap mt-8 sm:mt-10">
      <div className={`hiw-shot @container overflow-hidden rounded-card border border-white/10 bg-navy-deep ${frameShadow}`}>
        <div className="hiw-bar flex h-11 items-center border-b border-white/8 px-4">
          <Dots className="hiw-dots" />
          <span className="mx-auto truncate rounded-md bg-white/[0.06] px-3 py-1 text-[0.75rem] font-medium text-white/65">{w.titles[i]}</span>
          <span className="w-[42px] shrink-0" />
        </div>
        <div className="hiw-body pui bg-paper p-2 text-ink">
          <div className="h-full overflow-hidden rounded-[12px] border border-(--p-hl) bg-white shadow-[0_1px_2px_rgb(24_24_27/0.06)]">
            <State />
          </div>
        </div>
      </div>
      <p className="hiw-note mt-2.5 text-right text-[0.8125rem] text-white/70">{w.sampleData}</p>
    </div>
  );
}

/* ---------------- 1 · It reads (Inbox + smart card) ---------------- */

function Thread({ t }: { t: InboxThread }) {
  const Icon = t.channel === "whatsapp" ? Chat : Mail;
  return (
    <li className={cx("relative flex flex-col gap-0.5 border-b border-(--p-ls) px-3.5 py-2.5", t.active && "bg-(--p-at)/60")}>
      {t.active && <span className="absolute inset-y-2 left-0 w-0.5 rounded-full bg-action" />}
      <span className="flex items-center gap-1.5">
        {t.unread && <span className="size-[7px] shrink-0 rounded-full bg-action" />}
        <Icon className="size-3.5 shrink-0 text-(--p-i4)" />
        <span className={cx("min-w-0 flex-1 truncate text-[12.5px]", t.unread ? "font-semibold text-ink" : "text-(--p-i2)")}>{t.from}</span>
        {t.count && (
          <span className="inline-flex h-4 min-w-4 items-center justify-center rounded-full border border-(--p-ls) px-1 text-[10px] font-medium text-muted">{t.count}</span>
        )}
        <span className="shrink-0 text-[11px] tabular-nums text-(--p-i4)">{t.time}</span>
      </span>
      {t.subject && <span className={cx("truncate text-[12px]", t.unread ? "font-medium text-ink" : "text-(--p-i2)")}>{t.subject}</span>}
      <span dir={t.rtl ? "rtl" : "auto"} className="line-clamp-2 text-[11.5px] leading-4 text-(--p-i4)">
        {t.preview}
      </span>
      {(t.link || t.needsLinking) && (
        <span className="mt-1 flex">
          {t.needsLinking ? (
            <span className="inline-flex h-[18px] items-center rounded-full bg-(--p-wnt) px-2 text-[10.5px] font-semibold text-(--p-wni)">{w.inbox.needsLinking}</span>
          ) : (
            <span className="inline-flex h-[18px] items-center gap-1 rounded-[5px] border border-(--p-ln) bg-(--p-sub) px-1.5 font-mono text-[10.5px] text-muted">
              <LinkIcon className="size-2.5" />
              {t.link}
            </span>
          )}
        </span>
      )}
    </li>
  );
}

function CardBlock({ title, beat, children }: { title: string; beat: number; children: ReactNode }) {
  return (
    <div className="hb" style={at(beat)}>
      <p className="mb-1 text-[11px] font-medium text-(--p-i4)">{title}</p>
      {children}
    </div>
  );
}

function InboxState() {
  const m = w.inbox;
  const c = m.card;
  return (
    <div className="flex h-full">
      <div className="hidden w-[37%] max-w-[17rem] shrink-0 flex-col border-r border-(--p-hl) @min-[38rem]:flex">
        <div className="flex items-center justify-between gap-2 px-3.5 pb-2.5 pt-3">
          <p className="text-[16px] font-semibold tracking-[-0.015em]">{m.title}</p>
          <span className="flex rounded-[7px] bg-(--p-ctl)/55 p-0.5 text-[11px] text-muted">
            {m.channels.map((ch, k) => (
              <span key={ch} className={cx("rounded-[5px] px-1.5 py-0.5", k === 0 && "bg-white font-medium text-ink shadow-[0_1px_2px_rgb(24_24_27/0.08)]")}>
                {ch}
              </span>
            ))}
          </span>
        </div>
        <ul className="min-h-0 flex-1 overflow-hidden border-t border-(--p-hl)">
          {m.threads.map((t) => (
            <Thread key={t.from} t={t} />
          ))}
        </ul>
      </div>

      <div className="min-w-0 flex-1 overflow-hidden px-4 pb-4 pt-3.5 @min-[40rem]:px-5">
        <p className="line-clamp-2 text-[15px] font-semibold leading-[21px] tracking-[-0.01em]">{m.subject}</p>
        <p className="mt-1 flex min-w-0 items-center gap-1.5 text-[12px] text-(--p-i4)">
          <Mail className="size-3.5 shrink-0" />
          {m.channel}
          <span className="truncate">{m.address}</span>
        </p>
        <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
          <span className="hb inline-flex h-7 items-center gap-1.5 rounded-[7px] border border-(--p-ln) px-2 font-mono text-[11.5px] text-action" style={at(6)}>
            <LinkIcon className="size-3" />
            {m.linkedRef}
          </span>
          <span className="p-ring-ai ml-auto inline-flex h-7 items-center gap-1.5 rounded-[7px] px-2.5 text-[12px] font-medium text-ink">
            <Sparkle className="size-3.5" />
            {m.draftWithAi}
          </span>
          <span className="inline-flex h-7 items-center gap-1.5 rounded-[7px] bg-ink px-2.5 text-[12px] font-medium text-white">
            <Send className="size-3" />
            {m.reply}
          </span>
        </div>

        <div className="p-ring-ai relative mt-3.5 rounded-[12px] shadow-[0_1px_2px_rgb(24_24_27/0.06)]">
          {/* reading… (the app's skeleton) until the card fills in */}
          <div className="hb-out absolute inset-x-3.5 top-11 space-y-2.5" style={at(1)}>
            <span className="block h-3 w-full rounded bg-(--p-ls)" />
            <span className="block h-3 w-2/3 rounded bg-(--p-ls)" />
            <span className="block h-3 w-4/5 rounded bg-(--p-ls)" />
          </div>
          <div className="flex items-center gap-2 px-3.5 pt-3">
            <AiMark size={15} />
            <p className="min-w-0 flex-1 truncate text-[13px] font-semibold">{c.intent}</p>
            <span className="hb shrink-0 text-[11.5px] tabular-nums text-(--p-i4)" style={at(1)}>
              {c.confidence}
            </span>
            <ChevronDown className="size-3.5 shrink-0 text-(--p-i4)" />
          </div>
          <div className="flex flex-col gap-3 px-3.5 pb-3.5 pt-2">
            <p className="hb text-[12.5px] leading-[18px] text-(--p-i2)" style={at(1)}>
              {c.summary}
            </p>
            <CardBlock title={c.factsLabel} beat={2}>
              <dl className="grid grid-cols-[minmax(5.5rem,auto)_1fr] gap-x-4 gap-y-1 text-[12.5px]">
                {c.facts.map((f, k) => (
                  <div key={f.k} className="contents">
                    <dt className="hb text-(--p-i4)" style={at(2 + k)}>
                      {f.k}
                    </dt>
                    <dd className="hb min-w-0" style={at(2 + k)}>
                      <span className="underline decoration-(--p-i6) decoration-dotted underline-offset-[3px]">{f.v}</span>
                    </dd>
                  </div>
                ))}
              </dl>
            </CardBlock>
            <CardBlock title={c.linkedLabel} beat={6}>
              <p className="flex items-center gap-1.5 text-[12.5px] text-(--p-i2)">
                <Check className="size-3.5 text-(--p-ok)" strokeWidth={2} />
                {c.linked}
              </p>
            </CardBlock>
            <CardBlock title={c.stepsLabel} beat={7}>
              <p className="flex flex-wrap gap-1.5">
                {c.steps.map((s) => (
                  <span key={s} className="inline-flex h-6 items-center rounded-full border border-(--p-ln) px-2.5 text-[11.5px] text-(--p-i2)">
                    {s}
                  </span>
                ))}
              </p>
            </CardBlock>
          </div>
        </div>

        <div className="mt-3 rounded-[12px] border border-(--p-hl) px-3.5 py-3">
          <p className="text-[12.5px] font-medium">{m.message.from}</p>
          <p className="mt-1 line-clamp-2 text-[12.5px] leading-[18px] text-(--p-i2)">{m.message.body}</p>
        </div>
      </div>
    </div>
  );
}

/* ---------------- 2 · It prepares and checks (document check) ---------------- */

const boxTone = {
  block: "border-(--p-bl)/75 bg-(--p-blt)",
  warn: "border-(--p-wn)/75 bg-(--p-wnt)",
} as const;

/** The beat at which a flagged field turns red/amber: the same beat as its finding in the Check tab. */
const flagBeat = (k: string) => 13 + ["Consignee", "Gross weight", "Description of goods"].indexOf(k);

function PageField({ k, v, tone, beat }: { k: string; v: string; tone?: "block" | "warn"; beat: number }) {
  return (
    <div className="min-w-0">
      <p className="text-[8.5px] leading-3 text-[#555]">{k}</p>
      <div className="relative mt-0.5 min-h-[1.75rem] rounded-[3px] border border-[#a9cdef] bg-[#eef5fc] px-1 py-0.5">
        {tone && <span className={`hb absolute -inset-px rounded-[3px] border ${boxTone[tone]}`} style={at(flagBeat(k))} />}
        <span className="hb-out absolute left-1 top-1.5 h-1.5 w-2/3 rounded-full bg-[#c9dcf0]" style={at(beat)} />
        <span className="hb relative block text-[10px] leading-[13px] text-[#1b1b1b]" style={at(beat)}>
          {v}
        </span>
      </div>
    </div>
  );
}

function Finding({ f, beat, full }: { f: CheckFinding; beat: number; full: boolean }) {
  const d = w.document;
  const block = f.tone === "block";
  return (
    <div className={cx("hb rounded-[10px] border bg-white px-3 py-2.5", block ? "border-(--p-bll)" : "border-(--p-wnl)")} style={at(beat)}>
      <div className="flex items-start justify-between gap-3">
        <p className="text-[12.5px] font-semibold leading-[17px]">{f.title}</p>
        <span className={cx("inline-flex shrink-0 items-center gap-1.5 text-[11.5px] font-medium leading-[17px]", block ? "text-(--p-bli)" : "text-(--p-wni)")}>
          <span className={cx("size-1.5 rounded-full", block ? "bg-(--p-bl)" : "bg-(--p-wn)")} />
          {d.toneLabel[f.tone]}
        </span>
      </div>
      <p className="text-[11px] text-(--p-i4)">{d.findingMeta}</p>
      {f.compare.length > 0 && (
        <dl className="mt-2 grid grid-cols-[auto_minmax(0,1fr)_auto] items-baseline gap-x-3 gap-y-1 rounded-[7px] border border-(--p-ls) bg-(--p-sub) px-2.5 py-1.5 text-[11.5px]">
          {f.compare.map((c) => (
            <div key={c.source} className="contents">
              <dt className="text-(--p-i4)">{c.source}</dt>
              <dd className="font-mono text-[11px] text-ink">{c.value}</dd>
              <dd className="text-[11px] tabular-nums text-(--p-i4)">{c.page}</dd>
            </div>
          ))}
        </dl>
      )}
      {full && f.fix && <p className="mt-2 text-[11.5px] leading-4 text-(--p-i2)">{f.fix}</p>}
      {full && (
        <p className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11.5px] text-muted">
          <span className="inline-flex h-6 items-center gap-1 rounded-[6px] border border-(--p-ctl) px-2 text-(--p-i2)">
            <Check className="size-3" strokeWidth={2} />
            {d.actions[0]}
          </span>
          <span className="inline-flex items-center gap-1">
            <Close className="size-2.5" />
            {d.actions[1]}
          </span>
          <span className="inline-flex items-center gap-1">
            <Mail className="size-3" />
            {d.actions[2]}
          </span>
        </p>
      )}
    </div>
  );
}

function DocumentState() {
  const d = w.document;
  return (
    <div className="flex h-full flex-col">
      <div className="border-b border-(--p-hl) px-4 py-2.5">
        <div className="flex items-center gap-2">
          <p className="min-w-0 truncate text-[13.5px] font-semibold">{d.title}</p>
          <span className="shrink-0 rounded-[5px] border border-(--p-ln) bg-(--p-sub) px-1.5 font-mono text-[10.5px] leading-[18px] text-muted">{d.ref}</span>
          <span className="hidden truncate text-[12px] text-(--p-i4) @min-[34rem]:inline">{d.issuer}</span>
          <span className="ml-auto hidden h-7 shrink-0 items-center rounded-[7px] border border-(--p-ctl) px-2.5 text-[12px] text-(--p-i2) @min-[30rem]:inline-flex">
            {d.sendBack}
          </span>
          <span className="inline-flex h-7 shrink-0 items-center rounded-[7px] bg-ink px-2.5 text-[12px] font-medium text-white max-[30rem]:ml-auto">{d.approve}</span>
        </div>
        <p className="mt-1 flex items-center gap-1.5 text-[11.5px] text-(--p-i4)">
          <span className="size-1.5 rounded-full bg-action" />
          <span className="text-action">{d.status}</span>
          <span>{d.meta}</span>
        </p>
      </div>

      <div className="flex min-h-0 flex-1">
        <div className="hidden w-[42%] shrink-0 flex-col border-r border-(--p-hl) bg-(--p-sub) @min-[34rem]:flex">
          <p className="px-3 py-1.5 text-[10.5px] text-(--p-i4)">{d.pages}</p>
          <div className="min-h-0 flex-1 overflow-hidden px-3">
            <div className="rounded-t-[3px] bg-white px-3.5 pb-4 pt-3.5 shadow-[0_0_0_1px_rgb(24_24_27/0.06),0_6px_18px_-8px_rgb(24_24_27/0.2)]">
              <p className="text-[12px] font-bold leading-4 text-[#1b1b1b]">{d.page.title}</p>
              <p className="mt-0.5 text-[9px] text-[#555]">{d.page.issuer}</p>
              <div className="mt-2 grid grid-cols-2 gap-x-2.5 gap-y-1.5 border-t border-[#ddd] pt-2">
                {d.page.fields.map((f, k) => (
                  <PageField key={f.k} k={f.k} v={f.v} tone={f.tone} beat={10 + Math.floor(k / 2)} />
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="flex min-w-0 flex-1 flex-col">
          <div className="flex h-9 shrink-0 items-end gap-4 border-b border-(--p-hl) px-3.5 text-[12px]">
            {d.tabs.map((t, k) => (
              <span key={t.label} className={cx("relative flex items-center gap-1.5 pb-2", k === 1 ? "font-medium text-ink" : "text-(--p-i4)")}>
                {t.label}
                <span className={cx("rounded-full px-1.5 text-[10.5px] leading-4", k === 1 ? "hb bg-(--p-ls) text-ink" : "bg-(--p-ls)")} style={k === 1 ? at(13) : undefined}>
                  {t.count}
                </span>
                {k === 1 && <span className="absolute inset-x-0 -bottom-px h-0.5 rounded-full bg-ink" />}
              </span>
            ))}
          </div>
          <div className="min-h-0 flex-1 space-y-2 overflow-hidden p-2.5">
            {d.findings.map((f, k) => (
              <Finding key={f.title} f={f} beat={13 + k} full={k === 0} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------- 3 · You approve (approval detail) ---------------- */

function ApprovalState() {
  const a = w.approval;
  return (
    <div className="flex h-full flex-col">
      <div className="hiw-scroll relative min-h-0 flex-1 overflow-hidden">
        <div className="hb-scroll flex flex-col gap-3.5 px-4 pb-4 pt-3.5 @min-[40rem]:px-5">
          <div>
            <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11.5px] text-(--p-i4)">
              <span className="inline-flex items-center gap-1.5 font-medium text-muted">
                <AiMark size={13} />
                {a.suggestedBy}
              </span>
              <span className="inline-flex h-5 items-center gap-1 rounded-full border border-(--p-ln) bg-white px-2 text-[10.5px] font-medium text-muted">
                <span className="size-1.5 rounded-full bg-(--p-i5)" />
                {a.level}
              </span>
              <span className="tabular-nums">{a.confidence}</span>
            </p>
            <p className="mt-1.5 text-[16px] font-semibold leading-[22px] tracking-[-0.01em]">{a.title}</p>
            <p className="mt-1.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[12px] text-muted">
              <span className="inline-flex min-w-0 items-center gap-1.5">
                <span className="text-(--p-i4)">{a.to}</span>
                <span className="h-2.5 w-3.5 shrink-0 rounded-[1.5px] bg-[linear-gradient(#ff9933_33%,#fff_33%_67%,#138808_67%)] ring-1 ring-black/10" />
                <span className="font-medium text-(--p-i2)">{a.party}</span>
                <span className="hidden text-(--p-i4) @min-[34rem]:inline">{a.contact}</span>
              </span>
              <span className="rounded-[5px] border border-(--p-ln) bg-(--p-sub) px-1.5 font-mono text-[10.5px] leading-[18px]">{a.ref}</span>
              <span className="inline-flex items-center gap-1 font-medium text-(--p-bli)">
                <span className="size-1.5 rounded-full bg-(--p-bl)" />
                {a.due}
              </span>
            </p>
          </div>

          <dl className="flex flex-col gap-2.5">
            {a.sections.map((s) => (
              <div key={s.k} className="grid gap-0.5 @min-[34rem]:grid-cols-[7.5rem_1fr] @min-[34rem]:gap-4">
                <dt className="text-[11.5px] font-medium text-(--p-i4) @min-[34rem]:pt-px">{s.k}</dt>
                <dd className="min-w-0 text-[12.5px] leading-[18px] text-(--p-i2)">
                  {s.strong && <span className="block font-medium text-ink">{s.strong}</span>}
                  <span className={s.strong ? "text-muted" : ""}>{s.v}</span>
                </dd>
              </div>
            ))}
          </dl>

          <div className="overflow-hidden rounded-[8px] border border-(--p-hl) bg-(--p-sub)">
            <p className="border-b border-(--p-hl) px-3 py-1.5 text-[11.5px] font-medium text-muted">{a.draftLabel}</p>
            <div className="px-3 py-2.5 text-[12.5px] leading-[18px] text-(--p-i2)">
              <p className="mb-1.5 font-semibold text-ink">{a.subject}</p>
              {a.body.map((line, k) => (
                <p key={line} className={cx("whitespace-pre-line", (k === 1 || k === a.body.length - 1) && "mt-2")}>
                  {line}
                </p>
              ))}
            </div>
          </div>

          <div>
            <p className="mb-0.5 text-[11.5px] font-medium text-(--p-i4)">{a.evidenceLabel}</p>
            <ul className="-mx-2">
              {a.evidence.map((e, k) => (
                <li key={e.source} className="hb flex items-center gap-2 rounded-md px-2 py-1.5 text-[12.5px]" style={at(22 + k)}>
                  <Doc className="size-3.5 shrink-0 text-(--p-i4)" />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-medium text-(--p-i2)">{e.source}</span>
                    {e.quote && <span className="block truncate text-[11.5px] italic text-(--p-i4)">“{e.quote}”</span>}
                  </span>
                  <span className="shrink-0 text-[11px] tabular-nums text-(--p-i4)">{e.page}</span>
                  <Chevron className="size-3 shrink-0 text-(--p-i5)" />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="relative border-t border-(--p-hl) bg-white px-4 py-2.5 @min-[40rem]:px-5">
        <div className="hb-x" style={at(25)}>
          <div className="flex gap-2.5">
            <span className="mt-0.5 size-4 shrink-0 rounded-[4px] border border-(--p-ctl) bg-white shadow-[0_1px_2px_rgb(24_24_27/0.06)]" />
            <span className="min-w-0">
              <span className="block text-[12.5px] font-medium text-ink">{a.allowSimilar}</span>
              <span className="block text-[11.5px] leading-4 text-(--p-i4)">{a.allowSimilarHint}</span>
            </span>
          </div>
          <div className="mt-2.5 flex flex-wrap items-center gap-2">
            <span className="hb-press inline-flex h-8 items-center gap-1.5 rounded-[8px] bg-ink px-3 text-[12.5px] font-medium text-white shadow-[0_1px_2px_rgb(24_24_27/0.06)]" style={at(24)}>
              <Check className="size-3.5" strokeWidth={2} />
              {a.approve}
              <Kbd inverse>⌘↵</Kbd>
            </span>
            <span className="inline-flex h-8 items-center gap-1.5 rounded-[8px] border border-(--p-ctl) bg-white px-3 text-[12.5px] text-(--p-i2)">
              <Pencil className="size-3" />
              {a.edit}
              <Kbd>E</Kbd>
            </span>
            <span className="hidden h-8 items-center gap-1.5 px-2 text-[12.5px] text-muted @min-[40rem]:inline-flex">
              {a.skip}
              <Kbd>J</Kbd>
            </span>
            <span className="ml-auto inline-flex h-8 items-center gap-1.5 px-2 text-[12.5px] text-muted">
              <Close className="size-3" />
              {a.reject}
              <Kbd>R</Kbd>
            </span>
          </div>
          <p className="mt-1.5 text-[11.5px] text-(--p-i4)">{a.undoHint}</p>
        </div>

        {/* after approving (pinned story only): the app's decided banner, then "Sent for you" */}
        <div className="hiw-pin hb absolute inset-x-4 top-1/2 -translate-y-1/2 @min-[40rem]:inset-x-5" style={at(25)}>
          <div className="flex w-full flex-wrap items-center gap-x-3 gap-y-1.5 rounded-[8px] border border-(--p-okl) bg-(--p-okt) px-3 py-2.5 text-[12.5px]">
            <span className="font-semibold text-(--p-oki)">{a.approved}</span>
            <span className="text-muted">{a.approvedBy}</span>
            <span className="grid">
              <span className="hb-x col-start-1 row-start-1 inline-flex items-center gap-2" style={at(28)}>
                <span className="tabular-nums text-(--p-i2)">{a.sending}</span>
                <span className="inline-flex h-7 items-center gap-1.5 rounded-[7px] border border-(--p-ctl) bg-white px-2.5 text-(--p-i2)">
                  <Undo className="size-3" />
                  {a.undo}
                </span>
              </span>
              <span className="hb col-start-1 row-start-1 inline-flex items-center gap-1.5 font-medium text-(--p-oki)" style={at(28)}>
                <Check className="size-3.5" strokeWidth={2} />
                {a.sent}
              </span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
