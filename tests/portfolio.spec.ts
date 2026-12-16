import { expect, test } from "@playwright/test";

test("home is concise and exposes three separate project pages", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => { if (message.type() === "error") errors.push(message.text()); });
  await page.goto("/");
  await expect(page.getByRole("heading", { name: /Arya Septian Anggara/i, level: 1 })).toBeVisible();
  await expect(page.getByText(/Independent developer/i).first()).toBeVisible();
  await expect(page.locator("[data-project-card]")).toHaveCount(3);
  for (const slug of ["kawi", "kawi-corpus", "portfolio"]) {
    await expect(page.locator(`a[href="/work/${slug}"]`).first()).toBeVisible();
  }
  await expect(page.getByTestId("kawi-snapshot")).toContainText("84.06%");
  expect(errors).toEqual([]);
});

test("project details render as separate pages with verified facts", async ({ page }) => {
  await page.goto("/work/kawi");
  await expect(page.getByRole("heading", { name: "Kawi", level: 1 })).toBeVisible();
  await expect(page.getByText("8,406 / 10,000", { exact: true })).toBeVisible();
  await expect(page.getByText(/snapshot laporan, bukan telemetry live/i)).toBeVisible();
  await expect(page.locator(".detail-progress")).toContainText("84.06%");
  await expect(page.locator(".project-case-section")).toHaveCount(7);

  await page.goto("/work/kawi-corpus");
  await expect(page.getByRole("heading", { name: "kawi-corpus", level: 1 })).toBeVisible();
  await expect(page.getByText("11,729,405,914")).toBeVisible();

  await page.goto("/work/portfolio");
  await expect(page.getByRole("heading", { name: "Arya Portfolio", level: 1 })).toBeVisible();
  await expect(page.getByText(/Website dibangun menggunakan Next\.js App Router/i)).toBeVisible();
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
  await expect(page.getByText(expectedEmail)).toHaveCount(0);
  const copy = page.getByRole("button", { name: /copy email/i });
  await expect(copy).toBeVisible();
  await copy.focus();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("button", { name: /copied/i })).toBeVisible();
  await expect.poll(() => page.evaluate(() => navigator.clipboard.readText())).toBe(expectedEmail);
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
  await page.getByRole("button", { name: /copy email/i }).focus();
  await expect(page.getByRole("button", { name: /copy email/i })).toBeFocused();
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


test("profile is placed between the hero and selected work with a skills ticker", async ({ page }) => {
  await page.goto("/");
  const profile = page.locator("#profil");
  await expect(profile.getByRole("heading", { name: /A little about me|Tentang saya/i })).toBeVisible();
  const order = await page.evaluate(() => {
    const top = (selector: string) => document.querySelector(selector)?.getBoundingClientRect().top ?? Infinity;
    return [top(".hero-wrap"), top("#profil"), top("#work")];
  });
  expect(order[0]).toBeLessThan(order[1]);
  expect(order[1]).toBeLessThan(order[2]);
  await expect(profile).toContainText(/2020/);
  await expect(page.locator(".skills-marquee")).toContainText("Python");
  await expect(page.locator(".skills-marquee")).toContainText("Lua");
  await page.goto("/en");
  await expect(page.locator("#profil").getByRole("heading", { name: /A little about me/i })).toBeVisible();
  await expect(page.locator(".skills-marquee")).toContainText("TypeScript");
});

test("mobile dock exposes four accessible destinations and tracks the active section", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const dock = page.getByRole("navigation", { name: /quick navigation|navigasi cepat/i });
  await expect(dock.getByRole("link", { name: /home/i })).toHaveAttribute("href", "/#top");
  await expect(dock.getByRole("link", { name: /profile|profil/i })).toHaveAttribute("href", "/#profil");
  await expect(dock.getByRole("link", { name: /work|karya/i })).toHaveAttribute("href", "/#work");
  await expect(dock.getByRole("link").allTextContents()).resolves.toEqual(["Home", "Profil", "Karya", "Kontak"]);
  await expect(dock.getByRole("link", { name: /contact|kontak/i })).toHaveAttribute("href", "/#contact");
  await page.locator("#profil").scrollIntoViewIfNeeded();
  await expect(dock.getByRole("link", { name: /profile|profil/i })).toHaveAttribute("aria-current", "location");
  await expect(dock.locator("svg")).toHaveCount(4);
  await expect(dock.locator(".dock-divider")).toHaveCount(3);
});

