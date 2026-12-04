import { completeCreator } from './creator-helper';
import { test, expect } from "@playwright/test";
import { mockCampaign } from "./mock-campaign";

test("campaign workspace uses one compact account bar and a grouped navigation rail", async ({
  page,
}) => {
  await mockCampaign(page, true);
  await page.goto("/");
  const game = page.frameLocator("#game");
  await expect(page.locator("#game")).toBeVisible();
  expect(
    (await page.locator(".portal-header").boundingBox())!.height,
  ).toBeLessThanOrEqual(60);
  await expect(page.locator(".workspace-bar")).toHaveCount(0);
  const rail = (await game.locator("#app-navigation").boundingBox())!;
  expect(rail.x).toBe(0);
  expect(rail.width).toBeLessThanOrEqual(250);
  await expect(game.locator(".nav-group")).toHaveCount(3);
  await page.locator(".workspace-tools summary").click();
  await expect(page.locator("#import-save")).toBeAttached();
  await expect(page.locator("#export-draft")).toBeVisible();
  const download = page.waitForEvent("download");
  await page.locator("#export-draft").click();
  expect((await download).suggestedFilename()).toMatch(/\.json$/);
  await page.locator(".account-menu summary").click();
  await expect(page.locator("#open-admin")).toBeVisible();
  await page.locator("#open-admin").click();
  await expect(page.locator("#admin-panel")).toBeVisible();
});

test("redesigned tools have visible headings, consistent layouts and functional character creation", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  await page.setViewportSize({ width: 1600, height: 1040 });
  await mockCampaign(page);
  await page.goto("/");
  await expect(page.locator("#game")).toBeVisible();
  const game = page.frameLocator("#game");
  for (const view of [
    "dice",
    "characters",
    "shipyard",
    "bank",
    "shop",
    "compendium",
    "contracts",
  ]) {
    await game.locator(`.top-nav [data-view-link="${view}"]`).click();
    await expect(game.locator("#" + view + "-view")).toBeVisible();
    await expect(game.locator("html")).not.toHaveAttribute(
      "data-transitioning",
      "true",
    );
    if(view === "compendium") await game.getByRole("button",{name:"Browse all",exact:true}).click();
    if (view === "shop" || view === "compendium")
      expect(
        await game
          .locator(".compendium-entry .stock-illustration")
          .first()
          .evaluate((element) => getComputedStyle(element).backgroundImage),
      ).not.toBe("none");
    const title = (await game
      .locator("#" + view + "-view h1")
      .first()
      .boundingBox())!;
    const toolbar = (await game.locator(".workspace-topline").boundingBox())!;
    expect(title.y).toBeGreaterThanOrEqual(toolbar.y + toolbar.height);
    await page.screenshot({
      path: `test-results/redesign-${view}.png`,
      animations: "disabled",
    });
  }
  await game.locator('.top-nav [data-view-link="rulebook"]').click();
  await expect(game.locator("#book-contents")).toBeVisible();
  await expect(game.locator(".hero img")).toHaveCount(0);
  await page.screenshot({ path: "test-results/clean-workspace-overview.png", animations: "disabled" });
  await expect(game.locator("#index-toggle")).toBeHidden();
  const chapter = game
    .locator("#book-contents a")
    .filter({ hasText: /Eclipse Phase integration/ })
    .first();
  await chapter.evaluate((link) => {
    location.hash = link.getAttribute("href")!;
  });
  await expect(game.locator("html")).not.toHaveAttribute(
    "data-transitioning",
    "true",
  );
  const heading = game.locator(".article:not([hidden]) h1").first();
  await expect(heading).toBeVisible();
  expect((await heading.boundingBox())!.y).toBeGreaterThanOrEqual(
    (await game.locator(".workspace-topline").boundingBox())!.y + 58,
  );
  await page.screenshot({
    path: "test-results/redesign-rulebook.png",
    animations: "disabled",
  });
  await game.locator('.top-nav [data-view-link="characters"]').click();
  await game.locator("#new-crew").click();await completeCreator(game);
  await expect(game.locator("#profile-name")).toBeVisible();
  await expect(game.locator("#profiles [aria-pressed=true]")).toBeVisible();
  await page.screenshot({
    path: "test-results/redesign-character-created.png",
    animations: "disabled",
  });
  expect(errors).toEqual([]);
});

test("mobile navigation drawer opens, navigates, and returns focus on close", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/game.html#dice");
  await expect(page.locator("#app-navigation")).toBeHidden();
  await page.locator("#app-nav-toggle").click();
  await expect(page.locator("#app-navigation")).toBeVisible();
  await page.getByRole("link", { name: "Characters", exact: true }).click();
  await expect(page.locator("#characters-view")).toBeVisible();
  await expect(page.locator("#app-navigation")).toBeHidden();
  await page.locator("#app-nav-toggle").click();
  await page.locator("#app-nav-close").click();
  await expect(page.locator("#app-nav-toggle")).toBeFocused();
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth),
  ).toBeLessThanOrEqual(390);
  await page.screenshot({
    path: "test-results/redesign-mobile.png",
    animations: "disabled",
  });
});
