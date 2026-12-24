import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("discovery remains usable across target viewport widths", async ({ page }) => {
  await page.goto("/");
  for (const width of [320, 375, 768, 1024, 1440, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    const overflow = await page.evaluate(() => {
      const scrollWidth = document.documentElement.scrollWidth;
      return scrollWidth > window.innerWidth + 1;
    });
    expect(overflow, `horizontal overflow at ${width}px`).toBe(false);
  }
});

test("related guides and transparent feasibility assessment work without an account", async ({ page }) => {
  await page.goto("/");
  await page.getByPlaceholder(/What would you like to do with AI/).fill("TV voice");
  await page.getByRole("button", { name: /Explore idea/ }).click();
  await page.getByRole("button", { name: /Give your TV a voice assistant/ }).click();
  await page.getByRole("button", { name: /Assess my setup/ }).click();
  await expect(page.getByText("INSUFFICIENT EVIDENCE")).toBeVisible();
  await page.getByRole("button", { name: "Close" }).click();
  await page.getByRole("button", { name: /My setup/ }).click();
  await page.getByLabel("Devices and hardware").fill("MacBook Air");
  await page.getByLabel("Operating system").selectOption({ label: "macOS" });
  await page.getByRole("button", { name: /Apply my setup/ }).click();
  await page.locator("article.idea-card").first().getByRole("button", { name: /Explore/ }).click();
  await page.getByRole("button", { name: /Assess my setup/ }).click();
  await expect(page.getByText(/FEASIBLE|AI-ASSISTED|PARTIALLY FEASIBLE/).first()).toBeVisible();
});

test("the public page has no automated accessibility violations", async ({ page }) => {
  await page.goto("/");
  const results = await new AxeBuilder({ page }).analyze();
  expect(results.violations).toEqual([]);
});
