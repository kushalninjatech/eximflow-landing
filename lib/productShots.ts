import aiShots from "@/product/shots-ai.json";
import baseShots from "@/product/shots.json";
import tourShots from "@/product/shots-tour.json";

/**
 * Real product screenshots (captured from the web app by scripts/product-shots.mjs into
 * public/product/<name>-<width>.{avif,webp}). Sizes are derived from the shot configs, so the
 * <img> always has its intrinsic width/height and never shifts layout.
 */
type ShotConfig = { name: string; width?: number; height?: number; scale?: number };

const all: ShotConfig[] = [...baseShots.shots, ...tourShots.shots, ...aiShots.shots] as ShotConfig[];

export type ProductShotInfo = {
  name: string;
  /** Intrinsic pixel size of the largest rendition. */
  width: number;
  height: number;
  /** CSS-pixel size the screen was captured at (1440×900 desktop, 390×844 phone). */
  cssWidth: number;
  cssHeight: number;
  /** Rendition widths available (half and full device resolution). */
  widths: [number, number];
  isPhone: boolean;
};

export function productShot(name: string): ProductShotInfo {
  const s = all.find((x) => x.name === name);
  if (!s) throw new Error(`Unknown product shot "${name}" — add it to product/*.json and run scripts/product-shots.mjs`);
  const cssWidth = s.width ?? 1440;
  const cssHeight = s.height ?? 900;
  const scale = s.scale ?? 2;
  const width = cssWidth * scale;
  return {
    name,
    width,
    height: cssHeight * scale,
    cssWidth,
    cssHeight,
    widths: [Math.round(width / 2), width],
    isPhone: cssWidth < 600,
  };
}

export function shotSrcSet(info: ProductShotInfo, ext: "avif" | "webp") {
  return info.widths.map((w) => `/product/${info.name}-${w}.${ext} ${w}w`).join(", ");
}
