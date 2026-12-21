import { expect, test } from "@playwright/test";

test("Lenis smoothly navigates focus, work, lab, contact, hero CTA and footer top", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/");
  await page.waitForLoadState("networkidle");
  await expect.poll(() => page.locator("html").getAttribute("data-lenis-ready")).toBe("true");
  const steps = [
    { label: "Fokus", id: "capabilities" },
    { label: "Karya", id: "work" },
    { label: "Lab", id: "lab" },
    { label: "Kontak", id: "contact" },
  ];
  for (const step of steps) {
    await page.locator(".header-nav").getByRole("link", { name: step.label, exact: true }).click();
    await expect
      .poll(
        () =>
          page.evaluate((id) => {
            const target = document.getElementById(id);
            const header = document.querySelector(".site-header");
            return Boolean(
              target &&
                header &&
                (Math.abs(
                  target.getBoundingClientRect().top - header.getBoundingClientRect().height,
                ) < 125 ||
                  (id === "contact" &&
                    target.getBoundingClientRect().top <
                      header.getBoundingClientRect().height + 180)),
            );
          }, step.id),
        { timeout: 5000 },
      )
      .toBe(true);
  }
  await page.goto("/");
  await page.waitForLoadState("networkidle");
  await page.getByRole("link", { name: /Lihat karya/ }).click();
  await expect(page).toHaveURL(/#work$/);
  await expect
    .poll(
      () =>
        page.evaluate(() => {
          const target = document.getElementById("work");
          const header = document.querySelector(".site-header");
          return Boolean(
            target &&
              header &&
              Math.abs(target.getBoundingClientRect().top - header.getBoundingClientRect().height) <
                125,
          );
        }),
      { timeout: 5000 },
    )
    .toBe(true);
  const backToTop = page.locator(".site-footer").getByRole("link", { name: "Kembali ke atas ↑" });
  for (let index = 0; index < 6; index += 1) await page.mouse.wheel(0, 900);
  await expect(backToTop).toBeInViewport();
  await backToTop.click();
  await expect.poll(() => page.evaluate(() => window.scrollY), { timeout: 5000 }).toBeLessThan(10);
});

test("sticky blur and complete Lab active indicator render on both lab detail pages", async ({
  page,
}) => {
  await page.goto("/");
  await page.evaluate(() => window.scrollTo(0, 500));
  await expect
    .poll(() =>
      page.locator(".site-header").evaluate((node) => getComputedStyle(node).backdropFilter),
    )
    .toContain("blur(12px)");
  for (const route of ["/work/kawi-200m", "/work/nolra"]) {
    await page.goto(route);
    const active = page.locator(".header-nav a[aria-current=location]");
    await expect(active).toHaveText("Lab");
    await expect(active.locator(".nav-indicator")).toBeVisible();
    await expect(active.locator(".nav-indicator")).toHaveCSS(
      "background-color",
      "rgb(45, 212, 191)",
    );
  }
});

test("SpotlightCard has actual X and Y 3D rotations on pointer hover", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/");
  const card = page.locator(".spotlight-card").first();
  await card.scrollIntoViewIfNeeded();
  const bounds = await card.boundingBox();
  if (!bounds) throw new Error("Spotlight card not measurable");
  await page.mouse.move(bounds.x + bounds.width * 0.85, bounds.y + bounds.height * 0.2);
  await expect
    .poll(() => card.evaluate((node) => (node as HTMLElement).style.transform))
    .toContain("rotateX(");
  await expect
    .poll(() =>
      card.evaluate((node) => {
        const transform = (node as HTMLElement).style.transform;
        const rotateX = Number(transform.match(/rotateX\((-?[\d.]+)deg\)/)?.[1] ?? 0);
        const rotateY = Number(transform.match(/rotateY\((-?[\d.]+)deg\)/)?.[1] ?? 0);
        return Math.abs(rotateX) > 0.5 && Math.abs(rotateY) > 0.5;
      }),
    )
    .toBe(true);
});

