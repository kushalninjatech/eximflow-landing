const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

const running = new WeakMap<HTMLElement, number>();

/**
 * Scramble-in text (uppercase + digits), ~0.6 s. Characters resolve left to right.
 * The final text is always the element's `data-text` so screen readers and crawlers read real copy.
 */
export function scramble(el: HTMLElement, duration = 600) {
  const final = el.dataset.text ?? el.textContent ?? "";
  el.dataset.text = final;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    el.textContent = final;
    return;
  }
  cancelAnimationFrame(running.get(el) ?? 0);
  const start = performance.now();
  const tick = (now: number) => {
    const t = Math.min(1, (now - start) / duration);
    const resolved = Math.floor(t * final.length);
    let out = final.slice(0, resolved);
    for (let i = resolved; i < final.length; i++) {
      const c = final[i];
      out += c === " " || c === "·" || c === "→" ? c : GLYPHS[(Math.random() * GLYPHS.length) | 0];
    }
    el.textContent = out;
    if (t < 1) running.set(el, requestAnimationFrame(tick));
    else {
      el.textContent = final;
      running.delete(el);
    }
  };
  running.set(el, requestAnimationFrame(tick));
}
