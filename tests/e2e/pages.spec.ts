import { expect, test } from "@playwright/test";

/** Must match app/sitemap.ts (marketingRoutes, legalRoutes). */
const marketing = ["/", "/security", "/contact"];
const legal = [
  "/legal",
  "/terms",
  "/dpa",
  "/ai",
  "/privacy",
  "/cookies",
  "/api-data-use",
  "/data-deletion",
  "/privacy-contacts",
  "/acceptable-use",
  "/messaging-terms",
  "/refund-policy",
  "/sub-processors",
  "/legal/updates",
];
const routes = [...marketing, ...legal];

test("sitemap.xml lists the marketing pages, plus the legal centre once its facts are filled in", async ({ request }) => {
  const res = await request.get("/sitemap.xml");
  expect(res.status()).toBe(200);
  const xml = await res.text();
  const paths = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]!).pathname).sort();
  const withoutLegal = [...marketing].sort();
  const withLegal = [...marketing, ...legal].sort();
  expect([JSON.stringify(withoutLegal), JSON.stringify(withLegal)]).toContain(JSON.stringify(paths));
});

test("robots.txt points at the sitemap", async ({ request }) => {
  const res = await request.get("/robots.txt");
  expect(res.status()).toBe(200);
  expect(await res.text()).toMatch(/Sitemap: https?:\/\/.+\/sitemap\.xml/);
});

test("Open Graph image renders", async ({ request }) => {
  const res = await request.get("/opengraph-image");
  expect(res.status()).toBe(200);
  expect(res.headers()["content-type"]).toContain("image/png");
});

for (const path of routes) {
  test(`${path} returns 200 with one h1, a canonical and approved wording`, async ({ page }) => {
    const res = await page.goto(path, { waitUntil: "load" });
    expect(res?.status()).toBe(200);

    await expect(page.locator("h1")).toHaveCount(1);

    const canonical = page.locator('link[rel="canonical"]');
    await expect(canonical).toHaveCount(1);
    const href = await canonical.getAttribute("href");
    expect(href).toBeTruthy();
    expect(new URL(href!).pathname.replace(/\/$/, "") || "/").toBe(path);

    const text = await page.locator("body").innerText();
    expect(text, `"agent" must never appear on ${path}`).not.toMatch(/\bagents?\b/i);
    expect(text).not.toMatch(/\b(revolutionary|seamless(ly)?|cutting[- ]edge)\b/i);
  });
}

test("llms.txt is plain text and names the product", async ({ request }) => {
  const res = await request.get("/llms.txt");
  expect(res.status()).toBe(200);
  expect(res.headers()["content-type"]).toContain("text/plain");
  expect(await res.text()).toMatch(/^# EximFlow\n/);
});

test("unknown URLs get a 404 that is noindex, has no canonical and links back in", async ({ page }) => {
  const res = await page.goto("/no-such-page", { waitUntil: "load" });
  expect(res?.status()).toBe(404);
  await expect(page.locator('link[rel="canonical"]')).toHaveCount(0);
  await expect(page.locator('meta[name="robots"][content*="noindex"]').first()).toBeAttached();
  await expect(page.locator("h1")).toHaveCount(1);
  await expect(page.locator('main a[href="/"]')).toHaveCount(1);
});

for (const path of routes) {
  test(`${path} has its own og:url and og:title`, async ({ page }) => {
    await page.goto(path, { waitUntil: "domcontentloaded" });
    const ogUrl = await page.locator('meta[property="og:url"]').getAttribute("content");
    expect(new URL(ogUrl!).pathname.replace(/\/$/, "") || "/").toBe(path);
    if (path !== "/") {
      const ogTitle = await page.locator('meta[property="og:title"]').getAttribute("content");
      expect(ogTitle).toBe(await page.title());
    }
  });
}
