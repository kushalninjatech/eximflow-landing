# eximflow.online — build brief for the landing site

> Tell Claude Code: "Read CLAUDE.md and docs/LANDING_PROMPT.md, then start phase L0."
> Build phase by phase (§13). Show each phase's acceptance checklist with evidence before moving on.

---

## 0. Your role and how to work

You are building a premium, scroll-driven cinematic landing page, the kind people screen-record and share. Quality bar: Apple product pages, Linear, Vercel Ship, Igloo Inc. The film carries the emotion; the HTML on top carries the message.

- Plan each phase in `docs/plans/Lx.md` first.
- Verify current docs for Next.js, GSAP (+ plugins and licence), Lenis, Tailwind v4 before installing; pin versions.
- The real footage does not exist yet. Build everything against **generated placeholder frames** (§6.4) so that dropping the real clips into `film/` and running `pnpm frames` is the only step left.
- Mobile is a first-class version with its own 9:16 footage, not a squeezed desktop.

---

## 1. Audience and message

- **Who visits:** owners and ops heads of small and mid-size exporters and trading companies (India first, then global). Busy, practical, sceptical of AI hype, living in email, WhatsApp and Excel.
- **What they must leave believing:** EximFlow reads everything, prepares and checks every export document, watches every cut-off and container, and chases payments — and nothing goes out without their approval.
- **One action:** Book a demo. Secondary: See it on your shipments (same form, different intent tag).

### Voice

Plain, confident, specific. Short sentences. Name real export things (BL, VGM, LEO, e-BRC, RoDTEP) — exporters trust a site that speaks their language. No hype words (revolutionary, seamless, cutting-edge). Never "agent".

---

## 2. Brand

| Token | Value |
|---|---|
| Navy (page background for the film) | `#253042`; deeper sections `#1B2433`; near-black `#0F1520` |
| Cyan | `#0AD2EE` (import, highlights) |
| Blue | `#1586D2` (gradient end); action blue `#1673C8` for buttons on light |
| Coral | `#F97D5B` (export, accents; never for body text) |
| Light sections | paper `#F4F4F1`, white `#FFFFFF`, ink `#1F2A3A`, muted `#52525B` |
| Brand gradient | `linear-gradient(90deg,#0AD2EE,#1586D2)`; AI accent `#12C8E6 → #1586D2 → #F97D5B` |
| Display type | Geist (700–800, tight tracking −0.035em) for headlines; Poppins 600 only inside the logo |
| Body | Geist 400/500; Geist Mono for codes, numbers and chips (EXP-0418, INNSA → DEHAM, 18 h) |
| Radius | 14 / 12 / 8; pills 999 |
| Motion | ease `cubic-bezier(.16,1,.3,1)`; 120–320 ms UI; scroll-linked elsewhere |

Logo files are in `public/brand/` (on-dark, on-light, white, mark, favicon, app icon). Header uses the on-dark lockup over the film, switches to on-light over light sections.

---

## 3. Page structure

```
[Header — fixed, transparent over film, blurs and solidifies after the film]
  logo · How it works · Product · Security · Pricing · FAQ · [Sign in] [Book a demo]

FILM (pinned canvas, ~6 viewport heights of scroll per shot, total ~36 vh)
  Shot 1  Sunrise at sea        → Hero
  Shot 2  Into the container    → Reads & builds documents
  Shot 3  Out to the port       → Cut-offs on a live clock
          (fade through navy)
  Shot 4  Top-down sail         → Tracked port to port
  Shot 5  Through the clouds    → Paid, and every incentive claimed
  Shot 6  Arrival               → Final CTA

AFTER THE FILM (normal scrolling, light/dark alternation)
  How it works — "AI drafts. You approve." (3 steps)
  Product tour — real UI screenshots with hotspots (Operations, Document review, Approvals, Shipments board)
  What it handles — document and task grid (PI, CI, PL, BL draft check, SI, VGM, DG, CoO, LEO, e-BRC, RoDTEP…)
  Works with — Gmail, Outlook, WhatsApp Business, Tally, Excel, carriers (text labels or official marks used per each brand's guidelines)
  Security — 4 promises
  Pricing — 3 tiers with placeholders
  FAQ — 6–8 questions
  Final CTA band + footer
```

