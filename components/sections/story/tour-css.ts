/*
 * Product tour styles (hoisted <style>). Panels stack in one grid cell; the selected one fades
 * in on top while the previous one waits underneath, so the swap never shows a half-empty frame.
 * The window settles from a slight tilt the first time it scrolls into view (scroll-driven,
 * Chromium/Safari 26+; elsewhere it is simply flat).
 */
export const tourCss = `
.tour-panels{display:grid}
.tour-panel{grid-area:1/1;opacity:0;visibility:hidden;transition:opacity .4s ease,visibility 0s linear .4s}
.tour-panel[data-on]{opacity:1;visibility:visible;z-index:1;transition:opacity .4s ease,visibility 0s}
.tour-panel .tour-body{transform:translate3d(0,10px,0);transition:transform .6s var(--ease-out-expo)}
.tour-panel[data-on] .tour-body{transform:none}

.tour-ring{opacity:.85;transition:opacity .25s ease,box-shadow .25s ease}
${[1, 2, 3].map((n) => `.tour-panel:has([data-c="${n}"]:hover) [data-h="${n}"] .tour-ring`).join(",")}{
  opacity:1;box-shadow:0 0 0 4px rgb(10 210 238/.22),0 0 32px rgb(10 210 238/.45)
}
${[1, 2, 3].map((n) => `.tour-panel:has([data-h="${n}"]) [data-c="${n}"]:hover .tour-num`).join(",")}{
  box-shadow:0 0 0 4px rgb(10 210 238/.25)
}
.tour-pin::after{content:"";position:absolute;inset:0;border-radius:999px;border:1.5px solid #0ad2ee;opacity:0}

.tour-tabs{scrollbar-width:none}
.tour-tabs::-webkit-scrollbar{display:none}

@media (prefers-reduced-motion:no-preference){
  .tour-panel[data-on] .tour-pin::after{animation:tour-ping 2.6s var(--ease-out-expo) infinite}
  @supports (animation-timeline: view()){
    .tour-settle{
      transform-origin:50% 100%;
      animation:tour-settle linear both;animation-timeline:view();animation-range:entry 0% cover 35%;
    }
  }
}
@keyframes tour-ping{0%{transform:scale(1);opacity:.8}70%,100%{transform:scale(2.2);opacity:0}}
@keyframes tour-settle{
  from{transform:perspective(1800px) rotateX(16deg) translate3d(0,48px,0) scale(.94)}
  to{transform:none}
}
`;
