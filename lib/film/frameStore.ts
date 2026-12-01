import { frameUrl, progressiveOrder, type FrameSet, type Manifest, type SetName } from "./manifest";

/**
 * Frame loading and decoding (brief §6.2, plan D4).
 *  - Compressed frames are fetched progressively per shot (every 8th → 4th → 2nd → all) and kept as Blobs.
 *  - Only a small LRU of decoded ImageBitmaps lives at once; frames are decoded off the main thread with
 *    createImageBitmap, ahead of the scroll direction.
 *  - The current shot loads first, then the next (and the one after on fast connections); far shots are
 *    aborted and, on phones, their blobs released.
 */

type ShotState = {
  set: FrameSet;
  blobs: (Blob | undefined)[];
  order: number[];
  cursor: number;
  /** Frames the playhead needs now; fetched before the progressive order. */
  urgent: number[];
  inflight: number;
  abort: AbortController;
  loaded: number;
};

export type StoreOptions = {
  maxBitmaps: number;
  maxFetches: number;
  maxDecodes: number;
  /** Stop progressive loading at this step (2 = half frame rate for Save-Data / slow links). */
  minStep: 1 | 2;
  /** How many shots ahead of the current one to load. */
  lookahead: number;
  /** Release blobs for shots further than this behind/ahead (phones). Infinity keeps everything. */
  keepRadius: number;
  onFrame: () => void;
};

export class FrameStore {
  private shots: ShotState[] = [];
  private bitmaps = new Map<string, ImageBitmap>();
  private decoding = new Set<string>();
  private failed = new Set<string>();
  private current = 0;
  private fetches = 0;
  private inflightSet = new Set<string>();
  private destroyed = false;
  private started = false;
  /** Before the visitor interacts, only the first shot's keyframes load (keeps first load light). */
  private warm = true;

  constructor(
    private manifest: Manifest,
    public readonly setName: SetName,
    private opts: StoreOptions,
  ) {
    this.shots = manifest.shots.map((s) => {
      const set = s.sets[setName] ?? s.sets.desktop!;
      return {
        set,
        blobs: new Array(set.frames),
        order: progressiveOrder(set.frames, opts.minStep),
        cursor: 0,
        urgent: [],
        inflight: 0,
        abort: new AbortController(),
        loaded: 0,
      };
    });
  }

  setOf(shot: number) {
    return this.shots[shot]?.set;
  }

  /**
   * Begin loading. `warm` (on idle): only the current shot's keyframes, so the first scroll is instant
   * without costing first-load bandwidth or main-thread time. `full` (on first interaction): everything.
   */
  start(mode: "warm" | "full") {
    this.started = true;
    if (mode === "full") this.warm = false;
    this.pump();
  }

  setCurrent(shot: number) {
    if (shot === this.current) return;
    this.current = shot;
    // Abort / release shots far from the viewer.
    this.shots.forEach((s, i) => {
      const d = i - shot;
      if (d < -1 || d > this.opts.lookahead + 1) {
        if (s.inflight > 0) {
          s.abort.abort();
          s.abort = new AbortController();
        }
        if (Math.abs(d) > this.opts.keepRadius && s.loaded > 0) {
          s.blobs = new Array(s.set.frames);
          s.cursor = 0;
          s.loaded = 0;
          this.dropBitmaps(i);
        }
      }
    });
    this.pump();
  }

  progress(shot: number) {
    const s = this.shots[shot];
    return s ? s.loaded / s.order.length : 0;
  }

  /** Best drawable bitmap near frame i (exact if decoded), requesting decodes as needed. */
  get(shot: number, i: number): { bitmap: ImageBitmap; index: number } | null {
    const s = this.shots[shot];
    if (!s) return null;
    const exact = this.bitmaps.get(key(shot, i));
    if (exact) {
      this.touch(shot, i, exact);
      return { bitmap: exact, index: i };
    }
    // Not downloaded yet: put the playhead's neighbourhood at the front of the queue.
    if (!s.blobs[i] && !this.warm) {
      for (const j of [i, i + 1, i - 1, i + 2]) {
        if (j >= 0 && j < s.set.frames && !s.blobs[j] && !s.urgent.includes(j)) s.urgent.push(j);
      }
      if (s.urgent.length > 8) s.urgent.splice(0, s.urgent.length - 8);
      this.pump();
    }
    // Decode the nearest frame we have compressed, then fall back to the nearest decoded one meanwhile.
    const near = this.nearestBlob(s, i);
    if (near >= 0) this.decode(shot, near);
    for (let r = 1; r < s.set.frames; r++) {
      for (const j of [i - r, i + r]) {
        const b = j >= 0 && j < s.set.frames ? this.bitmaps.get(key(shot, j)) : undefined;
        if (b) return { bitmap: b, index: j };
      }
      if (r > 24) break;
    }
    return null;
  }

  /** Exact frame only (used for blending partners). */
  peek(shot: number, i: number) {
    return this.bitmaps.get(key(shot, i)) ?? null;
  }

