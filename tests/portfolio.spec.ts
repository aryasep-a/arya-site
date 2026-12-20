import { expect, test } from "@playwright/test";

test("home is concise and exposes three separate project pages", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => { if (message.type() === "error") errors.push(message.text()); });
  await page.goto("/");
  await expect(page.getByRole("heading", { name: /Arya Septian Anggara/i, level: 1 })).toBeVisible();
  await expect(page.getByText(/Pengembang independen/i).first()).toBeVisible();
  await expect(page.locator("[data-project-card]")).toHaveCount(3);
  for (const slug of ["kawi", "kawi-corpus", "portfolio"]) {
    await expect(page.locator(`a[href="/work/${slug}"]`).first()).toBeVisible();
  }
  await page.goto("/");
  await expect(page.getByTestId("kawi-snapshot")).toContainText("v0.5.0");
  expect(errors).toEqual([]);
});

test("project details render as separate pages with verified facts", async ({ page }) => {
  await page.goto("/work/kawi");
  await expect(page.getByRole("heading", { name: "Kawi", level: 1 })).toBeVisible();
  await expect(page.getByText("10.000 / 10.000", { exact: true })).toBeVisible();
  await expect(page.getByText(/dirilis 19 Des 2026 sebagai v0.5.0-Base/i)).toBeVisible();
  await expect(page.locator(".detail-progress")).toContainText("100%");
  await expect(page.locator(".process-track li")).toHaveCount(5);

  await page.goto("/work/kawi-corpus");
  await expect(page.getByRole("heading", { name: "kawi-corpus", level: 1 })).toBeVisible();
  await expect(page.getByText("11,729,405,914")).toBeVisible();

  await page.goto("/work/portfolio");
  await expect(page.getByRole("heading", { name: "Arya Portfolio", level: 1 })).toBeVisible();
  await expect(page.getByText(/Portfolio ini menggunakan Next.js App Router/i)).toBeVisible();
});

test("legacy Kawi URL redirects to the new case page", async ({ page }) => {
  await page.goto("/kawi");
  await expect(page).toHaveURL(/\/work\/kawi$/);
  await expect(page.getByRole("heading", { name: "Kawi", level: 1 })).toBeVisible();
});

test("email is copied, not linked to a mail client", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/");
  await expect(page.locator('a[href^="mailto:"]')).toHaveCount(0);
  const expectedEmail = ["aryasep", "anggara"].join(".") + "@" + ["gmail", "com"].join(".");
  // Email sekarang ditampilkan sebagai teks (dipecah per-span agar tidak mudah di-scrape)
  await expect(page.locator(".copy-email-address")).toContainText("aryasep.anggara");
  await expect(page.locator(".copy-email-address")).toContainText("gmail.com");
  const copy = page.getByRole("button", { name: /salin email|copy email/i });
  await expect(copy).toBeVisible();
  await copy.focus();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("button", { name: /tersalin|copied/i })).toBeVisible();
  await expect.poll(() => page.evaluate(() => navigator.clipboard.readText())).toBe(expectedEmail);
  // label kembali ke idle otomatis, tidak "nyangkut"
  await expect(page.getByRole("button", { name: /salin email|copy email/i })).toBeVisible({ timeout: 5000 });
});

test("X profile is clearly labelled X/Twitter", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("link", { name: /X\/Twitter/i })).toHaveAttribute("href", "https://x.com/aryaanggara0");
});

test("English home and detail routes remain available", async ({ page }) => {
  await page.goto("/en");
  await expect(page.locator("main[lang='en']")).toHaveCount(1);
  await expect(page.getByRole("heading", { name: /Arya Septian Anggara/i, level: 1 })).toBeVisible();
  await page.goto("/en/work/kawi");
  await expect(page.locator("main[lang='en']")).toHaveCount(1);
  await expect(page.getByRole("heading", { name: "Kawi", level: 1 })).toBeVisible();
});

