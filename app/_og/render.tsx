import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/content/site";

/** Shared renderer for app/opengraph-image.tsx and app/twitter-image.tsx. */

export const ogSize = { width: 1200, height: 630 };
export const ogAlt = `${site.name}: ${site.tagline}`;

const headline = site.tagline; // "Trade paperwork, handled."
const subline = "The AI back office for exporters and importers. You approve what matters.";
const domain = site.domain;

// Brand lockup, read once per process (rendered at build time; the route is static).
const lockup = readFile(join(process.cwd(), "public/brand/lockup-on-dark.png"), "base64").then(
  (b64) => `data:image/png;base64,${b64}`,
);

type FontSpec = { name: string; data: ArrayBuffer; weight: 400 | 500 | 600 | 700 | 800; style: "normal" };

/**
 * Geist (bold) and Geist Mono from Google Fonts, subset to the glyphs we draw.
 * If the network is unavailable at build time, next/og falls back to its bundled
 * Geist Regular, so the build never fails on fonts.
 */
async function fetchFont(family: string, weight: number, text: string): Promise<ArrayBuffer> {
  const cssUrl = `https://fonts.googleapis.com/css2?family=${family.replace(/ /g, "+")}:wght@${weight}&text=${encodeURIComponent(text)}`;
  const css = await (await fetch(cssUrl, { signal: AbortSignal.timeout(10_000) })).text();
  const src = css.match(/src: url\((.+?)\) format\('(?:opentype|truetype)'\)/)?.[1];
  if (!src) throw new Error(`no TTF in Google Fonts CSS for ${family} ${weight}`);
  const res = await fetch(src, { signal: AbortSignal.timeout(10_000) });
  if (!res.ok) throw new Error(`font download ${res.status}`);
  return res.arrayBuffer();
}

async function googleFont(family: string, weight: number, text: string): Promise<ArrayBuffer | null> {
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      return await fetchFont(family, weight, text);
    } catch (err) {
      if (attempt === 3) {
        console.warn(`[og] ${family} ${weight} unavailable, using the bundled fallback font:`, (err as Error).message);
      }
    }
  }
  return null;
}

let fontCache: Promise<FontSpec[]> | null = null;

function fonts(): Promise<FontSpec[]> {
  fontCache ??= (async () => {
    const [bold, mono, regular] = await Promise.all([
      googleFont("Geist", 700, headline),
      googleFont("Geist Mono", 500, domain),
      googleFont("Geist", 400, subline),
    ]);
    const list: FontSpec[] = [];
    if (bold) list.push({ name: "Geist", data: bold, weight: 700, style: "normal" });
    if (regular) list.push({ name: "Geist", data: regular, weight: 400, style: "normal" });
    if (mono) list.push({ name: "Geist Mono", data: mono, weight: 500, style: "normal" });
    if (list.length < 3) fontCache = null; // try again on the next render
    return list;
  })();
  return fontCache;
}

export async function renderOgImage() {
  const [logo, fontList] = await Promise.all([lockup, fonts()]);
  const [first, ...rest] = headline.split(", ");
  const tail = rest.join(", ");

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px 64px",
          backgroundColor: "#1b2433",
          backgroundImage:
            "radial-gradient(circle at 88% 8%, rgba(10,210,238,0.30) 0%, rgba(10,210,238,0) 42%), " +
            "radial-gradient(circle at 70% 120%, rgba(21,134,210,0.38) 0%, rgba(21,134,210,0) 55%), " +
            "linear-gradient(160deg, #253042 0%, #1b2433 55%, #0f1520 100%)",
          fontFamily: "Geist",
          color: "#ffffff",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- next/og renders plain <img> */}
        <img src={logo} width={Math.round(60 * (1151 / 315))} height={60} alt="" />

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: 108,
              fontWeight: 700,
              letterSpacing: -4.5,
              lineHeight: 1.02,
            }}
          >
            <span>{`${first},`}</span>
            <span
              style={{
                backgroundImage: "linear-gradient(90deg, #0ad2ee, #1586d2)",
                backgroundClip: "text",
                color: "transparent",
                paddingRight: 8,
              }}
            >
              {tail}
            </span>
          </div>
          <div
            style={{ marginTop: 30, fontSize: 29, lineHeight: 1.4, letterSpacing: -0.3, color: "rgba(255,255,255,0.72)", maxWidth: 1040 }}
          >
            {subline}
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              fontFamily: "Geist Mono",
              fontSize: 26,
              fontWeight: 500,
              color: "rgba(255,255,255,0.66)",
              letterSpacing: "-0.01em",
            }}
          >
            <div
              style={{
                width: 10,
                height: 10,
                borderRadius: 999,
                marginRight: 14,
                backgroundColor: "#0ad2ee",
                boxShadow: "0 0 14px rgba(10,210,238,0.9)",
              }}
            />
            {domain}
          </div>
          <div
            style={{
              width: 220,
              height: 4,
              borderRadius: 999,
              backgroundImage: "linear-gradient(90deg, #0ad2ee, #1586d2 60%, #f97d5b)",
            }}
          />
        </div>
      </div>
    ),
    { ...ogSize, fonts: fontList.length ? fontList : undefined },
  );
}