  /** Decode ahead in the scroll direction. */
  prefetch(shot: number, i: number, dir: number, span = 4) {
    const s = this.shots[shot];
    if (!s) return;
    const step = dir >= 0 ? 1 : -1;
    for (let k = 0; k <= span; k++) {
      const j = i + k * step;
      if (j < 0 || j >= s.set.frames) break;
      if (s.blobs[j]) this.decode(shot, j);
    }
  }

  destroy() {
    this.destroyed = true;
    this.shots.forEach((s) => s.abort.abort());
    this.bitmaps.forEach((b) => b.close());
    this.bitmaps.clear();
  }

  // ---------- internals ----------

  private priorityShots(): number[] {
    const out: number[] = [];
    for (let k = 0; k <= this.opts.lookahead; k++) out.push(this.current + k);
    out.push(this.current - 1);
    return out.filter((i) => i >= 0 && i < this.shots.length);
  }

  private pump() {
    if (!this.started || this.destroyed) return;
    while (this.fetches < this.opts.maxFetches) {
      let picked = -1;
      if (this.warm) {
        const s = this.shots[this.current];
        const keyframes = Math.ceil(s.set.frames / 8) + 1;
        if (s.cursor < Math.min(keyframes, s.order.length)) picked = this.current;
        if (picked < 0) return;
        const idx = s.order[s.cursor++];
        if (!s.blobs[idx]) this.fetchFrame(picked, s, idx);
        continue;
      }
      for (const i of this.priorityShots()) {
        const s = this.shots[i];
        // Only start the next shot after the current one has its keyframes.
        if (i !== this.current && this.progress(this.current) < 0.125) continue;
        if (s.cursor < s.order.length) {
          picked = i;
          break;
        }
      }
      // Urgent frames for the current shot jump the queue.
      const cur = this.shots[this.current];
      const urgent = cur?.urgent.shift();
      if (urgent !== undefined) {
        if (!cur.blobs[urgent] && !this.inflightSet.has(`${this.current}:${urgent}`)) this.fetchFrame(this.current, cur, urgent);
        continue;
      }
      if (picked < 0) return;
      const s = this.shots[picked];
      const idx = s.order[s.cursor++];
      if (s.blobs[idx] || this.inflightSet.has(`${picked}:${idx}`)) continue;
      this.fetchFrame(picked, s, idx);
    }
  }

  private async fetchFrame(shot: number, s: ShotState, i: number) {
    this.fetches++;
    s.inflight++;
    this.inflightSet.add(`${shot}:${i}`);
    const signal = s.abort.signal;
    try {
      const res = await fetch(frameUrl(s.set, i), { signal });
      if (!res.ok) throw new Error(String(res.status));
      const blob = await res.blob();
      if (this.destroyed || signal.aborted) return;
      s.blobs[i] = blob;
      s.loaded++;
      // Decoding happens on demand (draw + prefetch), never for every fetched frame.
      this.opts.onFrame();
    } catch {
      // Aborted or failed: allow a retry the next time this shot is pumped.
      if (!signal.aborted) this.failed.add(key(shot, i));
      else s.cursor = Math.max(0, s.order.indexOf(i));
    } finally {
      this.fetches--;
      s.inflight--;
      this.inflightSet.delete(`${shot}:${i}`);
      this.pump();
    }
  }

  private nearestBlob(s: ShotState, i: number) {
    if (s.blobs[i]) return i;
    for (let r = 1; r < s.set.frames; r++) {
      if (i - r >= 0 && s.blobs[i - r]) return i - r;
      if (i + r < s.set.frames && s.blobs[i + r]) return i + r;
    }
    return -1;
  }

  private decode(shot: number, i: number, lowPriority = false) {
    const k = key(shot, i);
    if (this.bitmaps.has(k) || this.decoding.has(k)) return;
    if (this.decoding.size >= this.opts.maxDecodes + (lowPriority ? 0 : 2)) return;
    const blob = this.shots[shot]?.blobs[i];
    if (!blob) return;
    this.decoding.add(k);
    createImageBitmap(blob)
      .then((bmp) => {
        this.decoding.delete(k);
        if (this.destroyed) return bmp.close();
        this.bitmaps.set(k, bmp);
        this.evict();
        this.opts.onFrame();
      })
      .catch(() => this.decoding.delete(k));
  }

  private touch(shot: number, i: number, b: ImageBitmap) {
    const k = key(shot, i);
    this.bitmaps.delete(k);
    this.bitmaps.set(k, b);
  }

  private evict() {
    while (this.bitmaps.size > this.opts.maxBitmaps) {
      const [k, b] = this.bitmaps.entries().next().value as [string, ImageBitmap];
      b.close();
      this.bitmaps.delete(k);
    }
  }

  private dropBitmaps(shot: number) {
    for (const [k, b] of this.bitmaps) {
      if (k.startsWith(`${shot}:`)) {
        b.close();
        this.bitmaps.delete(k);
      }
    }
  }
}

const key = (shot: number, i: number) => `${shot}:${i}`;
