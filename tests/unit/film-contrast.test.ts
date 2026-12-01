/**
 * L3 acceptance: contrast of film copy against every frame it appears over (automated sampling).
 *
 * Model: for each frame where a shot's headline is on screen, take the brightest 3×3 luminance cell
 * behind the copy (from the manifest), blend in the scrim at the copy's position (scaled by the same
 * luminance-adaptive factor the engine uses), and compare with the text colour for the tone the
 * engine would pick. Headlines are WCAG "large text" (≥ 24px bold) → ≥ 3:1; the hero body copy → ≥ 4.5:1.
 * Text shadows add margin on top of this and are not counted.
 */
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { clouds, documents, port, sail, shots, sunrise, arrival } from "@/content/film";
import type { Manifest } from "@/lib/film/manifest";
import { contrast, envelope, linear, nextTone, scrimK, type Tone } from "@/lib/film/timeline";

const manifestPath = path.join(process.cwd(), "public/frames/manifest.json");
const manifest: Manifest | null = existsSync(manifestPath) ? JSON.parse(readFileSync(manifestPath, "utf8")) : null;

const NAVY_INK = linear((0x0f / 255) * 100) * 0.2 + linear((0x15 / 255) * 100) * 0.7 + linear((0x20 / 255) * 100) * 0.1;
const PAPER = linear((0xf4 / 255) * 100);
const INK = 0.0225; // #1F2A3A
const WHITE = 1;

type Copy = {
  label: string;
  window: { in: number; out: number };
  min: number;
  /** cells behind the copy, and scrim alpha at the copy (from the gradients in components/film/overlays). */
  desktop: { cells: number[]; scrim: number };
  phone: { cells: number[]; scrim: number };
};

const PHONE_TOP = { cells: [0, 1], scrim: 0.72 };

const copies: Copy[][] = [
  [
    { label: "hero h1", window: sunrise.h1, min: 3, desktop: { cells: [1], scrim: 0.7 }, phone: { cells: [0, 3], scrim: 0.84 } },
    { label: "hero sub", window: sunrise.sub, min: 4.5, desktop: { cells: [4], scrim: 0.6 }, phone: { cells: [3, 4], scrim: 0.81 } },
  ],
  [
    { label: "documents h2a", window: documents.h2a, min: 3, desktop: { cells: [3], scrim: 0.35 }, phone: PHONE_TOP },
    { label: "documents h2b", window: documents.h2b, min: 3, desktop: { cells: [3], scrim: 0.35 }, phone: PHONE_TOP },
  ],
  [{ label: "port h2", window: port.h2, min: 3, desktop: { cells: [5], scrim: 0.5 }, phone: PHONE_TOP }],
  [{ label: "sail h2", window: sail.h2, min: 3, desktop: { cells: [0], scrim: 0.45 }, phone: PHONE_TOP }],
  [{ label: "clouds h2", window: clouds.h2, min: 3, desktop: { cells: [3, 4], scrim: 0.42 }, phone: PHONE_TOP }],
  [{ label: "arrival h2", window: arrival.h2, min: 3, desktop: { cells: [1, 4], scrim: 0.55 }, phone: PHONE_TOP }],
];

const PHONE_TONE_CELLS = [0, 1];

describe.skipIf(!manifest || manifest.placeholder)("film copy contrast on every frame", () => {
  for (const set of ["desktop", "phone"] as const) {
    it(`${set}: every headline passes`, () => {
      const failures: string[] = [];
      let sampled = 0;
      shots.forEach((shot, s) => {
        const fs = manifest!.shots[s].sets[set];
        if (!fs) return;
        const toneCells = set === "phone" ? PHONE_TONE_CELLS : shot.toneCells;
        let tone: Tone = "dark";
        for (let i = 0; i < fs.frames; i++) {
          const p = i / (fs.frames - 1);
          const g = fs.grid[i];
          const toneLum = toneCells.reduce((a, c) => a + g[c], 0) / toneCells.length;
          tone = nextTone(tone, toneLum, !!shot.lightTone);
          const k = scrimK(tone, toneLum);
          for (const copy of copies[s]) {
            if (envelope(p, copy.window.in, copy.window.out).alpha < 0.9) continue;
            const spot = copy[set];
            const bg = linear(Math.max(...spot.cells.map((c) => g[c])));
            const a = Math.min(1, spot.scrim * k);
            const scrimColour = tone === "light" ? PAPER : NAVY_INK;
            const eff = bg * (1 - a) + scrimColour * a;
            const ratio = contrast(tone === "light" ? INK : WHITE, eff);
            sampled++;
            if (ratio < copy.min) failures.push(`${copy.label} frame ${i} (p=${p.toFixed(2)}, ${tone}): ${ratio.toFixed(2)} < ${copy.min}`);
          }
        }
      });
      expect(sampled).toBeGreaterThan(100);
      expect(failures).toEqual([]);
    });
  }
});
