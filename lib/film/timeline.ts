/** Pure film math: scroll → (shot, p), frame lookup, cover fit, overlay envelopes. Unit-tested. */

export type Layout = {
  /** Cumulative start of each shot in viewport-height units, plus the total at the end. */
  starts: number[];
  total: number;
};

export function buildLayout(lengths: number[]): Layout {
  const starts: number[] = [];
  let acc = 0;
  for (const l of lengths) {
    starts.push(acc);
    acc += l;
  }
  return { starts, total: acc };
}

export const clamp = (v: number, lo = 0, hi = 1) => (v < lo ? lo : v > hi ? hi : v);

/**
 * Map overall progress (0..1 through the pinned film) to the current shot and its local progress.
 * The final shot keeps reporting p > 1 is never returned: u is clamped to the film.
 */
export function locate(layout: Layout, lengths: number[], total01: number): { shot: number; p: number; u: number } {
  const u = clamp(total01) * layout.total;
  let shot = lengths.length - 1;
  for (let i = 0; i < lengths.length; i++) {
    if (u < layout.starts[i] + lengths[i]) {
      shot = i;
      break;
    }
  }
  return { shot, p: clamp((u - layout.starts[shot]) / lengths[shot]), u };
}

/** Local progress of any shot for a position u (may be <0 before it or >1 after it). */
export function localP(layout: Layout, lengths: number[], shot: number, u: number) {
  return (u - layout.starts[shot]) / lengths[shot];
}

/** Overall progress (0..1) that puts `shot` at local progress `p`. */
export function totalFor(layout: Layout, lengths: number[], shot: number, p: number) {
  return (layout.starts[shot] + clamp(p) * lengths[shot]) / layout.total;
}

/** Brief §6.1: frame index = round(p · (count − 1)). */
export function frameIndex(p: number, count: number) {
  return Math.round(clamp(p) * (count - 1));
}

/** Fractional frame position for blending between neighbouring frames. */
export function framePosition(p: number, count: number) {
  const f = clamp(p) * (count - 1);
  const i0 = Math.floor(f);
  return { i0, i1: Math.min(count - 1, i0 + 1), t: f - i0 };
}

export type Cover = { scale: number; dx: number; dy: number; w: number; h: number };

/** object-fit: cover — the frame (fw×fh) drawn into a box (cw×ch). */
export function coverFit(fw: number, fh: number, cw: number, ch: number): Cover {
  const scale = Math.max(cw / fw, ch / fh);
  const w = fw * scale;
  const h = fh * scale;
  return { scale, dx: (cw - w) / 2, dy: (ch - h) / 2, w, h };
}

/** Frame-space (0..1) point → box pixels under a cover fit. */
export function toScreen(c: Cover, x: number, y: number) {
  return { x: c.dx + x * c.w, y: c.dy + y * c.h };
}

const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

/**
 * Overlay envelope: fades in over [in, in+dur], holds, fades out over [out−dur, out].
 * Items with in ≤ 0 are fully visible at p = 0 (the hero, revealed by its load animation).
 */
export function envelope(p: number, inP: number, outP: number, dur = 0.06) {
  const enter = inP <= 0 ? 1 : easeOut(clamp((p - inP) / dur));
  const exit = clamp((p - (outP - dur)) / dur);
  return { enter, exit, alpha: enter * (1 - exit) };
}

/** Countdown value in seconds, ticking down as p moves through [tin, tout]. */
export function countdown(start: number, elapsed: number, p: number, tin: number, tout: number) {
  return Math.max(0, Math.round(start - clamp((p - tin) / (tout - tin)) * elapsed));
}

export function formatHms(seconds: number) {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export function formatDays(seconds: number) {
  const d = Math.floor(seconds / 86400);
  const h = Math.floor((seconds % 86400) / 3600);
  return `${d}d ${String(h).padStart(2, "0")}h`;
}

/** Navy fade covering the seam between a fading shot and the next one. Returns 0..1 opacity. */
export function navyFade(shot: number, p: number, fadeShots: boolean[], span: number) {
  if (fadeShots[shot] && p > 1 - span) return clamp((p - (1 - span)) / span);
  if (shot > 0 && fadeShots[shot - 1] && p < span) return 1 - clamp(p / span);
  return 0;
}

/** Interpolate an anchor track (null = not tracked) at a fractional frame position. */
export function anchorAt(track: ([number, number] | null)[] | null | undefined, p: number) {
  if (!track || track.length === 0) return null;
  const { i0, i1, t } = framePosition(p, track.length);
  const a = track[i0];
  const b = track[i1];
  if (!a) return null;
  if (!b) return { x: a[0], y: a[1] };
  return { x: a[0] + (b[0] - a[0]) * t, y: a[1] + (b[1] - a[1]) * t };
}

export type Tone = "dark" | "light";

/** Thresholds (0..100 gamma-encoded grey) for switching copy to navy over bright frames, with hysteresis. */
export const TONE_ON = 62;
export const TONE_OFF = 54;

export function nextTone(prev: Tone, lum: number, allowLight: boolean): Tone {
  if (!allowLight) return "dark";
  return prev === "dark" ? (lum > TONE_ON ? "light" : "dark") : lum < TONE_OFF ? "dark" : "light";
}

/** Scrim strength multiplier: brighter frames behind white copy get a denser scrim. */
export function scrimK(tone: Tone, lum: number) {
  return tone === "light" ? 1 : clamp(0.6 + (lum - 40) / 50, 0.6, 1);
}

/** sRGB-encoded 0..100 grey → linear relative luminance. */
export function linear(v: number) {
  const c = v / 100;
  return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
}

export function contrast(l1: number, l2: number) {
  const [a, b] = l1 > l2 ? [l1, l2] : [l2, l1];
  return (a + 0.05) / (b + 0.05);
}
