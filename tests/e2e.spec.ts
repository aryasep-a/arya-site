import { mkdir } from "node:fs/promises";
import { expect, test } from "@playwright/test";

test("homepage content, brand and one-language navigation", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("lang", "id");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Bikin web &");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("AI dari nol.");
  await expect(page.getByRole("link", { name: /Coba Live Demo Kawi/i })).toHaveAttribute(
    "href",
    "/kawi-demo",
  );
  for (const name of ["Kawi-100M", "kawi-corpus", "Nolra", "Kawi-200M"])
    await expect(page.getByText(name, { exact: true }).first()).toBeVisible();
  await expect(page.locator(".brand")).toHaveText("arya.");
  await expect(page.locator(".brand-mark,.language-toggle")).toHaveCount(0);
  await expect(page.locator(".hero img")).toHaveCount(0);
  await expect(page.locator("[data-hero-field]")).toBeVisible();
  await expect(page.locator(".hero-visual")).toHaveCount(0);
  await expect(page.locator(".hero-field")).toHaveCSS("position", "absolute");
  await expect(page.locator("#capabilities .section-kicker")).toContainText("FOKUS");
  await expect(page.getByText("Website portofolio bilingual")).toHaveCount(0);
  await expect(page.locator('a[href^="/en"]')).toHaveCount(0);
  await expect(page.locator("#contact h2")).toHaveText("Mari ngobrol.");
  await expect(page.locator(".social-link > svg:first-child")).toHaveCount(5);
  await expect(page.locator(".capability-icon svg")).toHaveCount(4);
});

test("desktop hero canvas animates and responds to pointer hover", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const canvas = page.locator("[data-hero-field]");
  await expect(canvas).toBeVisible();
  const initialFrame = await canvas.evaluate((element) =>
    (element as HTMLCanvasElement).toDataURL(),
  );
  await page.waitForTimeout(120);
  const nextFrame = await canvas.evaluate((element) => (element as HTMLCanvasElement).toDataURL());
  expect(nextFrame).not.toBe(initialFrame);

  const bounds = await canvas.boundingBox();
  if (!bounds) throw new Error("Hero canvas is not visible");
  const point = { x: bounds.width * 0.83, y: bounds.height * 0.61 };
  const readPixel = () =>
    canvas.evaluate((element, position) => {
      const node = element as HTMLCanvasElement;
      const context = node.getContext("2d");
      if (!context) throw new Error("Hero canvas context is unavailable");
      const ratio = node.width / node.clientWidth;
      return Array.from(
        context.getImageData(Math.floor(position.x * ratio), Math.floor(position.y * ratio), 1, 1)
          .data,
      );
    }, point);
  const beforeHover = await readPixel();
  await page.mouse.move(bounds.x + point.x, bounds.y + point.y);
  await page.waitForTimeout(80);
  const afterHover = await readPixel();
  expect(afterHover[3]).toBeGreaterThan(beforeHover[3]);
});

