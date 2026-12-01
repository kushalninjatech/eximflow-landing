/**
 * One requestAnimationFrame loop for the whole page. Callbacks run in priority order every frame, so
 * Lenis (priority 0) updates the scroll position *before* the film engine (priority 1) reads it and
 * draws — no one-frame lag between the smoothed scroll and the canvas/overlays, which is what makes
 * two independent rAF loops judder. The loop only runs while something is subscribed.
 */
type Callback = (time: number) => void;

const subs: { cb: Callback; priority: number }[] = [];
let raf = 0;

function frame(time: number) {
  raf = requestAnimationFrame(frame);
  for (let i = 0; i < subs.length; i++) subs[i].cb(time);
}

export function addTicker(cb: Callback, priority = 1) {
  subs.push({ cb, priority });
  subs.sort((a, b) => a.priority - b.priority);
  if (!raf) raf = requestAnimationFrame(frame);
  return () => {
    const i = subs.findIndex((s) => s.cb === cb);
    if (i >= 0) subs.splice(i, 1);
    if (subs.length === 0 && raf) {
      cancelAnimationFrame(raf);
      raf = 0;
    }
  };
}
