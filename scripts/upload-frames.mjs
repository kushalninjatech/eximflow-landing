#!/usr/bin/env node
// Upload public/frames to an S3-compatible bucket (Cloudflare R2 recommended) — brief §6.3 step 5.
// Hashed frame folders get `Cache-Control: public, max-age=31536000, immutable`; manifest.json gets a
// short cache so new builds are picked up. Then set NEXT_PUBLIC_FRAMES_BASE to the bucket's public URL.
//
// Env: FRAMES_BUCKET (e.g. s3://eximflow-frames), FRAMES_ENDPOINT (R2: https://<account>.r2.cloudflarestorage.com),
//      AWS_ACCESS_KEY_ID, AWS_SECRET_ACCESS_KEY. Requires the AWS CLI. Pass --dry-run to preview.

import { spawn } from "node:child_process";
import { existsSync } from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const SRC = path.join(ROOT, "public", "frames");
const bucket = process.env.FRAMES_BUCKET;
const endpoint = process.env.FRAMES_ENDPOINT;
const dry = process.argv.includes("--dry-run");

if (!bucket) {
  console.error("FRAMES_BUCKET is not set (see .env.example).");
  process.exit(1);
}
if (!existsSync(path.join(SRC, "manifest.json"))) {
  console.error("public/frames/manifest.json not found — run `pnpm frames` first.");
  process.exit(1);
}

const base = [...(endpoint ? ["--endpoint-url", endpoint] : []), ...(dry ? ["--dryrun"] : [])];
const run = (args) =>
  new Promise((resolve, reject) => {
    console.log("aws", args.join(" "));
    const p = spawn("aws", args, { stdio: "inherit" });
    p.on("error", reject);
    p.on("close", (c) => (c === 0 ? resolve() : reject(new Error(`aws exited ${c}`))));
  });

await run(["s3", "sync", SRC, bucket, "--exclude", "manifest.json", "--cache-control", "public, max-age=31536000, immutable", "--content-type", "image/webp", "--size-only", ...base]);
await run(["s3", "cp", path.join(SRC, "manifest.json"), `${bucket}/manifest.json`, "--cache-control", "public, max-age=300", "--content-type", "application/json", ...base]);
console.log("Done. Set NEXT_PUBLIC_FRAMES_BASE to the bucket's public URL and redeploy.");
