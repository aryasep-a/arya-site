import { expect, test } from "@playwright/test";

test("homepage renders without browser errors", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  await page.goto("/");
  await expect(page.getByRole("heading", { name: /ARYA SEPTIAN ANGGARA/i })).toBeVisible();
  expect(errors).toEqual([]);
});

test("no horizontal overflow at target widths", async ({ page }) => {
  await page.goto("/");
  for (const width of [360, 768, 1280]) {
    await page.setViewportSize({ width, height: 900 });
    await page.waitForTimeout(100);
    const sizes = await page.evaluate(() => ({
      viewport: document.documentElement.clientWidth,
      content: document.documentElement.scrollWidth,
    }));
    expect(sizes.content, `horizontal overflow at ${width}px`).toBeLessThanOrEqual(sizes.viewport);
  }
});

test("all in-page links resolve to an element", async ({ page }) => {
  await page.goto("/");
  const missing = await page.locator('a[href^="#"]').evaluateAll((links) =>
    links
      .map((link) => link.getAttribute("href") ?? "")
      .filter((href) => href.length > 1 && !document.getElementById(href.slice(1))),
  );
  expect(missing).toEqual([]);
});

test("interactive controls have accessible names and keyboard focus", async ({ page }) => {
  await page.goto("/");
  const unnamed = await page.locator("button").evaluateAll((buttons) =>
    buttons.filter((button) => {
      const label = button.getAttribute("aria-label") || button.textContent?.trim();
      return !label || (button as HTMLButtonElement).tabIndex < 0;
    }).length,
  );
  expect(unnamed).toBe(0);
  await page.keyboard.press("Tab");
  await expect(page.locator(":focus")).toHaveCount(1);
});

test("command palette opens with Ctrl+K and closes with Escape", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Control+k");
  const dialog = page.getByRole("dialog", { name: "Command palette" });
  await expect(dialog).toBeVisible();
  await expect(page.getByLabel("Cari perintah")).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(dialog).not.toBeVisible();
});