test("spotlight cards keep the border beam, 3D depth, and reduced-motion fallback", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const sectionRule = page.locator("#work").evaluate((element) => {
    const style = getComputedStyle(element, "::before");
    return { display: style.display, content: style.content, transform: style.transform };
  });
  await expect
    .poll(() => sectionRule)
    .toMatchObject({ display: "block", content: '""', transform: "matrix(1, 0, 0, 1, 0, 0)" });

  const card = page.locator("#work [data-spotlight]").first();
  await card.scrollIntoViewIfNeeded();
  const box = await card.boundingBox();
  if (!box) throw new Error("Bento spotlight card is not visible");
  await page.mouse.move(box.x + box.width * 0.82, box.y + box.height * 0.2);
  await expect(card).toHaveAttribute("data-spotlight-active", "true");
  await expect
    .poll(() =>
      card.evaluate((element) => {
        const style = getComputedStyle(element);
        const beam = getComputedStyle(element, "::after");
        const title = element.querySelector(".card-title");
        if (!title) throw new Error("Spotlight card title is missing");
        const depth = getComputedStyle(title);
        return {
          overflow: style.overflow,
          hasTransformTransition: style.transitionProperty
            .split(",")
            .some((property) => property.trim() === "transform"),
          transform: style.transform,
          depth: new DOMMatrixReadOnly(depth.transform).m43,
          beamAnimation: beam.animationName,
          beamGradient: beam.backgroundImage,
        };
      }),
    )
    .toMatchObject({
      overflow: "visible",
      hasTransformTransition: false,
      beamAnimation: "border-beam",
    });
  const motionState = await card.evaluate((element) => {
    const style = getComputedStyle(element);
    const beam = getComputedStyle(element, "::after");
    const title = element.querySelector(".card-title");
    if (!title) throw new Error("Spotlight card title is missing");
    const depth = getComputedStyle(title);
    return {
      transform: style.transform,
      depth: new DOMMatrixReadOnly(depth.transform).m43,
      beamGradient: beam.backgroundImage,
    };
  });
  expect(motionState.transform).toContain("matrix3d");
  expect(motionState.depth).toBeGreaterThan(10);
  expect(motionState.beamGradient).toContain("conic-gradient");

  const labCard = page.locator("#lab [data-spotlight]").first();
  await labCard.scrollIntoViewIfNeeded();
  const labBox = await labCard.boundingBox();
  if (!labBox) throw new Error("Lab spotlight card is not visible");
  await page.mouse.move(labBox.x + labBox.width * 0.8, labBox.y + labBox.height * 0.22);
  await expect(labCard).toHaveAttribute("data-spotlight-active", "true");
  await expect
    .poll(() =>
      labCard.evaluate((element) => ({
        transform: getComputedStyle(element).transform,
        beam: getComputedStyle(element, "::after").animationName,
      })),
    )
    .toMatchObject({ beam: "border-beam" });

  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.reload();
  const reducedCard = page.locator("#work [data-spotlight]").first();
  await reducedCard.hover();
  await expect
    .poll(() =>
      reducedCard.evaluate((element) => ({
        transform: getComputedStyle(element).transform,
        animation: getComputedStyle(element, "::after").animationName,
      })),
    )
    .toEqual({ transform: "none", animation: "none" });
});

