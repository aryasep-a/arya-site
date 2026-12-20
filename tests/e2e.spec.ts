import { expect, test } from "@playwright/test";

test("Indonesian home presents verified work and concise hero copy", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("lang", "id");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Bikin web & AI dari nol.");
  await expect(page.getByText("Model Kawi-100M dan web production, dibangun dengan bukti yang jelas.")).toBeVisible();
  await expect(page.getByRole("link", { name: /Coba Live Demo Kawi/i })).toHaveAttribute("href", "/kawi-demo");
  await expect(page.getByText("Kawi-100M").first()).toBeVisible();
  await expect(page.getByText("kawi-corpus").first()).toBeVisible();
  await expect(page.getByText("Nolra").first()).toBeVisible();
  await expect(page.getByText("Kawi-200M")).toBeVisible();
  await expect(page.locator(".brand")).toHaveText("arya.");
  await expect(page.locator(".brand-mark")).toHaveCount(0);
  await expect(page.locator(".language-toggle")).toHaveCount(0);
  await expect(page.locator(".hero-visual .bento-tile")).toHaveCount(6);
  await expect(page.locator(".hero img")).toHaveCount(0);
  await expect(page.locator('a[href^="/en"]')).toHaveCount(0);
});

test("English paths and the old language query no longer exist", async ({ page, request }) => {
  for (const route of ["/en", "/en/work/kawi-100m", "/en/en?lang=en"]) {
    const response = await request.get(route);
    expect(response.status()).toBe(404);
  }
  await page.goto("/en/en?lang=en");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Halaman tidak ditemukan");
  await expect(page.locator("html")).toHaveAttribute("lang", "id");
});

test("project pages use balanced metrics and natural visitor-facing copy", async ({ page }) => {
  await page.goto("/work/kawi-100m");
  await expect(page.getByRole("heading", { name: "Kawi-100M", level: 1 })).toBeVisible();
  await expect(page.locator(".detail-metric")).toHaveCount(6);
  expect(await page.locator(".project-kawi-100m .detail-metrics").evaluate((el) => getComputedStyle(el).gridTemplateColumns.split(" ").length)).toBe(3);
  await expect(page.locator(".detail-back")).toHaveText(/Kembali ke karya pilihan/);
  await expect(page.locator(".detail-back")).toBeVisible();
  await expect(page.getByText("2,3052", { exact: true }).first()).toBeVisible();

  await page.goto("/work/kawi-corpus");
  await expect(page.locator(".detail-metric")).toHaveCount(4);
  expect(await page.locator(".project-kawi-corpus .detail-metrics").evaluate((el) => getComputedStyle(el).gridTemplateColumns.split(" ").length)).toBe(4);
  await expect(page.getByText(/11\.729\.405\.914/).first()).toBeVisible();
  await expect(page.getByText(/Inventaris audit mencatat/)).toHaveCount(0);

  await page.goto("/work/kawi-200m");
  await expect(page.locator(".detail-metric")).toHaveCount(2);
  expect(await page.locator(".project-kawi-200m .detail-metrics").evaluate((el) => getComputedStyle(el).gridTemplateColumns.split(" ").length)).toBe(2);
  await expect(page.getByText(/Status per inventaris/)).toHaveCount(0);
  await expect(page.getByText(/Inventaris audit mencatat/)).toHaveCount(0);
});

test("email supports mailto and copy, while public contact links remain available", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/");
  await expect(page.locator('a[href="mailto:aryasep.anggara@gmail.com"]').first()).toBeVisible();
  await expect(page.locator('a[href="https://github.com/aryasep-a"]')).toBeVisible();
  await expect(page.locator('a[href="https://instagram.com/aryasptn.a"]')).toBeVisible();
  await expect(page.locator('a[href="https://www.reddit.com/u/aryasep-a"]')).toBeVisible();
  await expect(page.locator('a[href="https://t.me/aryaseptian"]')).toBeVisible();
  await page.getByRole("button", { name: "Salin Email" }).first().click();
  await expect.poll(() => page.evaluate(() => navigator.clipboard.readText())).toBe("aryasep.anggara@gmail.com");
});

test("legacy Kawi demo and API routes keep their response contracts in dark mode", async ({ page, request }) => {
  const demo = await request.get("/kawi-demo");
  expect(demo.status()).toBe(200);
  expect(demo.headers()["content-type"]).toContain("text/html");
  expect(demo.headers()["content-security-policy"]).toContain("huggingface.co");
  const html = await demo.text();
  expect(html).toContain("Kawi-100M Instruct");
  expect(html).toContain("--paper: #09090b");
  expect(html).toContain("--acc: #2dd4bf");
  expect(html).not.toContain("#4338ca");

  const apiFallback = await request.post("/api/kawi", { data: { messages: [] } });
  expect(apiFallback.status()).toBe(503);
  expect(await apiFallback.json()).toMatchObject({ error: expect.stringContaining("KAWI_API_KEY") });

  await page.goto("/kawi-demo");
  await expect(page).toHaveTitle(/Kawi-100M Instruct/);
});

test("custom 404 page uses the Indonesian dark portfolio shell", async ({ page }) => {
  const response = await page.goto("/alamat-yang-tidak-ada");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Halaman tidak ditemukan.");
  await expect(page.getByRole("link", { name: "Kembali ke beranda" })).toHaveAttribute("href", "/");
});

test("hero content stays visible above the fold at 375px and 1280px", async ({ page }) => {
  for (const width of [375, 1280]) {
    await page.setViewportSize({ width, height: 800 });
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toBeInViewport();
    await expect(page.locator(".hero-deck")).toBeInViewport();
    await expect(page.locator(".hero-actions")).toBeInViewport();
    const wrap = await page.locator(".hero-title").evaluate((el) => getComputedStyle(el).overflowWrap);
    expect(wrap).not.toBe("anywhere");
  }
});

test("home, detail pages, and Kawi demo have no horizontal overflow at 375, 768, and 1280px", async ({ page }) => {
  for (const route of ["/", "/work/kawi-100m", "/work/kawi-corpus", "/work/kawi-200m", "/kawi-demo"]) {
    await page.goto(route);
    for (const width of [375, 768, 1280]) {
      await page.setViewportSize({ width, height: 900 });
      const sizes = await page.evaluate(() => ({
        viewport: document.documentElement.clientWidth,
        content: document.documentElement.scrollWidth,
      }));
      expect(sizes.content, "horizontal overflow on " + route + " at " + width + "px").toBeLessThanOrEqual(sizes.viewport);
    }
  }
});

test("sitemap and page links contain no English route remnants", async ({ page, request }) => {
  await page.goto("/");
  await expect(page.locator('a[href^="/en"]')).toHaveCount(0);
  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.status()).toBe(200);
  const body = await sitemap.text();
  expect(body).toContain("https://aryaseptian.my.id/work/kawi-100m");
  expect(body).not.toContain("/en");
});