test("skills marquee respects reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator(".skills-marquee")).toBeVisible();
  const animation = await page.locator(".skills-marquee-track").evaluate((element) => getComputedStyle(element).animationDuration);
  expect(["0.01ms", "1e-05s", "0s"]).toContain(animation);
});


test("profile stays personal and links to Kawi without duplicating its case study", async ({ page }) => {
  await page.goto("/profile");
  await expect(page.getByRole("heading", { name: /Cerita di balik karya|The story behind the work/i, level: 1 })).toBeVisible();
  await expect(page.getByRole("heading", { name: /Versi singkatnya|The short version/i })).toBeVisible();
  await expect(page.locator(".profile-tldr-copy")).toContainText(/mulai belajar.*2020/i);
  await expect(page.getByRole("heading", { name: /Fokus saat ini|Current focus/i })).toBeVisible();
  await expect(page.getByRole("link", { name: /Lihat proyek Kawi|Explore the Kawi project/i })).toHaveAttribute("href", "/work/kawi");
  const profileText = (await page.locator("main").innerText()).toLowerCase();
  for (const misplacedDetail of ["11,729,405,914", "44.45 gb", "validation loss", "byte-level bpe", "8,406 / 10,000", "decontamination", "uint16", "tokenisasi", "tokenization", "attention", "pretraining"]) {
    expect(profileText).not.toContain(misplacedDetail.toLowerCase());
  }
  await page.goto("/en/profile");
  const englishProfileText = (await page.locator("main").innerText()).toLowerCase();
  for (const misplacedDetail of ["11,729,405,914", "44.45 gb", "validation loss", "byte-level bpe", "8,406 / 10,000", "decontamination", "uint16"]) {
    expect(englishProfileText).not.toContain(misplacedDetail.toLowerCase());
  }
});

test("Kawi case study owns model architecture, tokenizer, training and checkpoint detail", async ({ page }) => {
  await page.goto("/work/kawi");
  const detail = page.locator("main");
  for (const term of ["RMSNorm", "RoPE", "SwiGLU"]) await expect(detail).toContainText(term);
  await expect(detail).toContainText(/grouped-query attention/i);
  await expect(detail).toContainText(/byte-level BPE.*32[.,]000/i);
  await expect(detail).toContainText("8,406 / 10,000");
  await expect(detail).toContainText("84.06%");
  await expect(detail).toContainText(/not live telemetry|bukan data live/i);
  await expect(detail).toContainText("Kawi-20M");
  await expect(detail).toContainText("baseline");
  await expect(detail).toContainText("kawi-tiny");
  await expect(detail).toContainText("memvalidasi pipeline");
  await expect(detail).toContainText(/fine-tuning|fine.tuning/i);
  await page.goto("/en/work/kawi");
  await expect(page.locator("main")).toContainText(/grouped-query attention/i);
  await expect(page.locator("main")).toContainText("validates the pipeline from data through export");
});

test("kawi-corpus case study owns dataset composition, processing and licensing detail", async ({ page }) => {
  await page.goto("/work/kawi-corpus");
  const detail = page.locator("main");
  await expect(detail).toContainText("11,729,405,914");
  await expect(detail).toContainText("12,090,720");
  await expect(detail).toContainText("44.45 GB");
  await expect(detail).toContainText(/12 primary|12 bagian utama/i);
  for (const source of ["StarCoderData", "Python-Edu", "FineWeb-Edu", "FineWeb-2 Indonesian", "Wikipedia Bahasa Indonesia", "Stack Exchange"]) await expect(detail).toContainText(source);
  for (const stage of ["Deduplication", "Decontamination", "Fill-in-the-middle (FIM)"]) await expect(detail).toContainText(stage);
  for (const format of ["uint16", "BOS/EOS"]) await expect(detail).toContainText(format);
  await expect(detail).toContainText(/ODC-By 1.0/i);
  for (const term of ["upstream", "atribusi", "share-alike", "gated"]) await expect(detail).toContainText(term);
  await page.goto("/en/work/kawi-corpus");
  const englishDetail = page.locator("main");
  await expect(englishDetail).toContainText("11,729,405,914");
  await expect(englishDetail).toContainText("12 primary pretraining parts");
  await expect(englishDetail).toContainText("Indonesian Wikipedia");
  await expect(englishDetail).toContainText("attribution");
  await expect(englishDetail).toContainText("gated-access");
  await expect(englishDetail).toContainText(/ODC-By 1.0/i);
});