---

## 4. The film: shot-by-shot overlay script

Each shot owns a pinned scroll range. Progress `p` runs 0→1 inside the shot. Overlays enter and leave at the listed `p` values. Positions refer to the 16:9 frame; the 9:16 positions are in brackets.

### Shot 1 · Sunrise at sea (hero) — 8 s footage, 96 frames

| p | Overlay |
|---|---|
| 0.00 | Eyebrow (mono, cyan, scramble-in): `THE AI OPERATIONS PLATFORM FOR EXPORTERS` |
| 0.00 | H1 (top third, centred) [top, left-aligned]: **Export paperwork, handled.** — words rise in with a 40 ms stagger on load (not scroll) |
| 0.05 | Sub: "EximFlow reads your email and documents, prepares and checks every export paper, tracks your containers and follows up on payments. You approve what matters." |
| 0.05 | CTAs: **Book a demo** (white pill, navy text) · See it on your shipments (ghost) |
| 0.10 | Trust line (small): "Nothing is sent without your rules · every action is logged" |
| 0.35 | Hero copy fades/blurs out as the camera flies forward |
| 0.70 | A small glass chip pins to the container as it fills the frame: `EXP-0418 · Rhein Chemie · INNSA → DEHAM` |
| 0.95 | Scroll hint disappears at p > 0.02 |

### Shot 2 · Into the container — documents

| p | Overlay |
|---|---|
| 0.15 | H2 (left 40%): **Reads every email and PDF.** |
| 0.40 | Labels pop beside floating sheets, each with a tiny status dot: `Proforma invoice` `Packing list` `BL draft` `Certificate of origin` `COA` |
| 0.55 | H2 swaps (scramble): **Builds every document, checked.** |
| 0.65 | Evidence card (glass): field `Consignee` · value `BUSAN TEXTILE CO., LTD.` · `99%` · `page 1` |
| 0.80 | Finding card (coral border): `BL draft v2 · HS code 5205.24 should be 5205.23` |

### Shot 3 · Out to the port — cut-offs

| p | Overlay |
|---|---|
| 0.20 | H2 (right third): **Every cut-off on a live clock.** |
| 0.35–0.85 | Countdown chips tick down as you scroll (mono): `SI 31:12:04` `VGM 37:10:51` `DG declaration 13:58:20` (coral when < 24 h) `Gate-in 2d` `LEO pending` |
| 0.75 | Card: `Reminder sent to BlueWave · approved by you · 07:52` |
| 1.00 | Fade through navy (0.3 s of scroll) — covers the footage seam |

### Shot 4 · Top-down sail — tracking

| p | Overlay |
|---|---|
| 0.15 | H2 (top-left): **Tracked from port to port.** |
| 0.30 | A pin follows the ship (manifest provides per-frame ship position; see §6.3): `CMA CGM Tage · ETA Savannah 12 Dec` |
| 0.55 | Event chips appear on a thin route line: `Gate-in` → `Loaded` → `Departed` → `Transhipment` |
| 0.75 | Alert card: `ETA moved +2 days · buyer update drafted` |

### Shot 5 · Through the clouds — payments

| p | Overlay |
|---|---|
| 0.10 | H2 (centre-left): **Get paid. Claim every incentive.** |
| 0.30 | During the white-out: copy switches to navy text for contrast (compute from frame luminance metadata, §6.3) |
| 0.45 | Chips: `INV 0371 · 26 days late · reminder ready` `FIRA matched` `e-BRC filed` `RoDTEP ₹2.1L` `Drawback ₹1.4L` |
| 0.80 | Realisation bar animates: Paid → FIRA → e-BRC filed → e-BRC issued |

### Shot 6 · Arrival — final CTA

| p | Overlay |
|---|---|
| 0.55 | H2 (centred, top half): **Run exports like a team twice your size.** |
| 0.65 | On-dark logo lockup above the headline |
| 0.70 | CTAs: **Book a demo** · See it on your shipments |
| 1.00 | Film unpins; page continues to "How it works" |

All overlay copy lives in `content/film.ts` (typed), not in components.

---

## 5. Sections after the film

