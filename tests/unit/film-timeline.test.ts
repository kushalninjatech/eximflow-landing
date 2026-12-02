import { describe, expect, it } from "vitest";
import { shots } from "@/content/film";
import { parseManifest, progressiveOrder, frameUrl, type FrameSet } from "@/lib/film/manifest";
import {
  anchorAt,
  buildLayout,
  countdown,
  coverFit,
  envelope,
  formatDays,
  formatHms,
  frameIndex,
  framePosition,
  locate,
  navyFade,
  nextTone,
  toScreen,
  totalFor,
} from "@/lib/film/timeline";
import config from "@/film/shots.config.json";

describe("frame index math (brief §6.1)", () => {
  it("maps p to round(p·(n−1)) and clamps", () => {
    expect(frameIndex(0, 96)).toBe(0);
    expect(frameIndex(1, 96)).toBe(95);
    expect(frameIndex(0.5, 96)).toBe(48);
    expect(frameIndex(-0.2, 96)).toBe(0);
    expect(frameIndex(1.4, 96)).toBe(95);
  });

  it("gives blend partners and a fractional weight", () => {
    expect(framePosition(0.5, 11)).toEqual({ i0: 5, i1: 6, t: 0 });
    const f = framePosition(0.525, 11);
    expect(f.i0).toBe(5);
    expect(f.i1).toBe(6);
    expect(f.t).toBeCloseTo(0.25, 5);
    expect(framePosition(1, 11)).toEqual({ i0: 10, i1: 10, t: 0 });
  });
});

describe("master timeline", () => {
  const lengths = shots.map((s) => s.scrollVh.desktop);
  const layout = buildLayout(lengths);

  it("locates shot and local progress from overall progress", () => {
    expect(locate(layout, lengths, 0)).toMatchObject({ shot: 0, p: 0 });
    expect(locate(layout, lengths, 1)).toMatchObject({ shot: 5, p: 1 });
    const mid = totalFor(layout, lengths, 2, 0.4);
    const got = locate(layout, lengths, mid);
    expect(got.shot).toBe(2);
    expect(got.p).toBeCloseTo(0.4, 6);
  });

  it("round-trips every shot boundary", () => {
    for (let s = 0; s < lengths.length; s++) {
      const t = totalFor(layout, lengths, s, 0.25);
      expect(locate(layout, lengths, t).shot).toBe(s);
    }
  });

  it("keeps the film at ~24 viewport heights on desktop and shorter on phones", () => {
    expect(layout.total).toBeGreaterThanOrEqual(20);
    expect(layout.total).toBeLessThanOrEqual(28);
    expect(buildLayout(shots.map((s) => s.scrollVh.phone)).total).toBeLessThan(layout.total);
  });
});

describe("overlay envelopes", () => {
  it("hero items (in ≤ 0) are visible at p = 0 and gone after out", () => {
    expect(envelope(0, 0, 0.35).alpha).toBe(1);
    expect(envelope(0.36, 0, 0.35).alpha).toBe(0);
  });

  it("items fade in after `in` and are invisible before", () => {
    expect(envelope(0.1, 0.15, 0.9).alpha).toBe(0);
    expect(envelope(0.3, 0.15, 0.9).alpha).toBe(1);
    const mid = envelope(0.18, 0.15, 0.9).alpha;
    expect(mid).toBeGreaterThan(0);
    expect(mid).toBeLessThan(1);
  });

  it("every overlay window in content/film.ts is well formed", async () => {
    const film = await import("@/content/film");
    const windows: { in: number; out: number }[] = [];
    const walk = (o: unknown) => {
      if (o && typeof o === "object") {
        const r = o as Record<string, unknown>;
        if (typeof r.in === "number" && typeof r.out === "number") windows.push(r as { in: number; out: number });
        Object.values(r).forEach(walk);
      }
    };
    [film.sunrise, film.documents, film.port, film.sail, film.clouds, film.arrival].forEach(walk);
    expect(windows.length).toBeGreaterThan(20);
    for (const w of windows) {
      expect(w.in).toBeGreaterThanOrEqual(0);
      expect(w.out).toBeGreaterThan(w.in);
    }
  });
});

