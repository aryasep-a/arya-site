import { expect, test } from "@playwright/test";
test("Indonesian homepage renders confirmed contacts without browser errors", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => { if (message.type() === "error") errors.push(message.text()); });
  await page.goto("/");
  await expect(page.getByRole("heading", { name: /ARYA SEPTIAN ANGGARA/i })).toBeVisible();
  await expect(page.getByText("OPEN FOR SELECTED PROJECTS")).toBeVisible();
  await expect(page.getByRole("link", { name: /@aryaanggara0/ })).toBeVisible();
  await expect(page.getByRole("link", { name: /@aryasptn.a/ })).toBeVisible();
  expect(errors).toEqual([]);
});
test("English route renders translated navigation and content", async ({ page }) => {
  await page.goto("/en");
  await expect(page.getByRole("heading", { name: /What I’m building/i })).toBeVisible();
  await expect(page.getByRole("link", { name: "Work" })).toBeVisible();
  await expect(page.locator("main[lang='en']")).toHaveCount(1);
});
test("no horizontal overflow at target widths", async ({ page }) => {
  await page.goto("/");
  for (const width of [360, 768, 1280]) {
    await page.setViewportSize({ width, height: 900 });
    const sizes = await page.evaluate(() => ({ viewport: document.documentElement.clientWidth, content: document.documentElement.scrollWidth }));
    expect(sizes.content, "horizontal overflow at " + width + "px").toBeLessThanOrEqual(sizes.viewport);
  }
});
test("in-page links resolve to an element", async ({ page }) => {
  await page.goto("/");
  const missing = await page.locator('a[href^="#"]').evaluateAll((links) =>
    links.map((link) => link.getAttribute("href") ?? "").filter((href) => href.length > 1 && !document.getElementById(href.slice(1))),
  );
  expect(missing).toEqual([]);
});
test("project details are collapsed by default and keyboard accessible", async ({ page }) => {
  await page.goto("/");
  const disclosure = page.locator("#kawi details");
  await expect(disclosure).toBeVisible();
  await expect(disclosure).not.toHaveAttribute("open", "");
  await disclosure.locator("summary").focus();
  await page.keyboard.press("Enter");
  await expect(disclosure).toHaveAttribute("open", "");
});
test("contact links use confirmed destinations", async ({ page }) => {
  await page.goto("/");
  const hrefs = await page.locator("a[href^='https://'], a[href^='mailto:']").evaluateAll((links) => links.map((link) => link.getAttribute("href")));
  expect(hrefs).toContain("https://t.me/aryaseptian");
  expect(hrefs).toContain("mailto:aryasep.anggara@gmail.com");
  expect(hrefs).toContain("https://x.com/aryaanggara0");
  expect(hrefs).toContain("https://instagram.com/aryasptn.a");
});
test("custom not-found route returns 404", async ({ page }) => {
  const response = await page.goto("/this-route-does-not-exist");
  expect(response?.status()).toBe(404);
  await expect(page.getByText("command not found: requested_route")).toBeVisible();
});