1. **How it works — "AI drafts. You approve."**
   Three steps with small looping UI animations (CSS/Lottie-free, built from real components): *It reads* (inbox card with AI summary) → *It prepares and checks* (document with fields and a finding) → *You approve* (approval card with "Approve & send", a toggle "Allow similar from now on").
2. **Product tour.** Sticky screenshot frame on the left, scrolling captions on the right; hotspots highlight parts of the real UI: Operations (decisions today, cut-off clocks), Document review (evidence boxes), Approvals (reasoning + preview), Shipments board/list/timeline. Screenshots come from the prototype; export at 2× and serve AVIF/WebP.
3. **What it handles.** Grid of tiles by stage: Enquiry → Quotation → PI → Booking → Documents → Customs → Tracking → Payment → Incentives, each listing the documents/tasks covered.
4. **Works with.** "Works with the tools you already use": Gmail, Outlook, WhatsApp Business, Tally, Excel; "and your forwarders, CHAs, banks and carriers". Use each brand's official marks only as their guidelines allow; otherwise text labels.
5. **Security.** Four promises: *Nothing goes out without your rules* · *Your data stays yours* (isolated per company, India region, encrypted) · *Instructions hidden in emails are never followed* · *Every action on the record* (full audit trail).
6. **Pricing.** Three tiers (names + `[PRICE]` placeholders): Starter, Growth (recommended), Fleet. Rows: active shipments, users, channels, Tally sync, rule packs, tracking, support. Annual toggle. "Talk to us" for Fleet.
7. **FAQ.** Does it send emails on its own? · Does it work with Tally and Excel? · What about WhatsApp? · How accurate is it, and what happens when it's unsure? · Where is my data stored? · How long does setup take? · Do we need to change how we work with our CHA and forwarder? · Imports? (coming next)
8. **Final band + footer.** Book a demo; footer with product links, company, legal (Privacy, Terms, DPA, Sub-processors), contact, `eximflow.online`.

---

## 6. The film engine

### 6.1 Component design

```
<FilmStage>                      // pinned container, owns ScrollTrigger + Lenis integration
  <FrameCanvas shot={n} />       // one <canvas>, devicePixelRatio aware, object-fit: cover math
  <OverlayLayer shot={n} p={p}>  // HTML overlays positioned in frame coordinates
  <ShotProgress />               // thin progress rail + chapter labels (desktop only)
</FilmStage>
```

- One pinned stage for all six shots; a single master timeline maps total scroll → (shot, p) → frame index.
- Frame index = `round(p * (frameCount - 1))`; draw only when the index changes; use `requestAnimationFrame`; never draw inside the scroll event.
- Cover-fit math so the frame fills any aspect ratio; overlays are positioned in **frame space** (0–1 coordinates from the manifest) and transformed to screen space so they stay attached to objects (the container, the ship) at every viewport size.
- Choose the frame set by viewport: `phone` (portrait ≤ 900 px wide) or `desktop`; re-select on orientation change without losing position.
- Big monitors and TVs: frames are 1600 px wide for desktop; above 2200 px viewport, upscale with `imageSmoothingQuality = 'high'` and add a subtle grain overlay to hide softness (or ship a 2400 px set if budgets allow; make it a build flag).

### 6.2 Loading strategy (the hard part)

- **First paint:** a static poster (AVIF, first frame of shot 1, ~80 KB) with the hero text; LCP must be the poster or the H1.
- **Progressive frame loading per shot:** load every 8th frame first (keyframes), then every 4th, then every 2nd, then all. Draw the nearest loaded frame so scrubbing works instantly at lower temporal resolution.
- Load shot 1 fully on idle; load shot n+1 when the user is in shot n (and shot n+2 on fast connections). Abort loads for shots far behind.
- Decode with `createImageBitmap` (off the main thread); keep at most ~3 shots of bitmaps in memory; release (`bitmap.close()`) far shots. Cap memory on mobile.
- Respect `navigator.connection.saveData` and slow connections: use the half-frame-rate set (6 fps) and lower quality.
- Optional fallback (feature flag): all-intra H.264 MP4 per shot scrubbed via `video.currentTime` for browsers where it performs better; measure before enabling.

### 6.3 Frame pipeline (`scripts/frames.mjs`)

Input: `film/01-sunrise-16x9.mp4`, `film/01-sunrise-9x16.mp4` … `06-arrival`.

