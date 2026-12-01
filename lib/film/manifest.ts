/** Shape of public/frames/manifest.json, written by scripts/frames.mjs. */

export type SetName = "desktop" | "phone";

export type FrameSet = {
  dir: string;
  frames: number;
  fps: number;
  width: number;
  height: number;
  bytes: number;
  ext: "webp";
  avif: boolean;
  poster: string;
  staticPoster: string;
  /** Average luminance per frame, 0..100. */
  lum: number[];
  /** 3×3 luminance grid per frame (row-major), 0..100. */
  grid: number[][];
  /** Tracked anchor per frame in frame space, or null where untracked. */
  anchor: ([number, number] | null)[] | null;
};

export type ManifestShot = {
  key: string;
  file: string;
  staticP: number;
  sets: Partial<Record<SetName, FrameSet>>;
};

export type Manifest = {
  version: number;
  /** True when built from scripts/placeholder-frames.mjs (synthetic footage). */
  placeholder?: boolean;
  generatedAt: string;
  base: string;
  posterBase: string;
  shots: ManifestShot[];
};

/** Frames base URL; point NEXT_PUBLIC_FRAMES_BASE at the CDN bucket in production. */
export const FRAMES_BASE = (process.env.NEXT_PUBLIC_FRAMES_BASE ?? "/frames").replace(/\/$/, "");

export function frameUrl(set: FrameSet, index: number, base = FRAMES_BASE) {
  return `${base}/${set.dir}/${String(index + 1).padStart(4, "0")}.${set.ext}`;
}

export function parseManifest(json: unknown): Manifest {
  const m = json as Manifest;
  if (!m || typeof m !== "object" || !Array.isArray(m.shots) || m.shots.length === 0) {
    throw new Error("Invalid frames manifest");
  }
  for (const s of m.shots) {
    for (const set of Object.values(s.sets)) {
      if (!set || !(set.frames > 0) || !set.dir) throw new Error(`Invalid frame set in shot ${s.key}`);
    }
  }
  return m;
}

export async function loadManifest(signal?: AbortSignal): Promise<Manifest> {
  const res = await fetch(`${FRAMES_BASE}/manifest.json`, { signal, cache: "no-cache" });
  if (!res.ok) throw new Error(`manifest ${res.status}`);
  return parseManifest(await res.json());
}

/** Progressive load order: every 8th frame, then every 4th, 2nd, then all (brief §6.2). */
export function progressiveOrder(count: number, minStep = 1): number[] {
  const seen = new Uint8Array(count);
  const order: number[] = [];
  for (let step = 8; step >= minStep; step /= 2) {
    for (let i = 0; i < count; i += step) {
      if (!seen[i]) {
        seen[i] = 1;
        order.push(i);
      }
    }
    if (!seen[count - 1] && step === 8) {
      seen[count - 1] = 1;
      order.push(count - 1);
    }
  }
  return order;
}
