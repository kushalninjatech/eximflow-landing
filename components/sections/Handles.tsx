import type { CSSProperties } from "react";
import { journey } from "@/content/journey";
import { Kicker, body, display } from "./lower/Type";
import { VoyageScroll } from "./lower/VoyageScroll";

/*
 * What it handles: one voyage across the nine stages of an export, following one shipment record.
 * Default (phones, tablets, short screens, reduced motion, no JS): a vertical route, nothing pinned.
 * Pinned (VoyageScroll sets data-voy="on" on wide screens): a sticky panel whose track slides left as
 * you scroll; the route line fills behind a moving light, each stop lights up as it is reached and the
 * record strip at the foot shows where EXP-0418 is. Everything is derived in CSS from one custom
 * property (--p) written by VoyageScroll, and only transform/opacity change at scroll rate.
 */
const css = `
.voy{--node:14px;--gap:2.75rem;--fr:1}
.voy-track{padding-block:clamp(6rem,4rem + 6vw,10rem)}
.voy-intro{max-width:46rem}
.voy-stops{margin-top:clamp(3.5rem,2rem + 4vw,5.5rem);display:grid;gap:var(--gap)}
.voy-stop{--lit:clamp(0,calc((var(--fr)*8 - var(--i))*25 + 1),1);position:relative;display:grid;align-content:start;grid-template-columns:1.25rem minmax(0,1fr);grid-template-areas:"mark head" "mark body";column-gap:.875rem;max-width:40rem}
.voy-mark{grid-area:mark;position:relative}
.voy-head{grid-area:head}
.voy-body{grid-area:body;margin-top:1.25rem}
.voy-node{position:absolute;left:0;top:.3rem;width:var(--node);height:var(--node);border-radius:999px;background:var(--color-navy-ink);box-shadow:inset 0 0 0 1.5px rgb(255 255 255/.4)}
.voy-node::after{content:"";position:absolute;inset:0;border-radius:inherit;background:var(--color-cyan);box-shadow:0 0 0 4px rgb(10 210 238/.16),0 0 18px rgb(10 210 238/.7);opacity:var(--lit)}
.voy-seg{position:absolute;left:calc(var(--node)/2 - 1px);top:calc(.3rem + var(--node) + 6px);bottom:calc(-1*var(--gap) + .3rem - 6px);width:2px;border-radius:2px;background:rgb(255 255 255/.1);overflow:hidden}
.voy-seg::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,var(--color-cyan),var(--color-blue))}
.voy-card{border-radius:16px;border:1px solid rgb(255 255 255/.08);background:rgb(27 36 51/.72);box-shadow:inset 0 1px 0 rgb(255 255 255/.04);padding:1.375rem 1.375rem 1.25rem}
.voy-tag{display:inline-flex;align-items:baseline;gap:.375rem;border-radius:5px;background:var(--color-paper);color:var(--color-ink);padding:.3125rem .625rem;box-shadow:0 1px 0 rgb(0 0 0/.35),0 10px 20px -12px rgb(0 0 0/.7)}
.voy-ship,.voy-strip{display:none}

@media (min-width:640px){.voy-card{padding:1.75rem 1.75rem 1.5rem}}
@media (min-width:768px){
  .voy-stop{max-width:none;grid-template-columns:1.25rem minmax(0,11rem) minmax(0,1fr);grid-template-areas:"mark head body";column-gap:1.5rem}
  .voy-body{margin-top:0}
}
@media (min-width:1024px){.voy-stop{grid-template-columns:1.25rem minmax(0,17rem) minmax(0,46rem);column-gap:2.5rem}}

@media (min-width:1024px) and (min-height:640px) and (prefers-reduced-motion:no-preference){
  .voy[data-voy=on]{--cw:clamp(19rem,25vw,24rem);--gap:clamp(1.5rem,2.4vw,2.5rem);--step:calc(var(--cw) + var(--gap));--head:4.75rem;--fr:calc((var(--p,0) - var(--a,0))/(1 - var(--a,0)));height:360vh}
  .voy[data-voy=on] .voy-pin{position:sticky;top:0;height:100vh;overflow:hidden;display:flex;align-items:center;padding-block:var(--header-h) 5.5rem}
  .voy[data-voy=on] .voy-track{display:flex;align-items:center;gap:clamp(4rem,7vw,8rem);width:max-content;max-width:none;margin:0;padding-block:0;padding-left:max(clamp(1rem,.4rem + 3vw,2.5rem),calc((100vw - 1240px)/2 + 2.5rem));padding-right:clamp(3rem,8vw,8rem);transform:translate3d(calc(var(--p,0)*var(--dist,0)*-1px),0,0);will-change:transform}
  .voy[data-voy=on] .voy-intro{width:clamp(24rem,36vw,34rem);flex:none}
  .voy[data-voy=on] .voy-stops{position:relative;margin-top:0;display:flex;align-items:flex-start;gap:var(--gap)}
  .voy[data-voy=on] .voy-stop{width:var(--cw);flex:none;max-width:none;grid-template-columns:minmax(0,1fr);grid-template-areas:"head" "mark" "body";column-gap:0}
  .voy[data-voy=on] .voy-head{height:var(--head);display:flex;flex-direction:column;justify-content:flex-end}
  .voy[data-voy=on] .voy-mark{height:var(--node);margin-top:1.375rem}
  .voy[data-voy=on] .voy-node{top:0}
  .voy[data-voy=on] .voy-seg{left:calc(var(--node) + 6px);top:calc(var(--node)/2 - 1px);bottom:auto;height:2px;width:calc(var(--step) - var(--node) - 12px)}
  .voy[data-voy=on] .voy-seg::after{background:linear-gradient(90deg,var(--color-cyan),var(--color-blue));background-size:calc(8*var(--step)) 100%;background-position:calc(var(--i)*var(--step)*-1) 0;transform-origin:left;transform:scaleX(clamp(0,calc(var(--fr)*8 - var(--i)),1))}
  .voy[data-voy=on] .voy-ship{display:block;position:absolute;left:0;top:calc(var(--head) + 1.375rem);width:var(--node);height:var(--node);pointer-events:none;transform:translate3d(calc(clamp(0,var(--fr),1)*8*var(--step)),0,0);opacity:clamp(0,calc(var(--fr)*40),1)}
  .voy[data-voy=on] .voy-ship::before{content:"";position:absolute;inset:-26px;border-radius:999px;background:radial-gradient(closest-side,rgb(10 210 238/.5),transparent)}
  .voy[data-voy=on] .voy-ship::after{content:"";position:absolute;inset:3px;border-radius:999px;background:#fff;box-shadow:0 0 10px #fff,0 0 2px #fff}
  .voy[data-voy=on] .voy-body{margin-top:1.5rem;transform:translate3d(0,calc((1 - var(--lit))*8px),0)}
  .voy[data-voy=on] .voy-card::before{content:"";position:absolute;inset:-1px;border-radius:inherit;box-shadow:0 0 0 1px rgb(10 210 238/.28),0 30px 60px -30px rgb(10 210 238/.25);opacity:calc(var(--lit)*min(1,max(0,(var(--i) + 1.2 - var(--fr)*8)*2)));pointer-events:none}
  .voy[data-voy=on] .voy-card{position:relative}
  .voy[data-voy=on] .voy-rec{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
  .voy[data-voy=on] .voy-strip{display:block;position:absolute;inset-inline:0;bottom:0}
  .voy[data-voy=on] .voy-now{--d:calc(var(--fr)*8 - var(--i));--on:clamp(0,min(calc(var(--d)*10 + 1),calc((.9 - var(--d))*10)),1);grid-area:1/1;opacity:var(--on);transform:translate3d(0,calc((1 - var(--on))*6px),0)}
}
@media (min-width:1600px) and (min-height:950px) and (prefers-reduced-motion:no-preference){
  .voy[data-voy=on]{--cw:clamp(24rem,21vw,28rem);--head:5.5rem}
  .voy[data-voy=on] .voy-stop h3{font-size:3.5rem}
  .voy[data-voy=on] .voy-card>p:first-child{font-size:1.1875rem}
  .voy[data-voy=on] .voy-card{padding:2rem 2rem 1.75rem}
}
`;

