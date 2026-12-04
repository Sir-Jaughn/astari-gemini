import { completeCreator } from './creator-helper';
import { test, expect } from "@playwright/test";
import { mockCampaign } from "./mock-campaign";

test("rulebook articles and tables fill a wide workspace", async ({ page }) => {
  await page.setViewportSize({ width: 1920, height: 1080 });
  await page.goto("/game.html#ep-integration");
  await expect(page.locator("#app-boot")).toBeHidden();
  const article = page.locator(".article:not([hidden])");
  const reading = (await page.locator(".reading").boundingBox())!;
  const prose = (await article.locator(".prose").boundingBox())!;
  expect(prose.width / reading.width).toBeGreaterThan(0.97);
  const paragraph = (await article
    .locator(".prose > p")
    .first()
    .boundingBox())!;
  expect(paragraph.width / prose.width).toBeGreaterThan(0.97);
  await page.screenshot({
    path: "test-results/fluid-rulebook.png",
    animations: "disabled",
  });
  await page.locator('.top-nav [data-view-link="characters"]').click();
  await page.locator("#new-crew").click();await completeCreator(page);
  const header = (await page.locator(".sheet-header").boundingBox())!;
  const controls = (await page
    .locator(".sheet-header .sheet-head-actions")
    .boundingBox())!;
  expect(controls.y).toBeGreaterThan(header.y);
  expect(controls.y + controls.height).toBeLessThanOrEqual(
    header.y + header.height,
  );
  await page.screenshot({
    path: "test-results/character-header-fix.png",
    animations: "disabled",
  });
});

test("mission connection failures keep the workspace and save status, and recover on retry", async ({
  page,
}) => {
  await mockCampaign(page);
  await page.goto("/");
  await expect(page.locator("#game")).toBeVisible();
  const saved = await page.locator("#sync-status").textContent();
  await page.locator(".workspace-tools summary").click();
  await expect(page.locator("#mission-status")).toHaveText(
    "Missions connected",
  );
  await page.evaluate(() => {
    (window as any).testMissionOffline = true;
  });
  await page.locator("#refresh-contracts").click();
  await expect(page.locator("#mission-status")).toContainText(
    "Missions offline",
  );
  await expect(page.locator(".connection-warning")).toBeVisible();
  await expect(page.locator("#sync-status")).toHaveText(saved!);
  await expect(page.locator("#game")).toBeVisible();
  await page.evaluate(() => {
    (window as any).testMissionOffline = false;
  });
  await page.locator("#refresh-contracts").click();
  await expect(page.locator("#mission-status")).toHaveText(
    "Missions connected",
  );
  await expect(page.locator(".connection-warning")).toBeHidden();
});
