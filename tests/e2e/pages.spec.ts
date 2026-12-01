import { expect, test } from "@playwright/test";

/** Must match app/sitemap.ts; the first test keeps the two in sync. */
const routes = ["/", "/pricing", "/security", "/contact", "/privacy", "/terms", "/dpa", "/sub-processors"];

test("sitemap.xml lists every public page", async ({ request }) => {
  const res = await request.get("/sitemap.xml");
  expect(res.status()).toBe(200);
  const xml = await res.text();
  const paths = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]!).pathname);
  expect(paths.sort()).toEqual([...routes].sort());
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
