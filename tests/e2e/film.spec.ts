import { expect, test, type Page } from "@playwright/test";

const isPhone = (page: Page) => (page.viewportSize()?.width ?? 1440) <= 900;

async function overlayOpacity(page: Page, text: string) {
  return page.evaluate((t) => {
    const el = [...document.querySelectorAll<HTMLElement>("#film [data-ov]")].find((e) => e.textContent?.replace(/\s+/g, " ").includes(t));
    return el ? Number(getComputedStyle(el).opacity) : -1;
  }, text);
}

test.describe("film", () => {
  test("hero copy is real text and the first focusable element is Skip film", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1, name: "Stop chasing documents, cut-offs and payments." })).toBeVisible();
    // All film copy is in the DOM in reading order (SEO / screen readers).
    for (const t of ["Reads every email, chat and PDF.", "Every cut-off on a live clock.", "Tracked from port to port.", "Get paid. Claim every incentive.", "Run your trade like a team twice your size."]) {
      await expect(page.locator("#film")).toContainText(t);
    }
    await page.keyboard.press("Tab");
    await expect(page.locator(":focus")).toHaveText("Skip film");
  });

  test("frames load and draw to the canvas", async ({ page }) => {
    const frameRequests: string[] = [];
    page.on("request", (r) => {
      if (/\/frames\/.+\.webp$/.test(r.url())) frameRequests.push(r.url());
    });
    await page.goto("/");
    await expect(page.locator("#film .sticky")).toHaveAttribute("data-ready", "true", { timeout: 15_000 });
    expect(frameRequests.length).toBeGreaterThan(3);
    const set = isPhone(page) ? "-phone-" : "-desktop-";
    expect(frameRequests.every((u) => u.includes(set))).toBe(true);
  });

  test("scrolling reveals each shot's overlays at their progress", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("#film .sticky")).toHaveAttribute("data-ready", "true", { timeout: 15_000 });
    const scrollTo = async (fraction: number) => {
      await page.evaluate((f) => {
        const s = document.getElementById("film")!;
        const stage = s.querySelector<HTMLElement>(".sticky")!;
        window.scrollTo({ top: s.offsetTop + f * (s.offsetHeight - stage.offsetHeight), behavior: "instant" });
      }, fraction);
      await page.waitForTimeout(600);
    };
    expect(await overlayOpacity(page, "Stop chasing documents")).toBeGreaterThan(0.9);
    await scrollTo(0.45); // inside shot 3
    expect(await overlayOpacity(page, "Stop chasing documents")).toBe(0);
    expect(await overlayOpacity(page, "Every cut-off on a live clock.")).toBeGreaterThan(0.9);
    await scrollTo(0.995); // end of shot 6
    expect(await overlayOpacity(page, "Run your trade like a team twice your size.")).toBeGreaterThan(0.9);
  });

  test("skip film jumps to How it works", async ({ page }) => {
    test.skip(isPhone(page), "visible skip control is desktop-only; keyboard skip is covered above");
    await page.goto("/");
    await page.getByRole("button", { name: /Skip film/ }).click();
    await expect(page.locator("#how-it-works")).toBeInViewport({ timeout: 5_000 });
  });

  test("chapter rail jumps to a shot and survives a resize", async ({ page }) => {
    test.skip(isPhone(page), "chapter rail is desktop-only");
    await page.goto("/");
    const rail = page.getByRole("navigation", { name: "Film chapters" });
    await rail.getByRole("button", { name: /04/ }).click();
    await expect(rail.getByRole("button", { name: /04/ })).toHaveAttribute("aria-current", "step", { timeout: 6_000 });
    await page.waitForTimeout(1500);
    await page.setViewportSize({ width: 1100, height: 760 });
    await page.waitForTimeout(800);
    await expect(rail.getByRole("button", { name: /04/ })).toHaveAttribute("aria-current", "step");
  });
});

test.describe("film · reduced motion", () => {
  test.use({ reducedMotion: "reduce" });

  test("shows six static posters with their copy and no canvas", async ({ page }) => {
    await page.goto("/");
    const film = page.locator("#film");
    await expect(film).toHaveAttribute("data-mode", "static");
    await expect(film.locator("canvas")).toHaveCount(0);
    await expect(film.locator("picture")).toHaveCount(6);
    await expect(page.getByText("Every cut-off on a live clock.")).toBeVisible();
    // The static composition is applied in an effect right after the layout switches: poll for it.
    await expect.poll(() => overlayOpacity(page, "Run your trade like a team twice your size.")).toBe(1);
  });
});
