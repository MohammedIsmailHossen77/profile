import { test, expect } from "@playwright/test";
import { readFileSync } from "node:fs";
for (const width of [320, 375, 390, 430, 768, 1024, 1280, 1440, 1920, 2560]) {
  test(`portfolio at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 1000 });
    const response = await page.goto("/");
    expect(response?.status()).toBe(200);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      "Turning customer understanding into business progress.",
    );
    await expect(page.locator("main section")).toHaveCount(10);
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
    if (width <= 850) {
      await page.locator("summary").click();
      await expect(
        page.getByRole("navigation", { name: "Mobile navigation" }),
      ).toBeVisible();
      await page.locator("summary").click();
    }
    if ([375, 768, 1024, 1440, 1920].includes(width)) {
      for (const image of await page.locator("main img").all()) {
        await image.scrollIntoViewIfNeeded();
        await expect
          .poll(() =>
            image.evaluate(
              (img: HTMLImageElement) =>
                img.complete &&
                img.naturalWidth > 0 &&
                !img.style.backgroundImage.includes("svg"),
            ),
          )
          .toBe(true);
      }
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.evaluate(() => document.fonts.ready);
      await page.screenshot({
        path: `test-results/portfolio-${width}.png`,
        fullPage: true,
      });
    }
  });
}
test("email form validates without claiming delivery", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Prepare email" }).click();
  expect(
    await page
      .locator("#name")
      .evaluate((element: HTMLInputElement) => element.validity.valueMissing),
  ).toBe(true);
  await expect(page.getByRole("status")).toBeEmpty();
});

for (const width of [375, 768, 1024, 1440, 1920]) {
  test(`original reference at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 1000 });
    await page.setContent(
      readFileSync("reference/index.html", "utf8").replace(
        "</head>",
        "<style>html{scroll-behavior:auto}*{transition:none!important}</style></head>",
      ),
    );
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({
      path: `test-results/reference-${width}.png`,
      fullPage: true,
    });
  });
}

test("all eight original photos load without cropping", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator(".portrait-card img")).toHaveAttribute(
    "alt",
    "Portrait of Mohammed Ismail Hossen",
  );
  await expect(page.locator(".journal-card")).toHaveCount(7);
  await expect(page.locator("#leadership img")).toHaveCount(0);
  for (const image of await page.locator("main img").all()) {
    await image.scrollIntoViewIfNeeded();
    await expect
      .poll(() =>
        image.evaluate(
          (img: HTMLImageElement) => img.complete && img.naturalWidth > 0,
        ),
      )
      .toBe(true);
    expect(
      await image.evaluate((img: HTMLImageElement) => {
        const r = img.getBoundingClientRect();
        return (
          Math.abs(r.width / r.height - img.naturalWidth / img.naturalHeight) <
          0.02
        );
      }),
    ).toBe(true);
  }
});

test("mobile menu dismisses after navigation and with Escape", async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/");
  await page.locator("summary").click();
  await page
    .getByRole("navigation", { name: "Mobile navigation" })
    .getByRole("link", { name: "About" })
    .click();
  await expect(page.locator(".mobile-menu")).not.toHaveAttribute("open", "");
  await expect(page.locator("#about")).toBeFocused();
  await page.locator("summary").click();
  await page.keyboard.press("Escape");
  await expect(page.locator(".mobile-menu")).not.toHaveAttribute("open", "");
  await expect(page.locator("summary")).toBeFocused();
});
test("portrait motion respects accessibility preference", async ({ page }) => {
  await page.goto("/");
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await expect(page.locator(".portrait-card")).toHaveCSS(
    "animation-name",
    "portrait-float",
  );
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(page.locator(".portrait-card")).toHaveCSS(
    "animation-name",
    "none",
  );
});
