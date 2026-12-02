import { expect, test, type Page } from "@playwright/test";

/**
 * Runs with no lead env vars (no DATABASE_URL / RESEND_API_KEY / Turnstile keys),
 * so a valid submission takes the logged no-op path and must still show success.
 */

async function fillValid(page: Page) {
  await page.getByLabel("Your name").fill("Priya Sharma");
  await page.getByLabel("Work email").fill("priya@sharmaexports.in");
  await page.getByLabel("Company").fill("Sharma Exports Pvt Ltd");
  await page.getByLabel("Country").selectOption("United Arab Emirates");
  await page.getByLabel("Your role").selectOption("Owner or director");
  await page.getByText("Both", { exact: true }).click();
  await page.getByText("11–50", { exact: true }).click();
  await page.getByText("Tally", { exact: true }).click();
  await page.getByLabel("What takes most of your week?").fill("Rice and spices, Mundra to Jebel Ali.");
  await page.getByRole("checkbox", { name: /may contact me/i }).check();
}

/**
 * The form sits behind a Suspense boundary (it reads `intent` from searchParams). For a moment the
 * prerendered fallback and the streamed form coexist until React swaps them in; wait for that so
 * the test never types into the fallback.
 */
async function open(page: Page, url: string) {
  await page.goto(url);
  await page.waitForFunction(() => document.querySelectorAll('input[name="intent"]').length === 1);
  await page.waitForLoadState("load");
}

test.describe("contact form", () => {
  test("defaults to the design-partner application", async ({ page }) => {
    await open(page, "/contact");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Apply for early access.");
    await expect(page.getByRole("button", { name: "Apply for early access" })).toBeVisible();
    await expect(page.locator('input[name="intent"]')).toHaveValue("partner");
  });

  test("intent=demo changes the headline and submit label", async ({ page }) => {
    await open(page, "/contact?intent=demo");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("See EximFlow, step by step.");
    await expect(page.getByRole("button", { name: "Request a walkthrough" })).toBeVisible();
    await expect(page.locator('input[name="intent"]')).toHaveValue("demo");
  });

  test("shows inline errors linked to their fields", async ({ page }) => {
    await open(page, "/contact");
    await page.getByRole("button", { name: "Apply for early access" }).click();

    const name = page.getByLabel("Your name");
    await expect(name).toHaveAttribute("aria-invalid", "true");
    await expect(name).toBeFocused();
    const describedBy = await name.getAttribute("aria-describedby");
    expect(describedBy).toBeTruthy();
    await expect(page.locator(`[id="${describedBy}"]`)).toHaveText("Enter your name.");

    await expect(page.getByText("Choose how many shipments you handle a month.")).toBeVisible();
    await expect(page.getByText("Choose export, import or both.")).toBeVisible();
    await expect(page.getByText("Tick the box so we can reply to you.")).toBeVisible();
    await expect(page.getByRole("status")).toContainText("fields need attention");

    // A malformed email gets its own message, and fixing it clears the error.
    const email = page.getByLabel("Work email");
    await email.fill("priya@");
    await email.blur();
    await expect(page.getByText(/Enter a valid email address/)).toBeVisible();
    await email.fill("priya@sharmaexports.in");
    await expect(email).not.toHaveAttribute("aria-invalid", "true");
  });

  test("submits and shows the thank-you panel", async ({ page }) => {
    await open(page, "/contact");
    await fillValid(page);
    const submit = page.getByRole("button", { name: "Apply for early access" });
    await submit.click();

    const success = page.getByTestId("lead-success");
    await expect(success).toBeVisible();
    await expect(success.getByRole("heading")).toHaveText("Thanks, Priya. Your application is in.");
    await expect(success).toContainText("priya@sharmaexports.in");
    await expect(page.getByTestId("demo-form")).toHaveCount(0);
    await expect(page.getByRole("status")).toContainText("application has been sent");
  });

  test("a filled honeypot is accepted silently", async ({ page }) => {
    await open(page, "/contact");
    await fillValid(page);
    await page.locator('input[name="website"]').fill("https://spam.example", { force: true });
    await page.getByRole("button", { name: "Apply for early access" }).click();
    await expect(page.getByTestId("lead-success")).toBeVisible();
  });
});