1. Trim to the usable middle if the clip has ease-in/out (config per shot: `trimStart`, `trimEnd`).
2. Extract at 12 fps (configurable) with ffmpeg; scale desktop to 1600 px wide, phone to 900 px wide.
3. Encode WebP (desktop q72, phone q70) and AVIF (q50) variants; zero-padded names `0001.webp`.
4. Write `public/frames/manifest.json`: per shot and set → frame count, fps, width/height, URLs (or CDN base), poster, **average luminance per frame** (so overlays can switch to dark text over bright frames, e.g. the cloud white-out), and **tracked anchor points** per frame for overlays that follow objects (container in shots 1/3/6, ship in shot 4) — computed by a simple template-match/optical-flow step from one manually marked point per shot (`film/anchors.json`), with linear interpolation fallback.
5. Upload to the CDN bucket with `Cache-Control: public, max-age=31536000, immutable`; content-hash folder names for cache busting.

### 6.4 Placeholder frames (`scripts/placeholder-frames.mjs`)

Until real clips exist, generate frames for each shot: a navy-to-cyan gradient that slowly shifts, a moving coral box standing in for the container/ship (so anchors and overlays can be tested), the shot name and frame number in a corner. Same counts, sizes and manifest format as real frames.

### 6.5 Scroll behaviour

- Lenis smooth scroll synced to ScrollTrigger; native scroll on touch devices (no scroll-jacking feel on phones).
- Each shot gets a configurable scroll length (default 6 × viewport height on desktop, 5 on phone). Snap points at headline moments (optional, gentle).
- Keyboard: Space/PageDown advance naturally; a "Skip film" link (visually hidden until focused, plus a small visible link in the header) jumps to "How it works".
- Header progress rail shows the six chapters; clicking one scrolls to it.

---

## 7. Motion details

- Headlines: words rise 16 px + fade, 40 ms stagger; on scroll-driven entries tie to `p` instead of time.
- Eyebrows and chips: ScrambleText (uppercase + digits set), 0.6 s.
- Countdown chips: digits are real numbers derived from `p` (no fake timers); coral when below 24 h.
- Glass cards: `backdrop-filter: blur(16px)` with a navy 55% fill and 1 px white 10% border; fall back to solid navy where unsupported or on low-end phones.
- Buttons: 120 ms press scale 0.98; hover lift 1 px.
- Section reveals after the film: 24 px rise + fade, once.
- Grain: 3% animated noise over the film for a cinematic feel (CSS, not canvas).

---

## 8. Forms, analytics, SEO

- **Book a demo** form (name, work email, company, country, shipments per month band, tools used: Tally/Excel/Zoho/other, message). Server action → store in a simple DB table (Vercel Postgres/Neon) and email the team via Resend; spam protection with Cloudflare Turnstile; consent checkbox for follow-up. Optional Cal.com embed after submit to pick a slot.
- **Analytics:** privacy-friendly (Plausible or PostHog with cookieless mode). Events: film chapter reached (1–6), skip film, CTA clicks by location, form start/submit, pricing toggle.
- **SEO:** metadata per page, Open Graph image (rendered with `next/og` from the on-dark lockup + headline), `sitemap.xml`, `robots.txt`, JSON-LD `SoftwareApplication` + `Organization`, canonical `https://eximflow.online`. All film copy is real text in the DOM in reading order so crawlers and screen readers get the full story.
- Pages: `/`, `/pricing` (can reuse section), `/security`, `/privacy`, `/terms`, `/contact`. Legal pages as MDX with `[LEGAL REVIEW]` placeholders.

---

## 9. Performance and quality budgets (enforced in CI with Lighthouse CI + bundle checks)

| Metric | Budget |
|---|---|
| LCP (mobile, 4G) | < 2.0 s |
| INP | < 150 ms |
| CLS | < 0.05 |
| JS (gzip) on `/` | < 160 KB, excluding frames |
| Bytes before first interaction | < 1.5 MB (poster + shot 1 keyframes) |
| Frames, desktop total | < 30 MB across all shots (lazy, per shot) |
| Frames, phone total | < 15 MB |
| Scrub smoothness | ≥ 55 fps on a mid-range Android (Moto G-class) and a 2020 MacBook Air |
| Memory | < 350 MB on mobile Safari during the film |
| Lighthouse | Performance ≥ 90 mobile, Accessibility 100, SEO 100 |

