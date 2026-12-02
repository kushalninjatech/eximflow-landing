import { track } from "@/lib/analytics";
import { filmBus } from "@/lib/filmBus";
import { getLenis, scrollToTarget } from "@/lib/scroll";
import { addTicker } from "@/lib/ticker";
import { FrameStore } from "./frameStore";
import { loadManifest, type Manifest, type SetName } from "./manifest";
import { scramble } from "./scramble";
import {
  anchorAt,
  buildLayout,
  clamp,
  countdown,
  coverFit,
  envelope,
  formatDays,
  formatHms,
  framePosition,
  localP,
  locate,
  navyFade,
  nextTone,
  scrimK,
  toScreen,
  totalFor,
  type Cover,
  type Layout,
} from "./timeline";

export type EngineShot = {
  lengths: Record<SetName, number>;
  fadeOutToNavy: boolean;
  jumpP: number;
  /** 3×3 grid cells (row-major) behind this shot's copy, for luminance-aware text. */
  toneCells: number[];
  /** May the copy switch to navy over bright frames (cloud white-out)? */
  lightTone: boolean;
};

export type EngineElements = {
  section: HTMLElement;
  stage: HTMLElement;
  canvas: HTMLCanvasElement;
  poster: HTMLElement;
  navy: HTMLElement;
  layers: HTMLElement[];
};

type Item = {
  el: HTMLElement;
  inP: number;
  outP: number;
  dur: number;
  fx: string;
  anchor: boolean;
  ox: number;
  oy: number;
  scrambleEl: HTMLElement | null;
  last: string;
  visible: boolean;
};

type Countdown = { el: HTMLElement; start: number; elapsed: number; tin: number; tout: number; days: boolean; last: number };
type Prog = { el: HTMLElement; inP: number; outP: number; steps: { el: HTMLElement; at: number }[]; last: number };

const BLEND = true;
const INTERACTIONS = ["scroll", "wheel", "touchstart", "keydown", "pointerdown"] as const;
const PHONE_TONE_CELLS = [0, 1];

export function pickSet(): SetName {
  return window.innerWidth <= 900 && window.innerHeight > window.innerWidth ? "phone" : "desktop";
}

export class FilmEngine {
  private manifest: Manifest | null = null;
  private store: FrameStore | null = null;
  private set: SetName = "desktop";
  private lengths: number[] = [];
  private layout: Layout = { starts: [], total: 1 };
  private items: Item[][] = [];
  private countdowns: Countdown[][] = [];
  private progs: Prog[][] = [];
  private tones: ("dark" | "light")[] = [];
  private scrims: number[] = [];
  private ctx: CanvasRenderingContext2D | null = null;
  private cover: Cover | null = null;
  private untick: (() => void) | null = null;
  private lastF = -1;
  private idleTicks = 0;
  private running = false;
  private dirty = true;
  private lastU = -1;
  private lastTotal = 0;
  private lastShot = -1;
  private lastDraw = "";
  private drewOnce = false;
  private reached = new Set<number>();
  private interacted = false;
  private cssW = 0;
  private cssH = 0;
  private io: IntersectionObserver | null = null;
  private ro: ResizeObserver | null = null;
  private abort = new AbortController();
  private onFocusIn = (e: FocusEvent) => this.focusIn(e);

  constructor(
    private els: EngineElements,
    private shots: EngineShot[],
  ) {}