test("mobile drawer opens, closes by Escape, and closes after link selection", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/");
  await page.waitForLoadState("networkidle");
  await page.getByRole("button", { name: "Buka navigasi" }).click();
  await expect(page.getByRole("navigation", { name: "Navigasi mobile" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Tutup navigasi" })).toHaveAttribute(
    "aria-expanded",
    "true",
  );
  await expect(page.locator("body")).toHaveCSS("overflow", "hidden");
  await page.keyboard.press("Escape");
  await expect(page.getByRole("navigation", { name: "Navigasi mobile" })).toHaveCount(0);
  await page.getByRole("button", { name: "Buka navigasi" }).click();
  await page
    .getByRole("navigation", { name: "Navigasi mobile" })
    .getByRole("link", { name: "Fokus" })
    .click();
  await expect(page).toHaveURL(/#capabilities$/);
  await expect(page.getByRole("navigation", { name: "Navigasi mobile" })).toHaveCount(0);
});

test("project pages have consistent Indonesian breadcrumbs and balanced metric layouts", async ({
  page,
}) => {
  await page.goto("/work/kawi-100m");
  await expect(page.getByRole("heading", { name: "Kawi-100M", level: 1 })).toBeVisible();
  await expect(page.locator(".detail-metric")).toHaveCount(6);
  expect(
    await page
      .locator(".project-kawi-100m .detail-metric:nth-child(4)")
      .evaluate((el) => getComputedStyle(el).borderLeftWidth),
  ).toBe("0px");
  await expect(page.locator(".detail-back")).toHaveText("← Kembali ke karya pilihan");
  await expect(page.locator(".section-kicker")).toContainText("KARYA PILIHAN");
  await expect(page.getByText("2,3052", { exact: true }).first()).toBeVisible();
  await expect(page.locator(".detail-metric").filter({ hasText: "Final bpb" })).toContainText(
    "0,8564",
  );
  await expect(page.locator(".detail-metric").filter({ hasText: "Unduhan HF" })).toContainText(
    "181",
  );
  await page.goto("/work/kawi-corpus");
  await expect(page.locator(".detail-metric")).toHaveCount(4);
  await expect(
    page.locator(".detail-metric").filter({ hasText: "TRAIN + VALIDATION" }),
  ).toHaveCount(1);
  await expect(page.locator(".detail-metric").filter({ hasText: "Bagian" })).toContainText("12");
  await expect(page.getByText(/11\.729\.405\.914/).first()).toBeVisible();
  for (const route of ["/work/kawi-200m", "/work/nolra"]) {
    await page.goto(route);
    await expect(page.locator(".detail-back")).toHaveText("← Kembali ke Lab");
    await expect(page.locator(".header-nav a[aria-current=location]")).toHaveText("Lab");
    expect(
      await page
        .locator(".detail-metrics")
        .evaluate((el) => getComputedStyle(el).gridTemplateColumns.split(" ").length),
    ).toBe(2);
  }
  await page.goto("/work/nolra");
  await expect(page.locator(".detail-metric").filter({ hasText: "RAW TOKEN TARGET" })).toHaveCount(
    1,
  );
  await expect(page.getByText("50B target", { exact: true })).toHaveCount(0);
});

test("email copy works and Discord is a direct link with configurable user ID", async ({
  page,
  context,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/");
  const copyButton = page.locator(".contact-email").getByRole("button", { name: /Salin/ });
  await expect(copyButton).toHaveAttribute("data-hydrated", "true");
  await copyButton.click();
  await expect
    .poll(() => page.evaluate(() => navigator.clipboard.readText()))
    .toBe("aryasep.anggara@gmail.com");
  const discord = page.locator("a[data-discord-link]");
  await expect(discord).toBeVisible();
  const expectedDiscordUserId = process.env.DISCORD_USER_ID;
  await expect(discord).toHaveAttribute(
    "href",
    expectedDiscordUserId
      ? `https://discord.com/users/${expectedDiscordUserId}`
      : /^https:\/\/discord\.com\/users\/\d+$/,
  );
  await expect(discord).toHaveAttribute("target", "_blank");
  await expect(discord).toHaveAttribute("rel", "noopener noreferrer");
});

test("Kawi demo preserves dark response and uses Syne, Inter, and JetBrains Mono", async ({
  page,
  request,
}) => {
  const response = await request.get("/kawi-demo");
  expect(response.status()).toBe(200);
  expect(response.headers()["content-type"]).toContain("text/html");
  expect(response.headers()["content-security-policy"]).toContain("huggingface.co");
  const html = await response.text();
  expect(html).toContain("Kawi-100M Instruct");
  expect(html).toContain("--paper:#09090b");
  expect(html).toContain("--surface:#141417");
  expect(html).toContain("--line:#27272a");
  expect(html).toContain("--teal:#2dd4bf");
  expect(html).toContain("family=Syne");
  expect(html).toContain("family=Inter");
  expect(html).toContain("family=JetBrains+Mono");
  expect(html).toContain('data-set-mode="instruct"');
  expect(html).toContain('data-set-mode="base"');
  expect(html).toContain("Offline Replay · Output Asli Kawi-100M");
  expect(html).not.toContain("</>");
  expect(html).not.toContain("Newsreader");
  expect(html).not.toContain("Georgia, serif");
  await page.goto("/kawi-demo");
  await expect(page).toHaveTitle(/Kawi-100M Instruct/);
});

test("removed English routes return the custom dark Indonesian 404", async ({ page, request }) => {
  for (const route of ["/en", "/en/work/kawi-100m", "/en/en?lang=en"])
    expect((await request.get(route)).status()).toBe(404);
  const response = await page.goto("/en");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Halaman tidak ditemukan.");
  await expect(page.locator("html")).toHaveAttribute("lang", "id");
  await expect(page.locator("body")).toHaveCSS("background-color", "rgb(9, 9, 11)");
});

test("public routes have no horizontal overflow at every required viewport", async ({ page }) => {
  for (const route of [
    "/",
    "/work/kawi-100m",
    "/work/kawi-corpus",
    "/work/kawi-200m",
    "/work/nolra",
    "/kawi-demo",
  ]) {
    await page.goto(route);
    for (const [width, height] of [
      [375, 812],
      [768, 1024],
      [1280, 900],
      [1440, 900],
    ]) {
      await page.setViewportSize({ width, height });
      const dimensions = await page.evaluate(() => {
        const overflowNodes = Array.from(
          document.querySelectorAll<HTMLElement>("#home, main section, .project-detail"),
        )
          .filter((element) => element.scrollWidth > element.clientWidth)
          .map((element) => ({
            selector: element.id || element.className,
            scrollWidth: element.scrollWidth,
            clientWidth: element.clientWidth,
          }));
        return {
          viewport: document.documentElement.clientWidth,
          documentScroll: document.documentElement.scrollWidth,
          overflowNodes,
        };
      });
      expect(
        dimensions.documentScroll,
        `document overflow on ${route} at ${width}px`,
      ).toBeLessThanOrEqual(dimensions.viewport);
      expect(
        dimensions.overflowNodes,
        `internal section overflow on ${route} at ${width}px`,
      ).toEqual([]);
    }
  }
});

test("hero heading, summary and CTA remain in view on phone and desktop", async ({ page }) => {
  for (const [width, height] of [
    [375, 812],
    [1280, 900],
    [1440, 900],
  ]) {
    await page.setViewportSize({ width, height });
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toBeInViewport();
    await expect(page.locator(".hero-deck")).toBeInViewport();
    await expect(page.locator(".hero-actions")).toBeInViewport();
    expect(
      await page.locator(".hero-title").evaluate((el) => getComputedStyle(el).overflowWrap),
    ).not.toBe("anywhere");
  }
});

test("transitions and animation systems create no browser runtime errors", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  await page.goto("/");
  await page.waitForLoadState("networkidle");
  await expect(page.locator("[data-metric-hydrated=true]").first()).toBeVisible();
  await page.locator('a[href="/work/kawi-100m"]').click();
  await expect(page).toHaveURL(/\/work\/kawi-100m$/);
  await page.waitForLoadState("networkidle");
  await expect(page.locator("[data-metric-hydrated=true]").first()).toBeVisible();
  await page.goto("/");
  await page.waitForLoadState("networkidle");
  await page.locator('a[href="/kawi-demo"]').first().click();
  await expect(page).toHaveURL(/\/kawi-demo$/);
  expect(errors).toEqual([]);
});

test("capture final screenshots for the preview artifact", async ({ page }) => {
  await mkdir("artifacts/screenshots", { recursive: true });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize({ width: 1280, height: 937 });
  await page.goto("/");
  await page.waitForLoadState("networkidle");
  await page.screenshot({ path: "artifacts/screenshots/desktop-hero.png" });
  await page.screenshot({
    path: "artifacts/screenshots/desktop-work-lab-contact.png",
    fullPage: true,
  });
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/");
  await page.waitForLoadState("networkidle");
  await page.screenshot({ path: "artifacts/screenshots/mobile-375-closed.png" });
  await page.getByRole("button", { name: "Buka navigasi" }).click();
  await expect(page.getByRole("navigation", { name: "Navigasi mobile" })).toBeVisible();
  await page.screenshot({ path: "artifacts/screenshots/mobile-375-open.png" });
});

test("homepage and project expose canonical Open Graph and structured metadata", async ({
  page,
  request,
}) => {
  await page.goto("/");
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    "href",
    "https://aryaseptian.my.id/",
  );
  await expect(page.locator('meta[property="og:url"]')).toHaveAttribute(
    "content",
    "https://aryaseptian.my.id/",
  );
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
    "content",
    "https://aryaseptian.my.id/og.svg",
  );
  await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute(
    "content",
    "summary_large_image",
  );
  const person = await page.locator('script[type="application/ld+json"]').textContent();
  expect(JSON.parse(person ?? "{}")).toMatchObject({
    "@type": "Person",
    name: "Arya Septian Anggara",
  });
  const og = await request.get("/og.svg");
  expect(og.status()).toBe(200);
  expect(await og.text()).toContain('width="1200"');
  await page.goto("/work/kawi-100m");
  const sourceCode = await page.locator('script[type="application/ld+json"]').textContent();
  expect(JSON.parse(sourceCode ?? "{}")).toMatchObject({
    "@type": "SoftwareSourceCode",
    name: "Kawi-100M",
  });
});
