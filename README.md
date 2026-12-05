# eximflow.online — landing site

A scroll-driven film (six real shots, drawn to a canvas from pre-extracted frames) with HTML overlays, followed by the product sections, pricing, FAQ, a demo form and legal pages.

- Brief: [`docs/LANDING_PROMPT.md`](docs/LANDING_PROMPT.md)
- Decisions and deviations: [`docs/plans/L0.md`](docs/plans/L0.md) · frame budgets: [`docs/plans/L1.md`](docs/plans/L1.md)
- Repo rules for Claude Code: [`CLAUDE.md`](CLAUDE.md)

## Run it

Requires Node 22+, pnpm 11, and ffmpeg (for frames).

```bash
pnpm install
cp .env.example .env.local        # every variable is optional

# Frames: the source clips are not in git (see "Footage" below)
pnpm frames                       # real clips in film/*.mp4  -> public/frames + public/posters
# or
pnpm frames:placeholder           # synthetic placeholder film (what CI uses)

pnpm dev                          # http://localhost:3000
```

## Checks

```bash
pnpm typecheck        # next typegen && tsc --noEmit
pnpm lint
pnpm test             # unit: timeline math, manifest, tracker, contrast on every frame, lead schema
pnpm build
pnpm check:wording    # no "agent" / hype words in the built output
pnpm check:budgets    # frames ≤ 30 MB desktop / 15 MB phone, JS on / ≤ 160 KB gzip
pnpm e2e              # Playwright desktop + mobile: film, skip film, chapters, reduced motion, form, pages
pnpm lhci             # Lighthouse CI (mobile): perf ≥ 0.9, a11y 1, SEO 1, LCP ≤ 2 s, CLS ≤ 0.05
```

`pnpm ci` runs typecheck → lint → test → build → wording → budgets. GitHub Actions (`.github/workflows/ci.yml`) runs everything including e2e and Lighthouse on placeholder frames.

## How the film works

```
film/*.mp4 ──scripts/frames.mjs──▶ public/frames/<shot>-<set>-<hash>/0001.webp …   (immutable, content-hashed)
                                   public/frames/manifest.json  (counts, bytes, luminance grid, tracked anchors)
                                   public/posters/*.avif|webp   (LCP poster + reduced-motion stills)

components/film/FilmStage.tsx   sticky stage: <picture> poster, <canvas>, grain, navy seam fade, 6 overlay layers
lib/film/engine.ts              one rAF loop: scroll → (shot, p) → frame draw + overlay opacity/transform/countdowns
lib/film/frameStore.ts          progressive fetch (every 8th → 4th → 2nd → all), Blob cache, ImageBitmap LRU
lib/film/timeline.ts            pure math (unit-tested)
content/film.ts                 all overlay copy and timings (p windows), per brief §4
components/film/overlays/*      per-shot layouts (desktop + `phone:` variant)
```

- Phones (portrait ≤ 900 px) get the 9:16 frame set and phone layouts; rotating or resizing keeps the viewer at the same moment.
- `prefers-reduced-motion`: six static posters with the same overlays as still compositions; no Lenis.
- Lenis smooth scroll on pointer devices only; touch keeps native scroll.
- The header shows a chapter rail during the film; "Skip film" is the first focusable element.

### Product screenshots

The product sections show the real web app. `pnpm shots` drives the running `eximflow-frontend` (`FRONTEND_URL`, default `http://localhost:3100`, mock data: the synthetic tenant *Meridian Exports*) with Playwright, captures each screen listed in `product/*.json` at 2× (phones at 3×), and writes AVIF + WebP renditions to `public/product/` (committed, so deploys don't need the app). Sections render them with `<ProductShot name alt sizes />`. Re-run after UI changes: `pnpm shots --only=operations,purser`. Locale and theme come from cookies in the shot config (`ef_locale: "ar"`, `ef_theme: "dark"`).

Encoders adapt to the local ffmpeg (`scripts/lib/encode.mjs`): AVIF via libaom or SVT-AV1, WebP via ffmpeg's libwebp or `cwebp`.

### Footage

The 12 source clips (`01-sunrise-16x9.mp4` … `06-arrival-9x16.mp4`) live outside git (gitignored in `film/`). Locally they are symlinked from `../film/`. To re-cut: drop new clips into `film/`, adjust `film/shots.config.json` (trim, fps, width, quality per shot) and `film/anchors.json` (one marked point per tracked shot), run `pnpm frames`. No code changes needed.

## Production deploy (needs your accounts)

1. **Vercel**: import the GitHub repo; framework preset Next.js; set env vars from `.env.example`.
2. **Frames CDN**: frames are ~28 MB desktop + ~14 MB phone and are not in git. Either
   - run `pnpm frames && pnpm frames:upload` (Cloudflare R2 / any S3; set `FRAMES_BUCKET`, `FRAMES_ENDPOINT`, keys) and set `NEXT_PUBLIC_FRAMES_BASE` to the bucket's public URL; posters (`public/posters`, ~1.6 MB) can be committed or uploaded the same way; **or**
   - build locally with the frames present and deploy the prebuilt output (`vercel deploy --prebuilt`).
3. **Leads**: run the enquiries service (`services/enquiries/README.md`) and set `ENQUIRIES_URL` + `ENQUIRIES_TOKEN`; add Turnstile keys. Without them the form still succeeds and logs the lead server-side.
4. **Analytics**: `NEXT_PUBLIC_PLAUSIBLE_DOMAIN=eximflow.online`. Events: `film_chapter`, `skip_film`, `cta_click` (with location), `form_start`, `form_submit`, `pricing_toggle`.
5. Point `eximflow.online` at Vercel.

## Placeholders to fill before launch

- `[PRICE]` in `content/pricing.ts` (and Terms §7).
- `[CONFIRM]` facts in `content/faq.ts`, `content/pricing.ts`, the `/security` page and sub-processors (cloud region, certifications, retention, mailbox).
- `[LEGAL REVIEW]` throughout `/privacy`, `/terms`, `/dpa`, `/sub-processors`.
- Product tour panes are HTML recreations of the app UI; real screenshots can replace them per step via `content/sections.ts` → `tour[].image`.