  mount() {
    const { section, stage, canvas } = this.els;
    this.ctx = canvas.getContext("2d", { alpha: false });
    this.set = pickSet();
    this.applyLengths();
    this.collect();

    this.io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) this.startLoop();
        else this.stopLoop();
      },
      { rootMargin: "200px 0px" },
    );
    this.io.observe(section);

    this.ro = new ResizeObserver(() => this.resize());
    this.ro.observe(stage);
    this.resize(true);

    section.addEventListener("focusin", this.onFocusIn);
    filmBus.goTo = (shot) => this.goTo(shot);

    loadManifest(this.abort.signal)
      .then((m) => {
        this.manifest = m;
        this.createStore();
        this.resize(true); // size the canvas backing store to the real frame set
        // Let the poster + H1 win LCP: warm up shot 1's keyframes when idle, load the rest once the
        // visitor interacts (scroll, wheel, touch, key, pointer).
        const warm = () => this.store?.start("warm");
        if ("requestIdleCallback" in window) requestIdleCallback(warm, { timeout: 2500 });
        else setTimeout(warm, 1200);
        const full = () => {
          this.interacted = true;
          this.store?.start("full");
          for (const ev of INTERACTIONS) window.removeEventListener(ev, full);
        };
        for (const ev of INTERACTIONS) window.addEventListener(ev, full, { passive: true, once: true, signal: this.abort.signal });
        if (window.scrollY > 0) full();
        this.dirty = true;
      })
      .catch((err) => {
        if (!this.abort.signal.aborted) console.warn("[film] frames unavailable, showing posters", err);
      });

    this.tick();
  }

  destroy() {
    this.abort.abort();
    this.stopLoop();
    this.io?.disconnect();
    this.ro?.disconnect();
    this.store?.destroy();
    this.els.section.removeEventListener("focusin", this.onFocusIn);
    if (filmBus.goTo) filmBus.goTo = null;
  }

  // ---------- setup ----------

  private applyLengths() {
    this.lengths = this.shots.map((s) => s.lengths[this.set]);
    this.layout = buildLayout(this.lengths);
    this.els.section.style.setProperty("--film-len", String(this.layout.total));
  }

  private createStore() {
    if (!this.manifest) return;
    this.store?.destroy();
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
    const slow = !!conn?.saveData || /(^|-)2g|3g/.test(conn?.effectiveType ?? "");
    const phone = this.set === "phone";
    this.store = new FrameStore(this.manifest, this.set, {
      maxBitmaps: phone ? 22 : 36,
      maxFetches: slow ? 3 : 6,
      maxDecodes: phone ? 3 : 4,
      minStep: slow ? 2 : 1,
      lookahead: slow ? 1 : conn?.effectiveType === "4g" || !conn ? 2 : 1,
      keepRadius: phone ? 2 : Infinity,
      onFrame: () => {
        this.dirty = true;
        if (!this.running) this.tick();
      },
    });
    this.store.setCurrent(Math.max(0, this.lastShot));
    if (this.interacted) this.store.start("full");
    this.lastDraw = "";
  }

  private collect() {
    this.items = this.els.layers.map((layer) =>
      Array.from(layer.querySelectorAll<HTMLElement>("[data-ov]")).map((el) => {
        const [ox, oy] = (el.dataset.offset ?? "0,0").split(",").map(Number);
        return {
          el,
          inP: Number(el.dataset.in ?? 0),
          outP: Number(el.dataset.out ?? 2),
          dur: Number(el.dataset.dur ?? 0.06),
          fx: el.dataset.fx ?? "rise",
          anchor: el.hasAttribute("data-anchor"),
          ox,
          oy,
          scrambleEl: el.hasAttribute("data-scramble") ? el : el.querySelector<HTMLElement>("[data-scramble]"),
          last: "",
          visible: false,
        };
      }),
    );
    this.countdowns = this.els.layers.map((layer) =>
      Array.from(layer.querySelectorAll<HTMLElement>("[data-countdown]")).map((el) => ({
        el,
        start: Number(el.dataset.start),
        elapsed: Number(el.dataset.elapsed),
        tin: Number(el.dataset.tin),
        tout: Number(el.dataset.tout),
        days: el.dataset.days === "true",
        last: -1,
      })),
    );
    this.progs = this.els.layers.map((layer) =>
      Array.from(layer.querySelectorAll<HTMLElement>("[data-prog]")).map((el) => ({
        el,
        inP: Number(el.dataset.progIn),
        outP: Number(el.dataset.progOut),
        steps: Array.from(el.querySelectorAll<HTMLElement>("[data-at]")).map((s) => ({ el: s, at: Number(s.dataset.at) })),
        last: -1,
      })),
    );
    this.tones = this.els.layers.map(() => "dark");
    this.scrims = this.els.layers.map(() => -1);
  }

  /**
   * Re-measure after a viewport change. Runs from the ResizeObserver *and* from the first tick that sees
   * a new stage size (rAF runs before ResizeObserver callbacks in a frame), so the position is restored
   * from the pre-resize progress before any tick records progress against the new layout.
   */
  private resize(force = false) {
    const { stage, canvas, section } = this.els;
    if (!force && stage.clientWidth === this.cssW && stage.clientHeight === this.cssH) return;
    const prevTotal = this.lastTotal;
    const wasInside = this.lastU > 0 && this.lastTotal > 0 && this.lastTotal < 1;

    const nextSet = pickSet();
    if (nextSet !== this.set) {
      this.set = nextSet;
      this.applyLengths();
      this.createStore();
    }

    this.cssW = stage.clientWidth;
    this.cssH = stage.clientHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    // Size the backing store so the frame is drawn at (at most) its native resolution: anything larger
    // only upscales on the CPU. The compositor stretches the canvas to device pixels on the GPU instead.
    const frame = this.store?.setOf(0) ?? { width: this.set === "phone" ? 576 : 1440, height: this.set === "phone" ? 1024 : 810 };
    const coverCss = Math.max(this.cssW / frame.width, this.cssH / frame.height);
    const scale = Math.max(0.5, Math.min(dpr, 1 / coverCss));
    canvas.width = Math.max(1, Math.round(this.cssW * scale));
    canvas.height = Math.max(1, Math.round(this.cssH * scale));
    this.cover = null;
    this.lastDraw = "";
    this.dirty = true;

    // Keep the viewer at the same moment of the film across resize / rotation.
    if (wasInside) {
      const rect = section.getBoundingClientRect();
      const top = rect.top + window.scrollY;
      const travel = section.offsetHeight - stage.offsetHeight;
      const y = top + prevTotal * travel;
      const lenis = getLenis();
      if (lenis) lenis.scrollTo(y, { immediate: true, force: true });
      else window.scrollTo({ top: y, behavior: "instant" });
    }
    if (!this.running) this.tick();
  }

  // ---------- loop ----------

  private startLoop() {
    if (this.running) return;
    this.running = true;
    // Shared ticker: runs right after Lenis has applied this frame's scroll.
    this.untick = addTicker(() => this.tick(), 1);
  }

  private stopLoop() {
    this.running = false;
    this.untick?.();
    this.untick = null;
    const s = filmBus.get();
    if (s.active) filmBus.set({ ...s, active: false });
  }

  private tick() {
    const { section, stage } = this.els;
    if (stage.clientWidth !== this.cssW || stage.clientHeight !== this.cssH) this.resize();
    const rect = section.getBoundingClientRect();
    const travel = Math.max(1, section.offsetHeight - stage.offsetHeight);
    const total01 = clamp(-rect.top / travel);
    const { shot, p, u } = locate(this.layout, this.lengths, total01);
    const moved = Math.abs(u - this.lastU) > 1e-5;
    if (!moved && !this.dirty) {
      // While the visitor pauses, decode around the playhead so the next move starts on decoded frames.
      if (++this.idleTicks % 12 === 0 && this.store && this.lastShot >= 0) {
        const set = this.store.setOf(this.lastShot);
        if (set) {
          const i = Math.round(clamp(localP(this.layout, this.lengths, this.lastShot, u)) * (set.frames - 1));
          this.store.prefetch(this.lastShot, i, 1, 6);
          this.store.prefetch(this.lastShot, i, -1, 4);
        }
      }
      return;
    }
    this.idleTicks = 0;
    const dir = u >= this.lastU ? 1 : -1;
    this.lastU = u;
    this.lastTotal = total01;
    this.dirty = false;

    if (shot !== this.lastShot) {
      this.lastShot = shot;
      this.store?.setCurrent(shot);
      if (!this.reached.has(shot)) {
        this.reached.add(shot);
        track("film_chapter", { chapter: shot + 1 });
      }
    }

    this.draw(shot, p, dir);
    this.overlays(u, shot);

    this.els.navy.style.opacity = String(
      navyFade(shot, p, this.shots.map((s) => s.fadeOutToNavy), 0.07),
    );
    filmBus.set({ shot, p, total: total01, active: rect.top <= 1 && rect.bottom > 64 });
  }

  // ---------- canvas ----------

  private draw(shot: number, p: number, dir: number) {
    const ctx = this.ctx;
    const store = this.store;
    const set = store?.setOf(shot);
    if (!ctx || !store || !set) return;
    const { i0, i1, t } = framePosition(p, set.frames);

    // Decode ahead in the scroll direction; further when scrolling fast.
    const f = clamp(p) * (set.frames - 1);
    const speed = this.lastF < 0 ? 0 : Math.abs(f - this.lastF);
    this.lastF = f;
    const span = Math.min(14, 4 + Math.round(speed * 6));
    store.prefetch(shot, dir > 0 ? i1 : i0, dir, span);
    // Cross shot boundaries before we reach them (shots are continuous takes).
    if (dir > 0 && p > 0.85) store.prefetch(shot + 1, 0, 1, 3);
    if (dir < 0 && p < 0.15 && shot > 0) {
      const prev = store.setOf(shot - 1);
      if (prev) store.prefetch(shot - 1, prev.frames - 1, -1, 3);
    }

    // Always crossfade the two neighbouring frames by the fractional position: no snap at t = 0.5.
    const b0 = store.peek(shot, i0);
    const b1 = i1 !== i0 ? store.peek(shot, i1) : null;
    let base: ImageBitmap | null = b0;
    let over: ImageBitmap | null = null;
    let alpha = 0;
    let keyIdx = i0;
    if (b0 && b1 && BLEND) {
      over = b1;
      alpha = t;
    } else if (!b0) {
      // Missing exact frame: request it and show the nearest decoded one meanwhile.
      const got = store.get(shot, t > 0.5 ? i1 : i0);
      if (!got) return;
      base = got.bitmap;
      keyIdx = got.index;
    } else if (i1 !== i0) {
      store.get(shot, i1);
    }
    if (!base) return;

    const key = `${shot}:${keyIdx}:${over ? i1 : -1}:${alpha.toFixed(3)}:${ctx.canvas.width}x${ctx.canvas.height}`;
    if (key === this.lastDraw) return;
    this.lastDraw = key;

    const W = ctx.canvas.width;
    const H = ctx.canvas.height;
    const c = coverFit(set.width, set.height, W, H);
    this.cover = c;
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.globalAlpha = 1;
    ctx.drawImage(base, c.dx, c.dy, c.w, c.h);
    if (over && alpha > 0.004) {
      ctx.globalAlpha = alpha;
      ctx.drawImage(over, c.dx, c.dy, c.w, c.h);
      ctx.globalAlpha = 1;
    }
    if (!this.drewOnce) {
      this.drewOnce = true;
      this.els.poster.style.opacity = "0";
      this.els.stage.dataset.ready = "true";
    }
  }

  // ---------- overlays ----------

  private overlays(u: number, current: number) {
    const W = this.cssW;
    const H = this.cssH;
    for (let s = 0; s < this.els.layers.length; s++) {
      const p = localP(this.layout, this.lengths, s, u);
      const near = s >= current - 1 && s <= current + 1;
      if (!near && this.items[s].every((it) => !it.visible)) continue;

      // Luminance-aware tone for this layer.
      const layerSet = this.store?.setOf(s);
      if (layerSet && s === current) {
        // Phone copy sits at the top of the 9:16 frame.
        const cells = this.set === "phone" ? PHONE_TONE_CELLS : this.shots[s].toneCells;
        const fi = Math.round(clamp(p) * (layerSet.frames - 1));
        const g = layerSet.grid[fi];
        if (g && cells.length) {
          const lum = cells.reduce((a, c) => a + g[c], 0) / cells.length;
          const tone = nextTone(this.tones[s], lum, this.shots[s].lightTone);
          if (tone !== this.tones[s]) {
            this.tones[s] = tone;
            this.els.layers[s].dataset.tone = tone;
          }
          const k = Math.round(scrimK(tone, lum) * 100) / 100;
          if (k !== this.scrims[s]) {
            this.scrims[s] = k;
            this.els.layers[s].style.setProperty("--scrim-k", String(k));
          }
        }
      }

      for (const it of this.items[s]) {
        const env = envelope(p, it.inP, it.outP, it.dur);
        const { enter, exit } = env;
        let alpha = env.alpha;
        let tx = 0;
        let ty = 0;
        if (it.anchor) {
          const track = layerSet?.anchor;
          const a = anchorAt(track, clamp(p));
          if (!a || !layerSet) alpha = 0;
          else {
            const c = coverFit(layerSet.width, layerSet.height, W, H);
            const pt = toScreen(c, a.x + it.ox, a.y + it.oy);
            tx = pt.x;
            ty = pt.y;
          }
        }
        if (!near) alpha = 0;
        const visible = alpha > 0.001;
        if (visible && !it.visible && it.scrambleEl) scramble(it.scrambleEl);
        it.visible = visible;

        const rise = it.fx === "none" || it.fx === "fade" ? 0 : (1 - enter) * 16 - exit * 14;
        let transform = `translate3d(${tx.toFixed(1)}px, ${(ty + rise).toFixed(1)}px, 0)`;
        if (it.fx === "pop") transform += ` scale(${(0.94 + 0.06 * enter).toFixed(3)})`;
        const blur = it.fx === "blur" && exit > 0 ? `blur(${(exit * 10).toFixed(1)}px)` : "";
        const sig = `${alpha.toFixed(3)}|${transform}|${blur}`;
        if (sig === it.last) continue;
        it.last = sig;
        it.el.style.opacity = alpha.toFixed(3);
        it.el.style.transform = transform;
        it.el.style.filter = blur;
        it.el.style.pointerEvents = alpha > 0.6 ? "auto" : "none";
      }

      if (!near) continue;
      for (const cd of this.countdowns[s]) {
        const v = countdown(cd.start, cd.elapsed, p, cd.tin, cd.tout);
        if (v === cd.last) continue;
        cd.last = v;
        cd.el.textContent = cd.days ? formatDays(v) : formatHms(v);
        const urgent = v < 24 * 3600;
        const chip = cd.el.closest<HTMLElement>("[data-urgent]");
        if (chip) chip.dataset.urgent = String(urgent);
      }
      for (const pr of this.progs[s]) {
        const v = clamp((p - pr.inP) / (pr.outP - pr.inP));
        if (Math.abs(v - pr.last) < 0.002) continue;
        pr.last = v;
        pr.el.style.setProperty("--prog", v.toFixed(3));
        for (const st of pr.steps) st.el.dataset.lit = String(v >= st.at - 0.001);
      }
    }
  }

  // ---------- navigation ----------

  goTo(shot: number) {
    const { section, stage } = this.els;
    const top = section.getBoundingClientRect().top + window.scrollY;
    const travel = section.offsetHeight - stage.offsetHeight;
    const t = totalFor(this.layout, this.lengths, shot, this.shots[shot].jumpP);
    scrollToTarget(top + t * travel);
  }

  /** Keyboard users tabbing into a hidden overlay (e.g. the final CTAs) are taken to where it is visible. */
  private focusIn(e: FocusEvent) {
    const el = e.target as HTMLElement;
    const layerIdx = this.els.layers.findIndex((l) => l.contains(el));
    if (layerIdx < 0) return;
    const ov = el.closest<HTMLElement>("[data-ov]");
    if (!ov || Number(ov.style.opacity || 1) > 0.6) return;
    const { section, stage } = this.els;
    const top = section.getBoundingClientRect().top + window.scrollY;
    const travel = section.offsetHeight - stage.offsetHeight;
    const inP = Number(ov.dataset.in ?? 0);
    const target = Math.min(1, inP + 0.12);
    const t = totalFor(this.layout, this.lengths, layerIdx, target);
    scrollToTarget(top + t * travel, { immediate: true });
  }
}

