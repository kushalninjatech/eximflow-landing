# SEO and AI search

The full research and 12-month plan: `../reports/EximFlow SEO and AI search plan.md` (outside this repo).

## What the code does

| Piece | Where |
|---|---|
| Per-page title, description, canonical, Open Graph, Twitter | `lib/seo.ts` `pageMetadata()`; every page and MDX legal doc uses it |
| Home page title says the category ("AI back office software for exporters and importers") | `content/site.ts` `title` |
| JSON-LD: WebSite, Organization (+ `sameAs`), SoftwareApplication, FAQPage | `components/seo/JsonLd.tsx`, `components/sections/Faq.tsx` |
| Profiles for `sameAs` (LinkedIn, YouTube, Crunchbase, G2, Capterra) | `content/site.ts` `sameAs`: add each URL when the profile exists |
| Sitemap with `lastmod` | `app/sitemap.ts`: bump `marketingUpdated` when marketing copy changes; legal pages follow `legalDates.updated` |
| robots.txt: every crawler allowed, search and AI | `app/robots.ts` |
| `/llms.txt`, generated from `content/*` | `app/llms.txt/route.ts` |
| 404: noindex, no canonical, links back in | `app/not-found.tsx`, `content/notFound.ts` |
| Search Console / Bing meta-tag verification (optional; DNS TXT preferred) | env `GOOGLE_SITE_VERIFICATION`, `BING_SITE_VERIFICATION` at build time |
| IndexNow (Bing, Yandex, Seznam, Naver) | key file `public/397c791d24b396c8b62fd47745ac65de.txt`; run `pnpm indexnow` after each production deploy |
| Tests | `tests/e2e/pages.spec.ts`: one h1, own canonical, own og:url/og:title, sitemap, robots, llms.txt, 404 |

## Rules for new pages

1. Export `metadata = pageMetadata({ title, description, path })`. Title is the page name only; the layout adds "· EximFlow".
2. Add the route to `marketingRoutes` in `app/sitemap.ts` (and `tests/e2e/pages.spec.ts`).
3. One `<h1>`. Headings say what the section is about, not only a slogan.
4. Every fact we want search engines and AI assistants to repeat (countries, documents, integrations, pricing) is visible text. Schema and llms.txt do not replace it.

## Outside the code (dashboard tasks)

- **Google Search Console**: add a Domain property for `eximflow.online`, verify with the DNS TXT record in Cloudflare, submit `https://eximflow.online/sitemap.xml`.
- **Bing Webmaster Tools**: import from Search Console (or DNS verify), submit the sitemap. Its AI Performance report shows Copilot citations.
- **Cloudflare** (zone `eximflow.online`):
  - Scrape Shield → Email Address Obfuscation: **off** (it shows crawlers and AI tools `[email protected]`).
  - Security → Bots: Bot Fight Mode **off**; AI Crawl Control: **allow** search and training crawlers (GPTBot, OAI-SearchBot, ClaudeBot, Claude-SearchBot, PerplexityBot, Google-Extended, Applebot-Extended).
  - Managed robots.txt: **off** (`app/robots.ts` is the only robots file).
  - Caching → Cache Rule: cache HTML for `eximflow.online` (pages already send `s-maxage`), purge on deploy. Cuts first-byte time in Asia.
  - Check Security Events for blocked Googlebot, Bingbot, OAI, Anthropic and Perplexity traffic.
- **app.eximflow.online** currently answers with another product's admin login ("Rieva Admin"). Point it at a holding page or remove the DNS record until the app launches.
- **Analytics**: set `NEXT_PUBLIC_PLAUSIBLE_DOMAIN=eximflow.online` in `.env.production`.