If a shot's frames exceed budget: reduce fps to 10, lower quality, or crop width; record the choice.

---

## 10. Responsive and device matrix

- Phone portrait (360–430 px): 9:16 frames, stacked copy, CTAs full width, chips in a horizontal scroller.
- Tablet: desktop frames with cover fit, copy max-width 560 px.
- Laptop / desktop / ultrawide (21:9): cover fit; overlays anchored in frame space so nothing drifts off.
- TV / 4K: scale type with `clamp()`; frames upscaled; keep the header usable at 3–4 m viewing distance (min 18 px nav).
- Test on Safari iOS, Chrome Android, Chrome/Edge/Firefox/Safari desktop.

---

## 11. Accessibility

- `prefers-reduced-motion`: replace the film with six static posters (one per shot) and the same overlays as static compositions; no Lenis.
- All overlay text is real, readable, with contrast ≥ 4.5:1 against the frame behind it (use the luminance data to add a soft scrim when needed).
- The canvas is `aria-hidden`; a visually hidden description summarises the film.
- Focus order follows reading order; the Skip film link is the first focusable element.

---

## 12. Repo layout

```
app/
  (marketing)/page.tsx          # home
  pricing/ security/ contact/ privacy/ terms/
  api/demo/route.ts             # or server action
  opengraph-image.tsx
components/
  film/FilmStage.tsx  FrameCanvas.tsx  OverlayLayer.tsx  useFrames.ts  useScrollProgress.ts
  film/overlays/                # per-shot overlay components
  sections/ HowItWorks ProductTour Handles WorksWith Security Pricing Faq FinalCta
  ui/ Button Chip GlassCard Countdown Logo
content/ film.ts  sections.ts  faq.ts  pricing.ts
film/   (source mp4s, gitignored)  anchors.json  shots.config.json
public/ brand/  frames/ (gitignored; built or uploaded)  posters/
scripts/ frames.mjs  placeholder-frames.mjs  upload-frames.mjs
tests/  unit (frame index math, manifest parsing, budget calc)  e2e (Playwright: chapters, skip film, reduced motion, form)
```

---

## 13. Phases and acceptance criteria

**L0 · Setup** — Next.js + TS strict + Tailwind v4 tokens + fonts (Geist, Geist Mono, Poppins for logo fallback) + brand assets + lint/typecheck/test/e2e + Lighthouse CI + Vercel preview.
✅ Preview deploy with header, logo and an empty navy page; CI green.

**L1 · Frame pipeline** — `placeholder-frames`, `frames`, manifest with luminance and anchors, upload script.
✅ `pnpm frames:placeholder` then `pnpm dev` shows six placeholder shots; replacing one placeholder mp4 with any real clip and running `pnpm frames` works with no code change.

**L2 · Film engine** — pinned stage, master timeline, canvas player with progressive loading, memory management, desktop/phone sets, skip film, chapter rail, reduced-motion posters.
✅ ≥ 55 fps scrub on the device matrix with placeholders; memory and byte budgets met; resizing and rotating never lose position.

**L3 · Overlays and copy** — all six shots' overlays per §4, anchored chips, luminance-aware text, countdowns, scramble, glass cards; copy from `content/film.ts`.
✅ Every overlay appears at its `p` range on desktop and phone; contrast checks pass on every frame (automated sampling test).

**L4 · Sections** — How it works, Product tour (with prototype screenshots), What it handles, Works with, Security, Pricing, FAQ, final CTA, footer, legal pages.
✅ Lighthouse budgets pass; all text proofread against the wording rules (automated check: no "agent" string in the build output).

**L5 · Forms, analytics, SEO** — demo form with storage, email, Turnstile; analytics events; OG image; sitemap; JSON-LD.
✅ Form submission reaches the inbox and the DB in preview; events visible in analytics; Rich Results test passes.

**L6 · Real footage + polish** — drop in the six real clips (both aspect ratios), tune trims, anchors, scroll lengths, overlay timings; final QA on the device matrix; production deploy on `eximflow.online` with the CDN.
✅ Real film plays end to end within budgets; no visible seams except the planned fade; sign-off checklist complete.
