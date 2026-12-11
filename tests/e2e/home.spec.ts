import { expect, test, type Page } from "@playwright/test";

function collectErrors(page: Page) {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    // Dev-only advisory from the pre-existing `await params` in the [slug] pages.
    if (message.type() === "error" && !message.text().includes("encountered URL data")) errors.push(message.text());
  });
  return errors;
}

async function scrollThrough(page: Page) {
  await page.evaluate(async () => {
    for (let y = 0; y < document.documentElement.scrollHeight; y += window.innerHeight * 0.6) {
      window.scrollTo(0, y);
      await new Promise((resolve) => setTimeout(resolve, 80));
    }
  });
}

test("homepage sections render, reveal and log no errors", async ({ page }, info) => {
  const errors = collectErrors(page);
  await page.goto("/");
  await expect(page.locator(".hello-loader")).toHaveCount(0, { timeout: 8000 });
  await expect(page.getByRole("heading", { level: 1 })).toContainText("I build reliable backend systems");
  for (const id of ["services", "work", "approach", "experience", "process", "contact"]) {
    await expect(page.locator(`#${id}`)).toBeAttached();
  }
  await expect(page.locator(".proj")).toHaveCount(4);
  await scrollThrough(page);
  await expect(page.locator(".rb-home .rv.in").first()).toBeVisible();
  await expect(page.locator(".ctr").first()).not.toHaveText("0");
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(page.viewportSize()!.width);
  await page.screenshot({ path: info.outputPath("home.png"), fullPage: true });
  expect(errors).toEqual([]);
});

test("homepage is fully readable with reduced motion", async ({ browser }) => {
  const context = await browser.newContext({ reducedMotion: "reduce" });
  const page = await context.newPage();
  const errors = collectErrors(page);
  await page.goto("/");
  await expect(page.locator(".hello-loader")).toBeHidden();
  await page.locator("#contact").scrollIntoViewIfNeeded();
  for (const el of await page.locator(".rb-home .rv").all()) await expect(el).toHaveCSS("opacity", "1");
  expect(errors).toEqual([]);
  await context.close();
});

test("glass link from a detail page lands on the homepage anchor", async ({ page }) => {
  const errors = collectErrors(page);
  await page.goto("/projects/sprint");
  await expect(page.locator("h1 .accent-word")).toHaveText("Board");
  await expect(page.locator(".rb-next")).toHaveAttribute("href", "/projects/optimizer");
  await page.getByRole("link", { name: "Back to projects" }).click();
  await expect(page).toHaveURL(/\/#work$/);
  await expect(page.locator("[data-glass-overlay]")).toHaveCount(0, { timeout: 8000 });
  await expect(page.locator("#work")).toBeInViewport();
  expect(errors).toEqual([]);
});

for (const route of ["/fintech", "/devops", "/ai-agents", "/experience/thrivedge", "/projects/canteen"]) {
  test(`${route} uses the site shell`, async ({ page }) => {
    const errors = collectErrors(page);
    await page.goto(route);
    await expect(page.locator("h1 .accent-word")).toBeVisible();
    await expect(page.locator(".rb-cta")).toBeVisible();
    await scrollThrough(page);
    expect(errors).toEqual([]);
  });
}
