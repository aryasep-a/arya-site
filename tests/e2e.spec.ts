import { expect, test } from "@playwright/test";

test("Indonesian home shows selected work, lab status, and real contact details", async ({ page }) => {
  await page.setExtraHTTPHeaders({ "Accept-Language": "id-ID,id;q=0.9" });
  await page.goto("/?lang=id");
  await expect(page.locator("html")).toHaveAttribute("lang", "id");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("model bahasa Indonesia");
  await expect(page.locator("[data-spotlight]")).toHaveCount(4);
  await expect(page.getByRole("link", { name: /Coba Live Demo Kawi/i })).toHaveAttribute("href", "/kawi-demo");
  await expect(page.getByText("Kawi-100M").first()).toBeVisible();
  await expect(page.getByText("kawi-corpus").first()).toBeVisible();
  await expect(page.getByText("Nolra").first()).toBeVisible();
  await expect(page.getByText("Kawi-200M")).toBeVisible();
  await expect(page.getByText("ACTIVE WIP")).toBeVisible();
  await expect(page.getByText("PLANNING").first()).toBeVisible();
  await expect(page.locator('a[href="https://github.com/aryasep-a"]')).toBeVisible();
  await expect(page.locator('a[href="https://instagram.com/aryasptn.a"]')).toBeVisible();
  await expect(page.locator('a[href="https://www.reddit.com/u/aryasep-a"]')).toBeVisible();
  await expect(page.locator('a[href="https://t.me/aryaseptian"]')).toBeVisible();
  await expect(page.getByText("aryaseptian.a")).toBeVisible();
});

test("English browser language redirects to English home and the switch returns to Indonesian", async ({ page }) => {
  await page.setExtraHTTPHeaders({ "Accept-Language": "en-US,en;q=0.9" });
  await page.goto("/");
  await expect(page).toHaveURL(/\/en$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await page.getByRole("link", { name: "ID", exact: true }).click();
  await expect(page).toHaveURL("/");
  await expect(page.locator("html")).toHaveAttribute("lang", "id");
});

test("detail pages keep working header navigation and disclose project limits", async ({ page }) => {
  await page.setExtraHTTPHeaders({ "Accept-Language": "id-ID,id;q=0.9" });
  await page.goto("/work/kawi-100m");
  await expect(page.getByRole("heading", { name: "Kawi-100M", level: 1 })).toBeVisible();
  await expect(page.getByRole("navigation", { name: "Navigasi utama" }).getByRole("link", { name: "Karya" }))
    .toHaveAttribute("href", "/#work");
  await expect(page.getByText("2,3052", { exact: true }).first()).toBeVisible();
  await expect(page.getByText(/HumanEval pass@1 0,0%/).first()).toBeVisible();

  await page.goto("/work/kawi-corpus");
  await expect(page.getByRole("heading", { name: "kawi-corpus", level: 1 })).toBeVisible();
  await expect(page.getByText("11.729.405.914 tokens", { exact: true })).toBeVisible();
  await expect(page.getByText("12.090.720", { exact: true })).toBeVisible();
  await expect(page.getByText(/ODC-By 1.0/).first()).toBeVisible();

  await page.goto("/en/work/kawi-200m");
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(page.getByText(/No new corpus, tokenizer, or model weights/).first()).toBeVisible();
});

test("email and Discord copy actions work without a mail-client link", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.setExtraHTTPHeaders({ "Accept-Language": "id-ID,id;q=0.9" });
  await page.goto("/");
  await expect(page.locator('a[href^="mailto:"]')).toHaveCount(0);

  const copyEmail = page.getByRole("button", { name: "Salin Email" }).first();
  await copyEmail.click();
  await expect(page.getByRole("button", { name: "Tersalin ✓" }).first()).toBeVisible();
  await expect.poll(() => page.evaluate(() => navigator.clipboard.readText())).toBe("aryasep.anggara@gmail.com");

  const copyDiscord = page.getByRole("button", { name: "Salin", exact: true });
  await copyDiscord.click();
  await expect.poll(() => page.evaluate(() => navigator.clipboard.readText())).toBe("aryaseptian.a");
});

test("legacy Kawi demo and API routes retain their response contracts", async ({ page, request }) => {
  const demo = await request.get("/kawi-demo");
  expect(demo.status()).toBe(200);
  expect(demo.headers()["content-type"]).toContain("text/html");
  expect(demo.headers()["content-security-policy"]).toContain("huggingface.co");
  expect(await demo.text()).toContain("Kawi-100M Instruct");

  const apiFallback = await request.post("/api/kawi", {
    data: { messages: [] },
  });
  expect(apiFallback.status()).toBe(503);
  expect(await apiFallback.json()).toMatchObject({
    error: expect.stringContaining("KAWI_API_KEY"),
  });

  await page.goto("/kawi-demo");
  await expect(page).toHaveTitle(/Kawi-100M Instruct/);
});

test("responsive pages do not overflow at mobile, tablet, and desktop widths", async ({ page }) => {
  await page.setExtraHTTPHeaders({ "Accept-Language": "id-ID,id;q=0.9" });
  for (const route of ["/", "/work/kawi-100m", "/work/kawi-corpus", "/en", "/en/work/kawi-100m"]) {
    await page.goto(route);
    for (const width of [375, 768, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      const sizes = await page.evaluate(() => ({
        viewport: document.documentElement.clientWidth,
        content: document.documentElement.scrollWidth,
        offenders: [...document.querySelectorAll("*")]
          .map((element) => {
            const rect = element.getBoundingClientRect();
            return {
              tag: element.tagName,
              id: element.id,
              className: typeof element.className === "string" ? element.className : "",
              right: Math.round(rect.right),
              width: Math.round(rect.width),
            };
          })
          .filter((element) => element.right > document.documentElement.clientWidth + 1)
          .slice(0, 12),
      }));
      expect(
        sizes.content,
        "horizontal overflow on " + route + " at " + width + "px: " + JSON.stringify(sizes.offenders),
      ).toBeLessThanOrEqual(sizes.viewport);
    }
  }
});

test("palette excludes orange and purple and SEO endpoints respond", async ({ page, request }) => {
  await page.setExtraHTTPHeaders({ "Accept-Language": "id-ID,id;q=0.9" });
  await page.goto("/");
  const palette = await page.evaluate(() => {
    const style = getComputedStyle(document.documentElement);
    return [
      style.getPropertyValue("--color-canvas").trim(),
      style.getPropertyValue("--color-ink").trim(),
      style.getPropertyValue("--color-accent").trim(),
      style.getPropertyValue("--color-accent-text").trim(),
    ];
  });
  expect(palette).toEqual(["#09090b", "#fafafa", "#2dd4bf", "#5eead4"]);

  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.status()).toBe(200);
  const sitemapBody = await sitemap.text();
  expect(sitemapBody).toContain("https://aryaseptian.my.id/work/kawi-100m");
  expect(sitemapBody).toContain("https://aryaseptian.my.id/en/work/kawi-corpus");

  const robots = await request.get("/robots.txt");
  expect(robots.status()).toBe(200);
  expect(await robots.text()).toContain("Sitemap: https://aryaseptian.my.id/sitemap.xml");
});
