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
  const dialog = page.getByRole("dialog", { name: "Command palette" });
  const trigger = page.getByRole("button", { name: /COMMAND/ });
  await trigger.click();
  await expect(dialog).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialog).not.toBeVisible();
  await page.keyboard.press("Control+k");
  await expect(dialog).toBeVisible();
  await expect(page.getByLabel("Cari perintah")).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(dialog).not.toBeVisible();
});

test("muted and accent text colors meet WCAG AA on both themes", async ({ page }) => {
  await page.goto("/");
  for (const theme of ["dark", "light"]) {
    const ratios = await page.evaluate((selectedTheme) => {
      document.documentElement.dataset.theme = selectedTheme;
      const style = getComputedStyle(document.documentElement);
      const parse = (value: string) => {
        const hex = value.trim();
        if (hex.startsWith("#")) return [1, 3, 5].map((index) => parseInt(hex.slice(index, index + 2), 16));
        return hex.match(/\d+/g)?.slice(0, 3).map(Number) ?? [0, 0, 0];
      };
      const luminance = (rgb: number[]) => {
        const [r, g, b] = rgb.map((channel) => {
          const value = channel / 255;
          return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
        });
        return 0.2126 * r + 0.7152 * g + 0.0722 * b;
      };
      const contrast = (foreground: string, background: string) => {
        const [lighter, darker] = [luminance(parse(foreground)), luminance(parse(background))].sort((a, b) => b - a);
        return (lighter + 0.05) / (darker + 0.05);
      };
      return {
        muted: contrast(style.getPropertyValue("--muted"), style.getPropertyValue("--canvas")),
        accent: contrast(style.getPropertyValue("--accent-text"), style.getPropertyValue("--canvas")),
      };
    }, theme);
    expect(ratios.muted, `muted contrast in ${theme} mode`).toBeGreaterThanOrEqual(4.5);
    expect(ratios.accent, `accent contrast in ${theme} mode`).toBeGreaterThanOrEqual(4.5);
  }
});

test("theme toggle stays in sync with command palette", async ({ page }) => {
  await page.goto("/");
  const toggle = page.getByRole("button", { name: /Aktifkan mode/ });
  await expect.poll(async () => {
    const currentTheme = await page.locator("html").getAttribute("data-theme");
    const currentLabel = await toggle.getAttribute("aria-label");
    return currentTheme === "light"
      ? currentLabel === "Aktifkan mode gelap"
      : currentTheme === "dark" && currentLabel === "Aktifkan mode terang";
  }).toBe(true);
  const initialTheme = await page.locator("html").getAttribute("data-theme");
  const nextTheme = initialTheme === "light" ? "dark" : "light";
  const nextLabel = nextTheme === "light" ? "Aktifkan mode gelap" : "Aktifkan mode terang";
  await page.keyboard.press("Control+k");
  await page.getByRole("option", { name: /Ganti tema/ }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", nextTheme);
  await expect(toggle).toHaveAttribute("aria-label", nextLabel);
});

test("custom not-found route returns 404", async ({ page }) => {
  const response = await page.goto("/this-route-does-not-exist");
  expect(response?.status()).toBe(404);
  await expect(page.getByText("command not found: requested_route")).toBeVisible();
});
