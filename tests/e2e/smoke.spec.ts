import { expect, test, type Page } from "@playwright/test";

// Baseline browser checks for existing routes. Extend with one spec per
// animated section (see .claude/skills/*/SKILL.md testing checklists).
const routes = ["/", "/resume"];

function collectErrors(page: Page) {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  return errors;
}

async function scrollThrough(page: Page) {
  await page.evaluate(async () => {
    const step = window.innerHeight * 0.75;
    for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((resolve) => requestAnimationFrame(() => setTimeout(resolve, 30)));
    }
    window.scrollTo(0, 0);
  });
}

for (const route of routes) {
  test(`${route} renders, scrolls and logs no errors`, async ({ page }, info) => {
    const errors = collectErrors(page);
    await page.goto(route);
    await expect(page.locator("h1").first()).toBeVisible();
    await scrollThrough(page);
    await page.screenshot({ path: info.outputPath("full.png"), fullPage: true });
    expect(errors).toEqual([]);
  });

  test(`${route} is readable with reduced motion`, async ({ browser }) => {
    const context = await browser.newContext({ reducedMotion: "reduce" });
    const page = await context.newPage();
    const errors = collectErrors(page);
    await page.goto(route);
    await expect(page.locator("h1").first()).toBeVisible();
    expect(errors).toEqual([]);
    await context.close();
  });
}