const pad = (n: number) => String(n).padStart(2, "0");
const iv = (i: number) => ({ "--i": i }) as CSSProperties;

export function Handles() {
  const c = journey;
  const n = c.stops.length;
  return (
    <section id="handles" data-header="dark" aria-labelledby="handles-title" className="relative bg-navy-ink text-white">
      <style href="eximflow-voyage" precedence="default">
        {css}
      </style>
      <VoyageScroll className="voy relative">
        <div className="voy-pin relative">
          {/* Night-sea horizon: a low, wide glow under the route. */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[70%] bg-[radial-gradient(60%_55%_at_30%_100%,rgb(21_134_210/0.14),transparent_70%)]"
          />
          <div className="voy-track container-x relative" data-voy-track>
            <header className="voy-intro">
              <Kicker>{c.kicker}</Kicker>
              <h2 id="handles-title" className={`${display} mt-6`}>
                {c.title}
              </h2>
              <p className={`${body} mt-7 max-w-[32rem] text-white/72`}>{c.lede}</p>
            </header>

            <ol className="voy-stops" aria-label={c.listLabel} data-voy-route>
              <li aria-hidden className="voy-ship" />
              {c.stops.map((s, i) => (
                <li key={s.name} className="voy-stop" style={iv(i)}>
                  <div aria-hidden className="voy-mark">
                    <span className="voy-node" />
                    {i < n - 1 && <span className="voy-seg" />}
                  </div>
                  <div className="voy-head">
                    <p className="text-[0.9375rem] font-medium tabular-nums text-white/60">
                      {pad(i + 1)}
                      <span className="sr-only"> of {n}</span>
                    </p>
                    <h3 className="mt-1.5 text-[2rem] font-bold leading-none tracking-[-0.04em] sm:text-[2.5rem] lg:text-[2.75rem]">{s.name}</h3>
                  </div>
                  <div className="voy-body">
                    <div className="voy-card">
                      <p className="text-pretty text-[1.0625rem] leading-[1.6] text-white/80">{s.line}</p>
                      <ul className="mt-5 flex flex-wrap gap-1.5">
                        {s.tags.map((t) => (
                          <li key={(t.code ?? "") + (t.label ?? "")} className="voy-tag">
                            {t.code && <span className="font-mono text-[0.8125rem] font-semibold tracking-[-0.01em]">{t.code}</span>}
                            {t.label && <span className="text-[0.8125rem] text-ink/75">{t.label}</span>}
                          </li>
                        ))}
                      </ul>
                      <p className="voy-rec mt-5 flex flex-wrap items-baseline gap-x-3 gap-y-1 border-t border-white/10 pt-4 font-mono text-[0.8125rem]">
                        <span className="text-white/60">{c.recordRef}</span>
                        <span className="text-white/88">{s.record}</span>
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* The record of EXP-0418 at the foot of the panel (pinned layout only; the cards carry the same text). */}
          <div aria-hidden className="voy-strip">
            <div className="container-x">
              <div className="flex items-center justify-between gap-8 border-t border-white/10 py-6 font-mono text-[0.875rem]">
                <p className="flex items-center gap-3">
                  <span className="size-1.5 rounded-full bg-cyan shadow-[0_0_10px_rgb(10_210_238/0.9)]" />
                  <span className="text-white">{c.recordRef}</span>
                  <span className="text-white/60">{c.recordRoute}</span>
                </p>
                <div className="grid justify-items-end">
                  {c.stops.map((s, i) => (
                    <p key={s.name} className="voy-now flex items-baseline gap-3 whitespace-nowrap" style={iv(i)}>
                      <span className="font-sans text-white/60">
                        {pad(i + 1)} {s.name}
                      </span>
                      <span className="text-white">{s.record}</span>
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </VoyageScroll>
    </section>
  );
}
