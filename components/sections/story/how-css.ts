/*
 * Styles for the "How it works" sticky story. Rendered once through a hoisted <style> tag.
 *
 * Default (phones, tablets, small laptops, reduced motion): no pinning, every step shows its own
 * window in its finished state (side by side from 1024px). Pinned story only on screens of at
 * least 1200 × 680 with motion allowed (the media query is repeated in HowScroll.tsx):
 *   - `.hiw` is the scroll track (3 screens), `.hiw-stage` the sticky viewport.
 *   - `.hiw-frame` is the one window chrome; the three `.hiw-shot` contents are laid over it
 *     and crossfade on `data-step`. `.hiw-phone` joins in step 3.
 *   - Elements with `.hb` + `--at: n` appear once the beat `--b` reaches n (`.hb-out` / `.hb-x`
 *     leave; `.hb-out` is hidden outside the story, `.hb-x` stays). `.hb-scroll` scrolls the
 *     approval detail inside its pane. Only opacity and transform change.
 *
 * `.pui` carries the web app's light theme (eximflow-frontend app/globals.css) for the window.
 */

const steps = [0, 1, 2];
const sel = (fn: (i: number) => string) => steps.map(fn).join(",");

const on = "clamp(0, calc(var(--b, 99) - var(--at, 0) + 1), 1)";

export const howCss = `
.hiw{--P:clamp(1rem,0.4rem + 3vw,2.5rem);--G:clamp(3rem,1rem + 3vw,5rem)}
.hiw-stage{padding-inline:var(--P)}
.hiw-frame,.hiw-phone,.hiw-pin{display:none}
.hb-out{opacity:0}
.hiw-rail{display:none}

.pui{
  --p-sub:#fafaf8;--p-hl:#ededE8;--p-ln:#e8e8e3;--p-ls:#f0f0ec;--p-ctl:#e4e4df;
  --p-i2:#3f3f46;--p-i4:#71717a;--p-i5:#a1a1aa;--p-i6:#d4d4d0;--p-at:#e8f3fb;
  --p-bl:#dc2626;--p-bli:#b91c1c;--p-blt:#fef1f1;--p-bll:#fecaca;
  --p-wn:#d97706;--p-wni:#b45309;--p-wnt:#fef6e7;--p-wnl:#fde68a;
  --p-ok:#16a34a;--p-oki:#15803d;--p-okt:#ecfdf3;--p-okl:#bbf7d0;
}
.p-ai{background:linear-gradient(45deg,#12c8e6,#1586d2 55%,#f97d5b)}
.p-ring-ai{border:1px solid transparent;background:linear-gradient(#fff,#fff) padding-box,linear-gradient(120deg,#12c8e6,#1586d2 55%,#f97d5b) border-box}

@media (min-width:1024px){
  .hiw-step{display:grid;grid-template-columns:minmax(0,2fr) minmax(0,3fr);column-gap:var(--G);align-items:start;margin-top:6rem}
  .hiw-step:first-child{margin-top:0}
  .hiw-wrap{margin-top:0!important}
  .hiw-text{position:sticky;top:calc(var(--header-h) + 2.5rem)}
}

@media (min-width:1200px) and (min-height:680px) and (prefers-reduced-motion:no-preference){
  .hiw{height:300svh}
  .hiw-step{display:block;margin-top:0}
  .hiw-text{position:relative;top:auto;padding-bottom:2rem}
  .hiw-step:last-child .hiw-text{padding-bottom:0}
  .hiw-rail{display:block}
  .hiw-note{display:none}
  .hiw-stage{
    --H:min(38rem, calc(100svh - var(--header-h) - 5.5rem));
    --L:max(var(--P), calc((100% - 1240px) / 2 + var(--P)));
    position:sticky;top:var(--header-h);height:calc(100svh - var(--header-h));
    padding-left:var(--L);max-width:none;
    display:grid;grid-template-columns:minmax(0,38fr) minmax(0,62fr);column-gap:var(--G);align-items:center;
  }
  .hiw-frame,.hiw-shot{
    position:absolute;right:var(--P);top:calc(50% - var(--H) / 2);
    width:min(50rem, calc((100% - var(--L) - var(--P) - var(--G)) * .62));height:var(--H);margin:0!important;
  }
  .hiw-frame{display:block}
  .hiw-shot{
    background:transparent!important;border-color:transparent!important;box-shadow:none!important;
    z-index:1;opacity:0;transform:translate3d(0,16px,0);pointer-events:none;
    transition:opacity .25s ease,transform .5s var(--ease-out-expo);
  }
  .hiw-shot .hiw-bar{border-color:transparent}
  .hiw-shot .hiw-dots{visibility:hidden}
  .hiw-shot .hiw-body{height:calc(100% - 2.75rem)}
  ${sel((i) => `.hiw[data-step="${i}"] .hiw-step[data-i="${i}"] .hiw-shot`)}{
    opacity:1;transform:none;transition:opacity .5s .14s ease,transform .8s .14s var(--ease-out-expo);
  }
  ${sel((i) => `.hiw[data-step="${i}"] .hiw-step[data-i="${i - 1}"] .hiw-shot`)},
  .hiw[data-step="2"] .hiw-step[data-i="0"] .hiw-shot{transform:translate3d(0,-16px,0)}

  .hiw-step .hiw-t{opacity:.62;transition:opacity .45s ease}
  .hiw-step .hiw-d{opacity:.78;transition:opacity .45s ease}
  .hiw-step .hiw-num{opacity:.6;transition:opacity .45s ease}
  .hiw-step .hiw-num-on{opacity:0;transition:opacity .45s ease}
  ${sel((i) => `.hiw[data-step="${i}"] .hiw-step[data-i="${i}"] :is(.hiw-t,.hiw-d,.hiw-num,.hiw-num-on)`)}{opacity:1}

  .hiw-fill{transform:scaleY(clamp(0, calc(var(--p, 1) * 3 - var(--i)), 1))}

  .hb{
    opacity:${on};transform:translate3d(0,calc((1 - ${on}) * 8px),0);
    transition:opacity .45s ease,transform .7s var(--ease-out-expo);
  }
  .hb-out,.hb-x{opacity:calc(1 - ${on});transition:opacity .3s ease}
  .hb-press{transform:scale(calc(1 - ${on} * .05));transition:transform .25s var(--ease-out-expo)}
  .hiw-pin{display:block}

  /* the approval detail scrolls down to its evidence at beat 22; its pane is a size container */
  .hiw-scroll{container-type:size}
  .hb-scroll{
    --k:clamp(0, calc(var(--b, 0) - 21), 1);
    transform:translate3d(0,min(0px, calc((100cqh - 100%) * var(--k))),0);
    transition:transform .9s var(--ease-out-expo);
  }

  /* approve from your phone: the real phone screenshot overlaps the window's corner in step 3 */
  .hiw-phone{
    display:block;position:absolute;z-index:2;pointer-events:none;
    width:clamp(8.75rem,11vw,11rem);
    right:calc(var(--P) - .75rem);bottom:calc(50% - var(--H) / 2 - 1.75rem);
  }
  .hiw-phone.hb{transform:translate3d(0,calc((1 - ${on}) * 40px),0)}
  .hiw:not([data-step="2"]) .hiw-phone{opacity:0}
}
`;