test("Kawi demo replays public outputs offline and does not download model weights automatically", async ({
  page,
}) => {
  const modelRequests: string[] = [];
  page.on("request", (request) => {
    if (
      /cdn\.jsdelivr\.net\/npm\/@huggingface\/transformers|huggingface\.co\/KawiLM\//i.test(
        request.url(),
      )
    )
      modelRequests.push(request.url());
  });
  page.route("**/api/kawi", (route) =>
    route.fulfill({
      status: 503,
      contentType: "application/json",
      body: JSON.stringify({ error: "Inference unavailable" }),
    }),
  );
  await page.goto("/kawi-demo");
  await expect(page).toHaveTitle(/Kawi-100M Instruct/);
  await expect(page.locator("body")).not.toContainText("</>");
  await expect(page.getByRole("button", { name: "Instruct" })).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  await expect(page.locator(".starter")).toHaveCount(4);
  await page.locator("#instruct-prompt").fill("Apa output program ini dan kenapa?");
  await page.getByRole("button", { name: "KIRIM" }).click();
  await expect(page.getByText("Offline Replay · Output Asli Kawi-100M").first()).toBeVisible();
  await expect(page.locator(".message-body").last()).not.toContainText("\\n");
  await expect(page.locator(".replay-note")).toContainText("bukan inferensi langsung");
  await page.getByRole("button", { name: "Base" }).click();
  await expect(page.locator("#base-panel")).toBeVisible();
  await page.locator("#base-prefix").fill("def remove_Occ(string):");
  await page.getByRole("button", { name: "LANJUTKAN" }).click();
  await expect(page.locator("#base-completion")).toContainText("def remove_Occ");
  await expect(page.locator("#base-status")).toContainText("Offline Replay");
  await page.getByRole("button", { name: "Settings" }).click();
  await expect(page.locator("#settings-dialog")).toBeVisible();
  await expect(page.getByRole("button", { name: /Jalankan model lokal di browser/ })).toBeVisible();
  expect(modelRequests).toEqual([]);
});

test("Kawi demo is free of mobile/tablet overflow and page runtime errors", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  page.route("**/api/kawi", (route) => route.fulfill({ status: 503, body: "{}" }));
  await page.goto("/kawi-demo");
  for (const width of [375, 768, 1280, 1440]) {
    await page.setViewportSize({ width, height: width === 375 ? 812 : width === 768 ? 1024 : 900 });
    const size = await page.evaluate(() => ({
      viewport: document.documentElement.clientWidth,
      document: document.documentElement.scrollWidth,
      body: document.body.scrollWidth,
    }));
    expect(size.document, `document overflow at ${width}`).toBeLessThanOrEqual(size.viewport);
    expect(size.body, `body overflow at ${width}`).toBeLessThanOrEqual(size.viewport);
  }
  expect(errors).toEqual([]);
});

test("main portfolio stays overflow-free and produces no browser runtime errors at target viewports", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  await page.goto("/");
  await page.waitForLoadState("networkidle");
  for (const width of [375, 768, 1280, 1440]) {
    await page.setViewportSize({ width, height: width === 375 ? 812 : width === 768 ? 1024 : 900 });
    const size = await page.evaluate(() => ({
      viewport: document.documentElement.clientWidth,
      document: document.documentElement.scrollWidth,
      body: document.body.scrollWidth,
    }));
    expect(size.document, `document overflow at ${width}`).toBeLessThanOrEqual(size.viewport);
    expect(size.body, `body overflow at ${width}`).toBeLessThanOrEqual(size.viewport);
  }
  expect(errors).toEqual([]);
});

test("Kawi API rejects unsupported methods and cross-origin browser requests", async ({ page }) => {
  await page.goto("/");
  const endpoint = new URL("/api/kawi", page.url()).toString();
  const getResponse = await page.request.get(endpoint);
  expect(getResponse.status()).toBe(405);
  expect(getResponse.headers()).toMatchObject({ allow: "POST" });
  const crossOriginResponse = await page.request.post(endpoint, {
    headers: { origin: "https://attacker.example" },
    data: { mode: "base", prompt: "print(1)" },
  });
  expect(crossOriginResponse.status()).toBe(403);
});