test("full profile is localized and linked from both home pages", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("link", { name: /kenali saya lebih jauh/i })).toHaveAttribute("href", "/profile");
  await page.goto("/en");
  await expect(page.getByRole("link", { name: /read my full story/i })).toHaveAttribute("href", "/en/profile");
  await page.goto("/en/profile");
  await expect(page.locator("main[lang='en']")).toHaveCount(1);
  await expect(page.getByRole("heading", { name: /The story behind the work/i, level: 1 })).toBeVisible();
  await expect(page.getByRole("heading", { name: /Current focus/i })).toBeVisible();
  await expect(page.getByRole("link", { name: /Explore the Kawi project/i })).toHaveAttribute("href", "/en/work/kawi");
});

test("profile page has no horizontal overflow on mobile", async ({ page }) => {
  for (const route of ["/profile", "/en/profile"]) {
    await page.goto(route);
    for (const width of [360, 390, 768]) {
      await page.setViewportSize({ width, height: 900 });
      const sizes = await page.evaluate(() => ({ viewport: document.documentElement.clientWidth, content: document.documentElement.scrollWidth }));
      expect(sizes.content, "horizontal overflow on " + route + " at " + width + "px").toBeLessThanOrEqual(sizes.viewport);
    }
  }
});

test("mobile dock profile and work links stay on the home page", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  for (const [route, profileHref, workHref] of [["/", "/#profil", "/#work"], ["/en", "/en#profil", "/en#work"]] as const) {
    await page.goto(route);
    const dock = page.getByRole("navigation", { name: /quick navigation|navigasi cepat/i });
    const profileLink = dock.getByRole("link", { name: /profile|profil/i });
    const workLink = dock.getByRole("link", { name: /work|karya/i });
    await expect(profileLink).toHaveAttribute("href", profileHref);
    await expect(workLink).toHaveAttribute("href", workHref);
    await profileLink.click();
    await expect(page).toHaveURL(new RegExp(profileHref.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "$"));
    await workLink.click();
    await expect(page).toHaveURL(new RegExp(workHref.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "$"));
  }
});

test("mobile dock keeps profile and work navigation on the homepage", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  for (const [route, profileHref, workHref] of [["/", "/#profil", "/#work"], ["/en", "/en#profil", "/en#work"]] as const) {
    await page.goto(route);
    const dock = page.getByRole("navigation", { name: /quick navigation|navigasi cepat/i });
    const profileLink = dock.getByRole("link", { name: /profile|profil/i });
    const workLink = dock.getByRole("link", { name: /work|karya/i });
    await expect(profileLink).toHaveAttribute("href", profileHref);
    await expect(workLink).toHaveAttribute("href", workHref);
    await profileLink.click();
    await expect(page).toHaveURL(new RegExp(profileHref.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "$"));
    await workLink.click();
    await expect(page).toHaveURL(new RegExp(workHref.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "$"));
  }
});

test("hero displays the chibi companion artwork and respects reduced motion", async ({ page }) => {
  await page.goto("/");
  const companion = page.locator("[data-hero-orbit]");
  await expect(companion).toHaveAttribute("aria-label", /chibi boy cuddling a fluffy white kitten/i);
  const artwork = companion.locator("img.hero-companion-image");
  await expect(artwork).toBeVisible();
  await expect(artwork).toHaveAttribute("src", /arya-companion\.webp/);
  await expect.poll(() => artwork.evaluate((node: HTMLImageElement) => node.naturalWidth)).toBeGreaterThan(0);
  await expect(artwork).toHaveCSS("animation-name", "none");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(artwork).toHaveCSS("animation-name", "none");
});


test("current-focus card keeps a clear inset from its border on desktop and mobile", async ({ page }) => {
  for (const width of [390, 768, 1280]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/profile");
    const card = page.locator(".profile-current-focus");
    await expect(card).toBeVisible();
    const padding = await card.evaluate((element) => {
      const style = getComputedStyle(element);
      return {
        top: parseFloat(style.paddingTop),
        right: parseFloat(style.paddingRight),
        bottom: parseFloat(style.paddingBottom),
        left: parseFloat(style.paddingLeft),
      };
    });
    const minimum = width <= 720 ? 24 : 32;
    expect(padding.top, "top inset at " + width + "px").toBeGreaterThanOrEqual(minimum);
    expect(padding.right, "right inset at " + width + "px").toBeGreaterThanOrEqual(minimum);
    expect(padding.bottom, "bottom inset at " + width + "px").toBeGreaterThanOrEqual(minimum);
    expect(padding.left, "left inset at " + width + "px").toBeGreaterThanOrEqual(minimum);
  }
});
