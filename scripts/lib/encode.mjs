// Image encoding that adapts to the local ffmpeg build. Homebrew's ffmpeg has shipped with and
// without libaom/libwebp; this picks what exists: AVIF via libaom or SVT-AV1 (`avif=1`), WebP via
// ffmpeg's libwebp or the standalone `cwebp`.

import { spawn } from "node:child_process";

export function run(cmd, args, { capture = false } = {}) {
  return new Promise((resolve, reject) => {
    const p = spawn(cmd, args, { stdio: ["ignore", capture ? "pipe" : "ignore", "pipe"] });
    const chunks = [];
    let err = "";
    if (capture) p.stdout.on("data", (c) => chunks.push(c));
    p.stderr.on("data", (c) => (err += c));
    p.on("error", reject);
    p.on("close", (code) =>
      code === 0 ? resolve(Buffer.concat(chunks)) : reject(new Error(`${cmd} exited ${code}\n${err.slice(-1500)}`)),
    );
  });
}

let encoders = null;

/** Which encoders this ffmpeg has (cached). */
export async function detectEncoders() {
  if (encoders) return encoders;
  const out = (await run("ffmpeg", ["-hide_banner", "-encoders"], { capture: true })).toString();
  encoders = {
    libaom: /\blibaom-av1\b/.test(out),
    svtav1: /\blibsvtav1\b/.test(out),
    libwebp: /\blibwebp\b/.test(out),
  };
  if (!encoders.libaom && !encoders.svtav1) console.warn("! no AV1 encoder in ffmpeg: AVIF output skipped");
  return encoders;
}

/** ffmpeg args that encode one still AVIF from the (already filtered) input. */
export async function avifArgs(crf) {
  const e = await detectEncoders();
  if (e.libaom) return ["-c:v", "libaom-av1", "-still-picture", "1", "-crf", String(crf), "-cpu-used", "5", "-row-mt", "1"];
  if (e.svtav1) return ["-c:v", "libsvtav1", "-svtav1-params", "avif=1", "-crf", String(crf), "-preset", "6"];
  return null;
}

/**
 * Encode a still image (file path, or a video at `time` seconds) to AVIF.
 * `vf` is an ffmpeg filter chain applied before encoding (scaling etc.). Returns false if no encoder.
 */
export async function encodeAvif({ input, time, vf, crf, out }) {
  const codec = await avifArgs(crf);
  if (!codec) return false;
  // SVT-AV1 is 4:2:0 only; libaom keeps 4:4:4 when asked.
  const fmt = (await detectEncoders()).libaom ? "yuv444p" : "yuv420p";
  await run("ffmpeg", [
    "-v", "error", "-y",
    ...(time !== undefined ? ["-ss", String(time)] : []),
    "-i", input, "-frames:v", "1",
    "-vf", [vf, `format=${fmt}`].filter(Boolean).join(","),
    ...codec, "-f", "avif", out,
  ]);
  return true;
}

/**
 * Encode one image (file path, or a video at `time` seconds) to WebP: ffmpeg's libwebp when this build
 * has it, otherwise the standalone `cwebp` via a temporary PNG. `width` 0 keeps the size.
 */
export async function encodeWebp({ input, time, width = 0, quality, out }) {
  const vf = width ? [`scale=${width}:-2:flags=lanczos`] : [];
  if ((await detectEncoders()).libwebp) {
    await run("ffmpeg", [
      "-v", "error", "-y", ...(time !== undefined ? ["-ss", String(time)] : []), "-i", input, "-frames:v", "1",
      ...(vf.length ? ["-vf", vf.join(",")] : []), "-c:v", "libwebp", "-quality", String(quality), out,
    ]);
    return;
  }
  const png = `${out}.tmp.png`;
  await run("ffmpeg", ["-v", "error", "-y", ...(time !== undefined ? ["-ss", String(time)] : []), "-i", input, "-frames:v", "1", ...(vf.length ? ["-vf", vf.join(",")] : []), png]);
  try {
    await cwebp(png, out, { quality });
  } finally {
    await run("rm", ["-f", png]);
  }
}

/** Encode a PNG to WebP with cwebp (`width` 0 keeps the size). */
export function cwebp(png, out, { quality, width = 0, height = 0 }) {
  const args = ["-quiet", "-q", String(quality), "-preset", "photo"];
  if (width || height) args.push("-resize", String(width), String(height));
  return run("cwebp", [...args, png, "-o", out]);
}

/** Run async jobs with a concurrency limit. */
export async function pool(items, limit, fn) {
  let i = 0;
  const workers = Array.from({ length: Math.min(limit, items.length) }, async () => {
    while (i < items.length) {
      const k = i++;
      await fn(items[k], k);
    }
  });
  await Promise.all(workers);
}
