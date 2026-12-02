#!/usr/bin/env node
// Real product screenshots for the landing page.
//
//   FRONTEND_URL (default http://localhost:3100, the eximflow-frontend app in mock mode)
//     → public/product/<name>-<w>.{avif,webp}   (two widths: 1x and 2x of the display size)
//   Shots are listed in product/*.json (one file per section owner); sizes come from those files
//   (see lib/productShots.ts), so nothing else is generated.
//
// Usage: node scripts/product-shots.mjs [--only=operations,purser]
// Needs: the frontend running, Playwright's Chromium, ffmpeg (libaom) and cwebp on PATH.

import { mkdir, readdir, readFile, rm } from "node:fs/promises";
import path from "node:path";
import { chromium } from "@playwright/test";
import { encodeAvif, encodeWebp } from "./lib/encode.mjs";

const ROOT = path.resolve(import.meta.dirname, "..");
const OUT = path.join(ROOT, "public", "product");
const TMP = path.join(ROOT, ".product-cache");
const BASE = (process.env.FRONTEND_URL ?? "http://localhost:3100").replace(/\/$/, "");
const only = process.argv.find((a) => a.startsWith("--only="))?.slice(7).split(",");

/** Hide framework/dev chrome and freeze motion so captures are clean and repeatable. */
const CLEAN_CSS = `
  nextjs-portal, [data-nextjs-toast], [data-next-badge-root] { display: none !important; }
  *, *::before, *::after { animation-duration: 0s !important; animation-delay: 0s !important; transition: none !important; caret-color: transparent !important; }
`;

async function main() {
  const dir = path.join(ROOT, "product");
  const files = (await readdir(dir)).filter((f) => f.endsWith(".json")).sort();
  const configs = await Promise.all(files.map(async (f) => JSON.parse(await readFile(path.join(dir, f), "utf8"))));
  const config = {
    shots: configs.flatMap((c) => (c.shots ?? []).map((s) => ({ ...c.defaults, ...s }))),
  };
  await mkdir(OUT, { recursive: true });
  await mkdir(TMP, { recursive: true });

  const browser = await chromium.launch();
  for (const shot of config.shots) {
    if (only && !only.includes(shot.name)) continue;
    const { width = 1440, height = 900, scale = 2 } = shot;
    const ctx = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: scale, colorScheme: "light", reducedMotion: "reduce" });
    const host = new URL(BASE).hostname;
    const cookies = Object.entries(shot.cookies ?? {}).map(([name, value]) => ({ name, value, domain: host, path: "/" }));
    if (cookies.length) await ctx.addCookies(cookies);
    const page = await ctx.newPage();
    await page.goto(BASE + shot.route, { waitUntil: "load", timeout: 120_000 });
    await page.addStyleTag({ content: CLEAN_CSS });
    await page.waitForTimeout(2500);
    for (const step of shot.steps ?? []) {
      if (step.click) await page.getByText(step.click, { exact: false }).first().click({ timeout: 20_000 });
      await page.waitForTimeout(step.wait ?? 1500);
    }
    await page.mouse.move(width - 2, height - 2); // no hover states
    const png = path.join(TMP, `${shot.name}.png`);
    await page.screenshot({ path: png });
    await ctx.close();

    const pxW = width * scale;
    // Two renditions: full device resolution and half (≈ 1x on most layouts).
    const widths = [Math.round(pxW / 2), pxW];
    for (const w of widths) {
      const base = path.join(OUT, `${shot.name}-${w}`);
      await rm(`${base}.avif`, { force: true });
      await encodeAvif({ input: png, vf: `scale=${w}:-2:flags=lanczos`, crf: 30, out: `${base}.avif` });
      await encodeWebp({ input: png, width: w, quality: 82, out: `${base}.webp` });
    }
    console.log(`✓ ${shot.name} ${width}×${height}@${scale}x`);
  }
  await browser.close();
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
