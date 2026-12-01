#!/usr/bin/env node
// Placeholder film (brief §6.4): synthetic clips for every shot and aspect ratio — a slowly shifting
// navy→cyan gradient, a coral box moving across the frame (stands in for the container/ship so anchors
// and overlays can be exercised), and the shot name + frame number in a corner. The clips are written to
// .frames-cache/placeholder/ and then run through the real pipeline (scripts/frames.mjs), so counts,
// sizes and the manifest format are identical to real footage. Real clips in film/ are never touched.
//
// Usage: node scripts/placeholder-frames.mjs [--only-missing]

import { spawn } from "node:child_process";
import { existsSync } from "node:fs";
import { mkdir, readFile } from "node:fs/promises";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const OUT = path.join(process.env.FRAMES_PUBLIC_DIR ? path.resolve(process.env.FRAMES_PUBLIC_DIR) : ROOT, ".frames-cache", "placeholder");
const onlyMissing = process.argv.includes("--only-missing");

const run = (cmd, args, env) =>
  new Promise((resolve, reject) => {
    const p = spawn(cmd, args, { stdio: ["ignore", "inherit", "inherit"], env: { ...process.env, ...env } });
    p.on("error", reject);
    p.on("close", (c) => (c === 0 ? resolve() : reject(new Error(`${cmd} exited ${c}`))));
  });

const config = JSON.parse(await readFile(path.join(ROOT, "film", "shots.config.json"), "utf8"));
const DURATION = { sunrise: 5, documents: 9, port: 8, sail: 7, clouds: 8, arrival: 8 };
const SIZES = { "16x9": [960, 540], "9x16": [540, 960] }; // half-res: the pipeline scales to the set width

await mkdir(OUT, { recursive: true });
for (const shot of config.shots) {
  for (const [suffix, [w, h]] of Object.entries(SIZES)) {
    const real = path.join(ROOT, "film", `${shot.file}-${suffix}.mp4`);
    const dest = path.join(OUT, `${shot.file}-${suffix}.mp4`);
    if (onlyMissing && existsSync(real)) {
      // Reuse the real clip so the pipeline sees one consistent folder.
      await run("ln", ["-sf", real, dest]);
      continue;
    }
    const d = DURATION[shot.key] ?? 8;
    const box = Math.round(Math.min(w, h) * 0.18);
    const label = `${shot.file}  ${suffix}`;
    const filter = [
      `gradients=s=${w}x${h}:c0=0x253042:c1=0x0AD2EE:c2=0x1586D2:n=3:speed=0.004:d=${d}:r=12[g]`,
      `[g]drawbox=x='(iw-${box})*t/${d}':y='ih*0.45+ih*0.08*sin(t)':w=${box}:h=${Math.round(box * 0.42)}:color=0xF97D5B@0.95:t=fill,` +
        `drawtext=text='${label}':x=40:y=40:fontsize=${Math.round(h / 28)}:fontcolor=white@0.9,` +
        `drawtext=text='frame %{frame_num}':x=40:y=${40 + Math.round(h / 22)}:fontsize=${Math.round(h / 34)}:fontcolor=white@0.7`,
    ].join(";");
    console.log(`placeholder ${shot.file}-${suffix} (${d}s)`);
    await run("ffmpeg", ["-v", "error", "-y", "-filter_complex", filter, "-t", String(d), "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "28", dest]);
  }
}

await run("node", [path.join(ROOT, "scripts", "frames.mjs"), "--force"], { FILM_DIR: OUT, FRAMES_PLACEHOLDER: onlyMissing ? "0" : "1" });
