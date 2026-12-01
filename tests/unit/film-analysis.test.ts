import { describe, expect, it } from "vitest";
import { interpolateKeyframes, luminance, ncc, trackPoint } from "../../scripts/lib/analysis.mjs";

function frame(w: number, h: number, bx: number, by: number, size = 8) {
  const f = new Uint8Array(w * h).fill(30);
  for (let y = by; y < by + size; y++) for (let x = bx; x < bx + size; x++) f[y * w + x] = x % 2 ? 250 : 180;
  return f;
}

describe("frame analysis", () => {
  it("computes average and 3×3 luminance", () => {
    const w = 30;
    const h = 30;
    const f = new Uint8Array(w * h).fill(0);
    for (let y = 0; y < 10; y++) for (let x = 0; x < 10; x++) f[y * w + x] = 255;
    const l = luminance(f, w, h);
    expect(l.grid[0]).toBe(100);
    expect(l.grid[8]).toBe(0);
    expect(l.avg).toBe(11);
  });

  it("ncc is 1 for identical patches", () => {
    const a = Float32Array.from([1, 2, 3, 4]);
    expect(ncc(a, a)).toBeCloseTo(1);
  });

  it("tracks a moving textured box", () => {
    const w = 120;
    const h = 80;
    const frames = Array.from({ length: 12 }, (_, i) => frame(w, h, 20 + i * 3, 30 + i));
    const track = trackPoint(frames, w, h, { seed: 0, x: 24 / w, y: 34 / h, box: 0.08, from: 0, to: 11 });
    const last = track[11]!;
    expect(last[0] * w).toBeGreaterThan(50);
    expect(Math.abs(last[0] * w - (24 + 33))).toBeLessThan(4);
    expect(Math.abs(last[1] * h - (34 + 11))).toBeLessThan(4);
  });

  it("interpolates manual keyframes", () => {
    const pts = interpolateKeyframes(
      [
        { p: 0.5, x: 0, y: 0 },
        { p: 1, x: 1, y: 1 },
      ],
      5,
    );
    expect(pts[0]).toBeNull();
    expect(pts[2]).toEqual([0, 0]);
    expect(pts[3]).toEqual([0.5, 0.5]);
    expect(pts[4]).toEqual([1, 1]);
  });
});