describe("countdowns are derived from p, not timers", () => {
  it("ticks down across the window and formats", () => {
    const start = 31 * 3600 + 12 * 60 + 4;
    expect(formatHms(countdown(start, 8 * 3600, 0.2, 0.35, 0.85))).toBe("31:12:04");
    expect(formatHms(countdown(start, 8 * 3600, 0.85, 0.35, 0.85))).toBe("23:12:04");
    expect(formatHms(countdown(start, 8 * 3600, 1, 0.35, 0.85))).toBe("23:12:04");
    expect(formatDays(2 * 86400 + 4 * 3600)).toBe("2d 04h");
  });
});

describe("cover fit and anchors", () => {
  it("covers wider and taller boxes", () => {
    const wide = coverFit(1600, 900, 3440, 1440);
    expect(wide.w).toBeCloseTo(3440);
    expect(wide.h).toBeGreaterThan(1440);
    const tall = coverFit(1600, 900, 390, 844);
    expect(tall.h).toBeCloseTo(844);
    expect(tall.w).toBeGreaterThan(390);
    expect(toScreen(tall, 0.5, 0.5)).toEqual({ x: 195, y: 422 });
  });

  it("interpolates tracked points and returns null where untracked", () => {
    const track: ([number, number] | null)[] = [null, [0.2, 0.2], [0.4, 0.6]];
    expect(anchorAt(track, 0)).toBeNull();
    const a = anchorAt(track, 0.75)!;
    expect(a.x).toBeCloseTo(0.3);
    expect(a.y).toBeCloseTo(0.4);
  });
});

describe("navy fade covers the shot 3 → 4 seam only", () => {
  const fades = shots.map((s) => !!s.fadeOutToNavy);
  it("is opaque at the seam and clear mid-shot", () => {
    expect(navyFade(2, 1, fades, 0.07)).toBe(1);
    expect(navyFade(3, 0, fades, 0.07)).toBe(1);
    expect(navyFade(2, 0.5, fades, 0.07)).toBe(0);
    expect(navyFade(1, 1, fades, 0.07)).toBe(0);
  });
});

describe("tone hysteresis", () => {
  it("switches to navy only where allowed, without flicker", () => {
    expect(nextTone("dark", 90, false)).toBe("dark");
    expect(nextTone("dark", 70, true)).toBe("light");
    expect(nextTone("light", 58, true)).toBe("light");
    expect(nextTone("light", 40, true)).toBe("dark");
  });
});

describe("manifest", () => {
  const set = { dir: "01-sunrise-desktop-abc", frames: 50, ext: "webp" } as FrameSet;

  it("builds zero-padded frame URLs", () => {
    expect(frameUrl(set, 0, "/frames")).toBe("/frames/01-sunrise-desktop-abc/0001.webp");
    expect(frameUrl(set, 49, "https://cdn.example/f")).toBe("https://cdn.example/f/01-sunrise-desktop-abc/0050.webp");
  });

  it("rejects malformed manifests", () => {
    expect(() => parseManifest({})).toThrow();
    expect(() => parseManifest({ shots: [{ key: "a", sets: { desktop: { frames: 0, dir: "" } } }] })).toThrow();
  });

  it("orders frames keyframes-first and covers every frame once", () => {
    const order = progressiveOrder(50);
    expect(order.slice(0, 7)).toEqual([0, 8, 16, 24, 32, 40, 48]);
    expect(new Set(order).size).toBe(50);
    expect(order).toContain(49);
    const half = progressiveOrder(50, 2);
    expect(half.every((i) => i % 2 === 0 || i === 49)).toBe(true);
  });

  it("film/shots.config.json staticP matches content/film.ts", () => {
    for (const s of shots) {
      const c = config.shots.find((x) => x.key === s.key);
      expect(c, s.key).toBeTruthy();
      expect(c!.staticP).toBe(s.staticP);
      expect(c!.file).toBe(s.file);
    }
  });
});