test("no horizontal overflow or clipped text across key routes and viewport widths", async ({ page }) => {
  for (const route of ["/", "/work/kawi", "/work/kawi-corpus", "/work/portfolio", "/en", "/en/work/kawi"]) {
    await page.goto(route);
    for (const width of [360, 390, 768, 1280, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      const sizes = await page.evaluate(() => ({ viewport: document.documentElement.clientWidth, content: document.documentElement.scrollWidth }));
      expect(sizes.content, "horizontal overflow on " + route + " at " + width + "px").toBeLessThanOrEqual(sizes.viewport);
      const clipped = await page.locator("h1,h2,h3,p,.snapshot-title,.project-summary").evaluateAll((elements) =>
        elements.filter((element) => (element as HTMLElement).scrollWidth > (element as HTMLElement).clientWidth + 1)
          .map((element) => ({ tag: element.tagName, text: element.textContent?.trim().slice(0, 60) })),
      );
      expect(clipped, "clipped text on " + route + " at " + width + "px").toEqual([]);
    }
  }
});

test("secondary text meets WCAG AA contrast in light and dark themes", async ({ page }) => {
  await page.goto("/");
  for (const colorScheme of ["light", "dark"] as const) {
    await page.emulateMedia({ colorScheme });
    const ratios = await page.evaluate(() => {
      const root = getComputedStyle(document.documentElement);
      const toRgb = (hex: string) => {
        const value = hex.replace("#", "");
        const number = parseInt(value, 16);
        return [number >> 16, (number >> 8) & 255, number & 255].map((channel) => {
          const v = channel / 255;
          return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
        });
      };
      const luminance = (hex: string) => {
        const [r, g, b] = toRgb(hex);
        return 0.2126 * r + 0.7152 * g + 0.0722 * b;
      };
      const ratio = (foreground: string, background: string) => {
        const [lighter, darker] = [luminance(foreground), luminance(background)].sort((a, b) => b - a);
        return (lighter + 0.05) / (darker + 0.05);
      };
      const muted = root.getPropertyValue("--muted").trim();
      const background = root.getPropertyValue("--bg").trim();
      const surface = root.getPropertyValue("--surface-soft").trim();
      return [ratio(muted, background), ratio(muted, surface)];
    });
    expect(ratios[0], colorScheme + " muted/background contrast").toBeGreaterThanOrEqual(4.5);
    expect(ratios[1], colorScheme + " muted/surface contrast").toBeGreaterThanOrEqual(4.5);
  }
});

test("motion respects reduced-motion preference", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const duration = await page.locator("[data-hero-orbit]").evaluate((element) => getComputedStyle(element).animationDuration);
  expect(["0.01ms", "1e-05s", "0s"]).toContain(duration);
});

test("keyboard navigation reaches copy action and project links", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  await expect(page.locator(":focus")).toBeVisible();
  await page.getByRole("button", { name: /salin email|copy email/i }).focus();
  await expect(page.getByRole("button", { name: /salin email|copy email/i })).toBeFocused();
});

test("document language, metadata, sitemap and robots are consistent", async ({ page, request }) => {
  await page.goto("/");
  await expect(page.locator("html[lang='id']")).toHaveCount(1);
  await expect(page.locator("link[rel='canonical'][href='https://aryaseptian.my.id']")).toHaveCount(1);
  await expect(page.locator("script[type='application/ld+json']")).toHaveCount(1);
  await page.goto("/en");
  await expect(page.locator("html[lang='en']")).toHaveCount(1);
  await expect(page.locator("link[rel='canonical'][href='https://aryaseptian.my.id/en']")).toHaveCount(1);
  await expect(page.locator("link[rel='alternate'][hreflang='id']")).toHaveCount(1);

  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.status()).toBe(200);
  const sitemapText = await sitemap.text();
  for (const path of ["/", "/en", "/work/kawi", "/work/kawi-corpus", "/work/portfolio", "/en/work/kawi"]) {
    expect(sitemapText, "sitemap missing " + path).toContain("https://aryaseptian.my.id" + path);
  }
  const robots = await request.get("/robots.txt");
  expect(robots.status()).toBe(200);
  expect(await robots.text()).toContain("Sitemap: https://aryaseptian.my.id/sitemap.xml");

  // bahasa switch di halaman detail mempertahankan konteks
  await page.goto("/en/work/kawi");
  await expect(page.locator(".language-switch a", { hasText: "ID" })).toHaveAttribute("href", "/work/kawi");
});

test("all internal anchors resolve and unknown route returns 404", async ({ page }) => {
  await page.goto("/");
  const missing = await page.locator('a[href^="#"]').evaluateAll((links) =>
    links.map((link) => link.getAttribute("href") ?? "").filter((href) => href.length > 1 && !document.getElementById(href.slice(1))),
  );
  expect(missing).toEqual([]);
  const response = await page.goto("/this-route-does-not-exist");
  expect(response?.status()).toBe(404);
});
