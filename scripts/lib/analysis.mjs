// Pure frame-analysis helpers used by scripts/frames.mjs (unit-tested in tests/unit/analysis.test.ts).

/**
 * Luminance stats for one 8-bit grayscale frame.
 * @returns {{ avg: number, grid: number[] }} avg and a 3×3 grid (row-major), all 0..100 integers.
 */
export function luminance(gray, w, h) {
  const sums = new Float64Array(9);
  const counts = new Float64Array(9);
  let total = 0;
  for (let y = 0; y < h; y++) {
    const gy = Math.min(2, Math.floor((y * 3) / h));
    for (let x = 0; x < w; x++) {
      const v = gray[y * w + x];
      const g = gy * 3 + Math.min(2, Math.floor((x * 3) / w));
      sums[g] += v;
      counts[g]++;
      total += v;
    }
  }
  const pct = (v) => Math.round((v / 255) * 100);
  return {
    avg: pct(total / (w * h)),
    grid: Array.from(sums, (s, i) => pct(s / counts[i])),
  };
}

function patch(gray, w, h, cx, cy, r) {
  const size = 2 * r + 1;
  const out = new Float32Array(size * size);
  let i = 0;
  for (let y = cy - r; y <= cy + r; y++) {
    const yy = Math.min(h - 1, Math.max(0, y));
    for (let x = cx - r; x <= cx + r; x++) {
      out[i++] = gray[yy * w + Math.min(w - 1, Math.max(0, x))];
    }
  }
  return out;
}

/** Zero-mean normalised cross-correlation between two equal-length patches (-1..1). */
export function ncc(a, b) {
  const n = a.length;
  let ma = 0;
  let mb = 0;
  for (let i = 0; i < n; i++) {
    ma += a[i];
    mb += b[i];
  }
  ma /= n;
  mb /= n;
  let num = 0;
  let da = 0;
  let db = 0;
  for (let i = 0; i < n; i++) {
    const x = a[i] - ma;
    const y = b[i] - mb;
    num += x * y;
    da += x * x;
    db += y * y;
  }
  const den = Math.sqrt(da * db);
  return den === 0 ? 0 : num / den;
}

/**
 * Track a point through grayscale frames by template matching from a seed frame,
 * forward and backward within [from, to]. The template adapts slowly so gradual zoom is followed.
 * @param {Uint8Array[]} frames
 * @returns {(null | [number, number])[]} frame-space (0..1) points, null outside the range
 */
export function trackPoint(frames, w, h, { seed, x, y, box, from, to, search = 6, adapt = 0.25 }) {
  const r = Math.max(4, Math.round((box * w) / 2));
  const out = new Array(frames.length).fill(null);
  const sx = Math.round(x * w);
  const sy = Math.round(y * h);
  out[seed] = [sx, sy];

  const run = (dir) => {
    let tpl = patch(frames[seed], w, h, sx, sy, r);
    let px = sx;
    let py = sy;
    for (let i = seed + dir; i >= from && i <= to; i += dir) {
      let best = -2;
      let bx = px;
      let by = py;
      for (let dy = -search; dy <= search; dy++) {
        for (let dx = -search; dx <= search; dx++) {
          const score = ncc(tpl, patch(frames[i], w, h, px + dx, py + dy, r));
          if (score > best) {
            best = score;
            bx = px + dx;
            by = py + dy;
          }
        }
      }
      px = bx;
      py = by;
      out[i] = [px, py];
      const cur = patch(frames[i], w, h, px, py, r);
      for (let k = 0; k < tpl.length; k++) tpl[k] = tpl[k] * (1 - adapt) + cur[k] * adapt;
    }
  };
  run(1);
  run(-1);
  return smooth(out, 2).map((p) => (p ? [round3(p[0] / w), round3(p[1] / h)] : null));
}

/** Centred moving average over non-null neighbours (radius k). */
export function smooth(points, k) {
  return points.map((p, i) => {
    if (!p) return null;
    let sx = 0;
    let sy = 0;
    let n = 0;
    for (let j = i - k; j <= i + k; j++) {
      const q = points[j];
      if (q) {
        sx += q[0];
        sy += q[1];
        n++;
      }
    }
    return [sx / n, sy / n];
  });
}

/** Linear interpolation of manual keyframes [{p,x,y}] over `count` frames; null outside the keyed range. */
export function interpolateKeyframes(keyframes, count) {
  const ks = [...keyframes].sort((a, b) => a.p - b.p);
  return Array.from({ length: count }, (_, i) => {
    const p = count === 1 ? 0 : i / (count - 1);
    if (p < ks[0].p || p > ks[ks.length - 1].p) return null;
    let j = 0;
    while (j < ks.length - 2 && p > ks[j + 1].p) j++;
    const a = ks[j];
    const b = ks[Math.min(j + 1, ks.length - 1)];
    const t = b.p === a.p ? 0 : (p - a.p) / (b.p - a.p);
    return [round3(a.x + (b.x - a.x) * t), round3(a.y + (b.y - a.y) * t)];
  });
}

export function round3(v) {
  return Math.round(v * 1000) / 1000;
}

/** Frame index for progress p in a shot of `count` frames (brief §6.1). */
export function frameIndex(p, count) {
  return Math.round(Math.min(1, Math.max(0, p)) * (count - 1));
}