/** Reduced motion: show a layer as a static composition at progress p (anchored items are hidden). */
export function applyStatic(layer: HTMLElement, p: number) {
  layer.querySelectorAll<HTMLElement>("[data-ov]").forEach((el) => {
    const inP = Number(el.dataset.in ?? 0);
    const outP = Number(el.dataset.out ?? 2);
    const { alpha } = envelope(p, inP, outP, Number(el.dataset.dur ?? 0.06));
    const show = alpha > 0.5 && !el.hasAttribute("data-anchor");
    el.style.opacity = show ? "1" : "0";
    el.style.transform = "none";
    el.style.filter = "";
    el.style.pointerEvents = show ? "auto" : "none";
  });
  layer.querySelectorAll<HTMLElement>("[data-countdown]").forEach((el) => {
    const v = countdown(Number(el.dataset.start), Number(el.dataset.elapsed), p, Number(el.dataset.tin), Number(el.dataset.tout));
    el.textContent = el.dataset.days === "true" ? formatDays(v) : formatHms(v);
    const chip = el.closest<HTMLElement>("[data-urgent]");
    if (chip) chip.dataset.urgent = String(v < 24 * 3600);
  });
  layer.querySelectorAll<HTMLElement>("[data-prog]").forEach((el) => {
    el.style.setProperty("--prog", "1");
    el.querySelectorAll<HTMLElement>("[data-at]").forEach((s) => (s.dataset.lit = "true"));
  });
}
