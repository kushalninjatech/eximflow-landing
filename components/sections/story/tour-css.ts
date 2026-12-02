/*
 * Product tour styles (hoisted <style>). Panels stack in one grid cell; the selected one fades
 * in on top while the previous one waits underneath, so the swap never shows a half-empty frame.
 *
 * Light / Dark is a native radio pair (no JS): with Dark checked, each pane's dark capture is
 * displayed on top of the light one, which stays underneath as the fallback while it loads
 * (lazy images that are not displayed are not fetched, so dark captures cost nothing until asked for).
 *
 * The window settles from a slight tilt the first time it scrolls into view (scroll-driven,
 * Chromium/Safari 26+; elsewhere it is simply flat). Transform only: text is never faded.
 */
const rings = [1, 2, 3];

export const tourCss = `
.tour-panels{display:grid}
.tour-panel{grid-area:1/1;opacity:0;visibility:hidden;transition:opacity .4s ease,visibility 0s linear .4s}
.tour-panel[data-on]{opacity:1;visibility:visible;z-index:1;transition:opacity .4s ease,visibility 0s}

.tour-dark{display:none}
.tour:has(#tour-theme-dark:checked) .tour-dark{display:block}
.tour-theme input:checked+label{background:#fff;color:#0f1520}
.tour-theme input:focus-visible+label{outline:2px solid #0ad2ee;outline-offset:2px}

.tour-ring{
  border:2px solid #0ad2ee;border-radius:12px;
  box-shadow:0 0 0 1px rgb(15 21 32/.45),0 0 0 5px rgb(10 210 238/.16),0 0 28px rgb(10 210 238/.38);
  transition:box-shadow .25s ease;
}
.tour-pin{left:-1.25rem;top:-1.25rem}
.tour-pin::after{content:"";position:absolute;inset:0;border-radius:999px;border:1.5px solid #0ad2ee;opacity:0}
${rings.map((n) => `.tour-panel:has([data-c="${n}"]:hover) [data-h="${n}"]`).join(",")}{
  box-shadow:0 0 0 1px rgb(15 21 32/.45),0 0 0 6px rgb(10 210 238/.3),0 0 40px rgb(10 210 238/.6)
}
${rings.map((n) => `.tour-panel [data-c="${n}"]:hover .tour-num`).join(",")}{
  box-shadow:0 0 0 3px rgb(15 21 32/.9),0 0 0 6px rgb(10 210 238/.3)
}

/* phones: crop the app's sidebar (16.5% of the capture) so the screen reads larger */
@media (max-width:639px){
  .tour-crop{width:119.76%;margin-left:-19.76%}
  .tour-ring{border-width:1.5px;border-radius:7px}
  .tour-pin{left:-.7rem;top:-.75rem;width:1.25rem;height:1.25rem;font-size:.6875rem;box-shadow:0 0 0 2px rgb(15 21 32/.9)}
}

.tour-tabs{scrollbar-width:none}
.tour-tabs::-webkit-scrollbar{display:none}

@media (prefers-reduced-motion:no-preference){
  .tour-panel .tour-body{transform:translate3d(0,10px,0);transition:transform .6s var(--ease-out-expo)}
  .tour-panel[data-on] .tour-body{transform:none}
  .tour-panel[data-on] .tour-pin::after{animation:tour-ping 1.4s .35s var(--ease-out-expo) 2}
  @supports (animation-timeline: view()){
    .tour-settle{
      transform-origin:50% 100%;
      animation:tour-settle linear both;animation-timeline:view();animation-range:entry 0% cover 35%;
    }
  }
}
@keyframes tour-ping{0%{transform:scale(1);opacity:.8}70%,100%{transform:scale(2.2);opacity:0}}
@keyframes tour-settle{
  from{transform:perspective(1800px) rotateX(14deg) translate3d(0,44px,0) scale(.95)}
  to{transform:none}
}
`;
