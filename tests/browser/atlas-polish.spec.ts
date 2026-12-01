import { test, expect } from "@playwright/test";
import type { Page } from "@playwright/test";

async function settled(page: Page) {
  await expect(page.locator("html")).not.toHaveAttribute(
    "data-transitioning",
    "true",
  );
}

test("orbits keep playing in 2D and 3D, including with reduced UI motion", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/atlas/");
  await page.locator("#search").fill("Tynar");
  await page.getByRole("button", { name: /^Tynar System/ }).click();
  const body = page.locator("#field .orb-body").first();
  const initial = await body.getAttribute("transform");
  await expect.poll(() => body.getAttribute("transform")).not.toBe(initial);
  await expect(page.locator("#orbit-motion")).toHaveText("Orbits live");
  await page.locator("#depth-view").click();
  const planet = page.getByRole("button", {
    name: "Select Caldris",
    exact: true,
  });
  await expect(planet).toBeVisible();
  const first = await planet.getAttribute("style");
  await expect.poll(() => planet.getAttribute("style")).not.toBe(first);
  await expect(page.locator("#orbit-motion")).toHaveText("Orbits live");
});

test("camera and drawer controls never overlap on short desktop or mobile screens", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1920, height: 340 });
  await page.goto("/atlas/");
  await page.locator("#depth-view").click();
  await page.locator("#nav-close").click();
  await page.locator("#dossier-close").click();
  for (const size of [
    { width: 1920, height: 340 },
    { width: 390, height: 844 },
    { width: 320, height: 640 },
  ]) {
    await page.setViewportSize(size);
    const boxes = [];
    for (const id of [
      "nav-toggle",
      "dossier-toggle",
      "space-minus",
      "space-plus",
      "space-fit",
      "atlas-back-button",
    ]) {
      const control = page.locator("#" + id);
      await expect(control).toBeVisible();
      const box = (await control.boundingBox())!;
      expect(box.x).toBeGreaterThanOrEqual(0);
      expect(box.y).toBeGreaterThanOrEqual(0);
      expect(box.x + box.width).toBeLessThanOrEqual(size.width);
      expect(box.y + box.height).toBeLessThanOrEqual(size.height);
      boxes.push({ id, ...box });
    }
    for (let i = 0; i < boxes.length; i++)
      for (let j = i + 1; j < boxes.length; j++) {
        const a = boxes[i],
          b = boxes[j];
        expect(
          a.x < b.x + b.width &&
            a.x + a.width > b.x &&
            a.y < b.y + b.height &&
            a.y + a.height > b.y,
          `${a.id} overlaps ${b.id}`,
        ).toBe(false);
      }
    await page.screenshot({
      path: `test-results/atlas-controls-${size.width}.png`,
      animations: "disabled",
    });
  }
});

test("transparent back button returns from an orbit to the sector and then to the rulebook", async ({
  page,
}) => {
  await page.goto("/atlas/");
  const back = page.locator("#atlas-back-button");
  expect(
    await back.evaluate((element) => getComputedStyle(element).backgroundColor),
  ).toBe("rgba(0, 0, 0, 0)");
  await page.locator("#search").fill("Tynar");
  await page.getByRole("button", { name: /^Tynar System/ }).click();
  await expect(back).toHaveAttribute("aria-label", "Back to sector");
  await back.click();
  await expect(page.locator("#field")).toBeHidden();
  await expect(back).toHaveAttribute("aria-label", "Back to rulebook");
  await settled(page);
  await back.click();
  await expect(page).toHaveURL(/game\.html#rulebook/);
  await expect(page.locator("#rulebook-view")).toBeVisible();
});

test("galaxy scenery renders stars and nebulae without WebGL errors", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  await page.goto("/atlas/");
  await page.locator("#depth-view").click();
  await expect(page.locator("#space-view canvas")).toBeVisible();
  await page.locator("#nav-close").click();
  await page.locator("#dossier-close").click();
  await page.screenshot({
    path: "test-results/galaxy-nebulae-3d.png",
    animations: "disabled",
  });
  expect(errors).toEqual([]);
});
