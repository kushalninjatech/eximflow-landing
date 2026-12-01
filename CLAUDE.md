@AGENTS.md

# eximflow.online — landing site

Marketing site for EximFlow: a scroll-driven film (six shots drawn to a canvas from pre-extracted frames) with HTML overlays, followed by normal sections. The full brief is `docs/LANDING_PROMPT.md`; phase plans and decisions are in `docs/plans/`.

## Stack

Next.js 16 (App Router, Cache Components, Turbopack) · React 19 · TypeScript 6 strict · Tailwind CSS v4 (tokens in `app/globals.css` `@theme`) · Lenis (pointer devices only) · Vitest · Playwright. No GSAP: scroll progress and overlay motion are computed directly (see `docs/plans/L0.md`, decision D1).

## Commands

```
pnpm dev                 # http://localhost:3000
pnpm frames              # film/*.mp4 -> public/frames/<hash>/... + manifest.json + posters (needs ffmpeg)
pnpm frames:placeholder  # synthetic frames when no footage is present
pnpm frames:upload       # push frames to the CDN bucket (FRAMES_BUCKET, see .env.example)
pnpm typecheck && pnpm lint && pnpm test && pnpm e2e
pnpm check:wording       # fails if user-facing build output contains "agent"
```

## Rules

1. All film copy lives in `content/film.ts`; section copy in `content/*.ts`. Components never hard-code marketing copy.
2. User-facing strings never say "agent". No hype words (revolutionary, seamless, cutting-edge).
3. Brand colours only from the tokens (`navy`, `navy-deep`, `navy-ink`, `cyan`, `blue`, `action`, `coral`, `paper`, `ink`, `muted`). Coral is never body text.
4. Scroll-rate work goes through refs and `requestAnimationFrame`, never React state. Never draw inside a scroll event.
5. Respect `prefers-reduced-motion` (static film posters, no Lenis) and keep every overlay text in the DOM in reading order.
6. Budgets (`docs/LANDING_PROMPT.md` §9) are enforced by `lighthouserc.json` and `scripts/check-budgets.mjs`.
