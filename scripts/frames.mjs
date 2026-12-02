#!/usr/bin/env node
// Film → frames pipeline (docs/LANDING_PROMPT.md §6.3).
//
//   film/<file>-16x9.mp4, film/<file>-9x16.mp4  →  public/frames/<file>-<set>-<hash>/0001.webp …
//                                               →  public/posters/<file>-<set>[-static].{avif,webp}
//                                               →  public/frames/manifest.json (counts, bytes, luminance, anchors)
//
// Usage: node scripts/frames.mjs [--only=sunrise,sail] [--set=desktop|phone] [--force]
// Needs ffmpeg + ffprobe on PATH. Encodes are cached in .frames-cache/ keyed on input + settings.

import { spawn } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync } from "node:fs";
import { mkdir, readdir, readFile, rename, rm, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import { interpolateKeyframes, luminance, trackPoint } from "./lib/analysis.mjs";
import { cwebp, detectEncoders, encodeAvif, pool } from "./lib/encode.mjs";

const ROOT = path.resolve(import.meta.dirname, "..");
const FILM = path.join(ROOT, "film");
/** Source clips; defaults to film/. scripts/placeholder-frames.mjs points this at generated clips. */
const CLIPS = process.env.FILM_DIR ? path.resolve(process.env.FILM_DIR) : FILM;
// FRAMES_PUBLIC_DIR redirects all output (used to test the pipeline without touching public/).
const PUBLIC = process.env.FRAMES_PUBLIC_DIR ? path.resolve(process.env.FRAMES_PUBLIC_DIR) : path.join(ROOT, "public");
const OUT = path.join(PUBLIC, "frames");
const POSTERS = path.join(PUBLIC, "posters");
const CACHE = process.env.FRAMES_PUBLIC_DIR ? path.join(PUBLIC, ".frames-cache") : path.join(ROOT, ".frames-cache");

const args = Object.fromEntries(
  process.argv.slice(2).map((a) => {
    const [k, v] = a.replace(/^--/, "").split("=");
    return [k, v ?? true];
  }),
);
const only = typeof args.only === "string" ? new Set(args.only.split(",")) : null;
const onlySet = typeof args.set === "string" ? args.set : null;

function run(cmd, argv, { capture = false } = {}) {
  return new Promise((resolve, reject) => {
    const p = spawn(cmd, argv, { stdio: ["ignore", capture ? "pipe" : "ignore", "pipe"] });
    const chunks = [];
    let err = "";
    if (capture) p.stdout.on("data", (c) => chunks.push(c));
    p.stderr.on("data", (c) => (err += c));
    p.on("error", reject);
    p.on("close", (code) =>
      code === 0 ? resolve(Buffer.concat(chunks)) : reject(new Error(`${cmd} exited ${code}\n${err.slice(-2000)}`)),
    );
  });
}

async function probe(file) {
  const out = await run(
    "ffprobe",
    ["-v", "error", "-select_streams", "v:0", "-show_entries", "stream=width,height:format=duration", "-of", "json", file],
    { capture: true },
  );
  const j = JSON.parse(out.toString());
  return { width: j.streams[0].width, height: j.streams[0].height, duration: Number(j.format.duration) };
}

const even = (n) => Math.round(n / 2) * 2;

async function dirBytes(dir) {
  let total = 0;
  for (const f of await readdir(dir)) total += (await stat(path.join(dir, f))).size;
  return total;
}

async function hashDir(dir) {
  const h = createHash("sha256");
  for (const f of (await readdir(dir)).sort()) h.update(f).update(await readFile(path.join(dir, f)));
  return h.digest("hex").slice(0, 10);
}

/** Trim window + fps + filters shared by the encode and analysis passes so frame i means the same picture. */
function timeline(shot, set, duration) {
  const start = shot.trimStart ?? 0;
  const end = duration - (shot.trimEnd ?? 0);
  const filters = [`fps=${set.fps}`];
  return { start, end, filters };
}

async function encodeFrames(input, dest, shot, set, duration) {
  const { start, end, filters } = timeline(shot, set, duration);
  const vf = [...filters, set.denoise, `scale=${set.width}:-2:flags=lanczos`].filter(Boolean).join(",");
  await rm(dest, { recursive: true, force: true });
  await mkdir(dest, { recursive: true });
  if ((await detectEncoders()).libwebp) {
    await run("ffmpeg", [
      "-v", "error", "-ss", String(start), "-to", String(end), "-i", input,
      "-vf", vf, "-an",
      "-c:v", "libwebp", "-quality", String(set.quality), "-compression_level", "6", "-preset", "photo",
      path.join(dest, "%04d.webp"),
    ]);
  } else {
    // This ffmpeg has no libwebp: extract lossless PNGs, then encode each with cwebp.
    const png = `${dest}-png`;
    await rm(png, { recursive: true, force: true });
    await mkdir(png, { recursive: true });
    await run("ffmpeg", ["-v", "error", "-ss", String(start), "-to", String(end), "-i", input, "-vf", vf, "-an", path.join(png, "%04d.png")]);
    const files = (await readdir(png)).filter((n) => n.endsWith(".png")).sort();
    await pool(files, 6, (n) => cwebp(path.join(png, n), path.join(dest, n.replace(/\.png$/, ".webp")), { quality: set.quality }));
    await rm(png, { recursive: true, force: true });
  }
}

async function analyse(input, shot, set, duration, src, aw) {
  const { start, end, filters } = timeline(shot, set, duration);
  const ah = even((aw * src.height) / src.width);
  const raw = await run(
    "ffmpeg",
    ["-v", "error", "-ss", String(start), "-to", String(end), "-i", input,
      "-vf", [...filters, `scale=${aw}:${ah}`, "format=gray"].join(","), "-f", "rawvideo", "-"],
    { capture: true },
  );
  const size = aw * ah;
  const frames = [];
  for (let o = 0; o + size <= raw.length; o += size) frames.push(new Uint8Array(raw.buffer, raw.byteOffset + o, size));
  return { frames, w: aw, h: ah };
}

async function poster(input, time, width, base) {
  const vf = `scale=${width}:-2:flags=lanczos`;
  await encodeAvif({ input, time, vf, crf: 34, out: `${base}.avif` });
  const png = `${base}.tmp.png`;
  await run("ffmpeg", ["-v", "error", "-y", "-ss", String(time), "-i", input, "-frames:v", "1", "-vf", vf, png]);
  await cwebp(png, `${base}.webp`, { quality: 74 });
  await rm(png, { force: true });
}

async function main() {
  const config = JSON.parse(await readFile(path.join(FILM, "shots.config.json"), "utf8"));
  const anchors = existsSync(path.join(FILM, "anchors.json"))
    ? JSON.parse(await readFile(path.join(FILM, "anchors.json"), "utf8"))
    : {};
  const manifestPath = path.join(OUT, "manifest.json");
  const previous = existsSync(manifestPath) ? JSON.parse(await readFile(manifestPath, "utf8")) : null;
  const cacheState = existsSync(path.join(CACHE, "state.json"))
    ? JSON.parse(await readFile(path.join(CACHE, "state.json"), "utf8"))
    : {};
  await mkdir(OUT, { recursive: true });
  await mkdir(POSTERS, { recursive: true });
  await mkdir(CACHE, { recursive: true });

  const manifest = {
    version: 1,
    generatedAt: new Date().toISOString(),
    placeholder: process.env.FRAMES_PLACEHOLDER === "1",
    base: "/frames",
    posterBase: "/posters",
    shots: [],
  };
  const keep = new Set();

  for (const shot of config.shots) {
    const prevShot = previous?.shots.find((s) => s.key === shot.key);
    const entry = { key: shot.key, file: shot.file, staticP: shot.staticP, sets: {} };

    for (const [setName, defaults] of Object.entries(config.sets)) {
      const set = { ...defaults, ...(shot[setName] ?? {}) };
      const input = path.join(CLIPS, `${shot.file}-${set.suffix}.mp4`);
      const skip = (only && !only.has(shot.key)) || (onlySet && onlySet !== setName);
      if (!existsSync(input)) {
        console.warn(`! missing ${path.relative(ROOT, input)} — run pnpm frames:placeholder or add the clip`);
        if (prevShot?.sets[setName]) entry.sets[setName] = prevShot.sets[setName];
        continue;
      }
      if (skip && prevShot?.sets[setName]) {
        entry.sets[setName] = prevShot.sets[setName];
        keep.add(prevShot.sets[setName].dir);
        continue;
      }

      const src = await probe(input);
      const inStat = await stat(input);
      const cacheKey = createHash("sha256")
        .update(JSON.stringify({ set, trim: [shot.trimStart, shot.trimEnd], staticP: shot.staticP, anchor: anchors[shot.key]?.[setName], size: inStat.size, mtime: inStat.mtimeMs, avif: !!args.avif, aw: config.analysisWidth, v: 3 }))
        .digest("hex")
        .slice(0, 16);
      const label = `${shot.file}-${setName}`;
      const cached = cacheState[label];
      if (!args.force && cached?.cacheKey === cacheKey && existsSync(path.join(OUT, cached.entry.dir))) {
        console.log(`= ${label} (cached)`);
        entry.sets[setName] = cached.entry;
        keep.add(cached.entry.dir);
        continue;
      }

      const t0 = Date.now();
      const tmp = path.join(CACHE, "build", label);
      await encodeFrames(input, tmp, shot, set, src.duration);
      const files = (await readdir(tmp)).filter((f) => f.endsWith(".webp")).sort();
      const count = files.length;
      const bytes = await dirBytes(tmp);
      const hash = await hashDir(tmp);
      const dir = `${label}-${hash}`;
      await rm(path.join(OUT, dir), { recursive: true, force: true });
      await rename(tmp, path.join(OUT, dir));
      keep.add(dir);

      // Analysis pass: luminance per frame + tracked anchor.
      const { frames, w, h } = await analyse(input, shot, set, src.duration, src, config.analysisWidth ?? 256);
      const n = Math.min(count, frames.length);
      const lum = [];
      const grid = [];
      for (let i = 0; i < n; i++) {
        const l = luminance(frames[i], w, h);
        lum.push(l.avg);
        grid.push(l.grid);
      }
      let anchor = null;
      const a = anchors[shot.key]?.[setName];
      if (a?.keyframes) anchor = interpolateKeyframes(a.keyframes, n);
      else if (a) {
        const at = (p) => Math.round(p * (n - 1));
        anchor = trackPoint(frames.slice(0, n), w, h, {
          seed: at(a.at), x: a.x, y: a.y, box: a.box ?? 0.1, from: at(a.range?.[0] ?? 0), to: at(a.range?.[1] ?? 1),
        });
      }

      // Posters: first frame (LCP for shot 1) and the reduced-motion still at staticP.
      const { start, end } = timeline(shot, set, src.duration);
      const posterBase = `${label}`;
      await poster(input, start, set.width, path.join(POSTERS, posterBase));
      const staticTime = Math.min(end - 0.05, start + shot.staticP * (end - start));
      await poster(input, staticTime, set.width, path.join(POSTERS, `${posterBase}-static`));
      const width = set.width;
      const height = even((set.width * src.height) / src.width);

      entry.sets[setName] = {
        dir,
        frames: count,
        fps: set.fps,
        width,
        height,
        bytes,
        ext: "webp",
        avif: !!args.avif,
        poster: `${posterBase}`,
        staticPoster: `${posterBase}-static`,
        lum,
        grid,
        anchor,
      };
      cacheState[label] = { cacheKey, entry: entry.sets[setName] };
      console.log(
        `✓ ${label}: ${count} frames @ ${set.fps}fps ${width}×${height} q${set.quality} — ${(bytes / 1048576).toFixed(2)} MB (${Math.round(bytes / count / 1024)} KB/frame) in ${((Date.now() - t0) / 1000).toFixed(1)}s`,
      );
    }
    manifest.shots.push(entry);
  }

  // Remove stale hashed folders.
  for (const d of await readdir(OUT)) {
    if (d === "manifest.json") continue;
    if (!keep.has(d)) await rm(path.join(OUT, d), { recursive: true, force: true });
  }

  await writeFile(manifestPath, JSON.stringify(manifest));
  await writeFile(path.join(CACHE, "state.json"), JSON.stringify(cacheState));

  const totals = {};
  for (const s of manifest.shots) for (const [k, v] of Object.entries(s.sets)) totals[k] = (totals[k] ?? 0) + v.bytes;
  console.log("\nTotals:", Object.entries(totals).map(([k, v]) => `${k} ${(v / 1048576).toFixed(1)} MB`).join(" · "));
  console.log(`Manifest: ${path.relative(ROOT, manifestPath)} (${((await stat(manifestPath)).size / 1024).toFixed(0)} KB)`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
