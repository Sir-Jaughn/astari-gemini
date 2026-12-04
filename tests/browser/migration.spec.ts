import { completeCreator } from './creator-helper';
import { test, expect } from "@playwright/test";
import type { Page } from "@playwright/test";
async function capture(page: Page, options: { path: string }) {
  await expect(page.locator("html")).not.toHaveAttribute(
    "data-transitioning",
    "true",
  );
  await page.evaluate(async () => {
    await Promise.all(
      document
        .getAnimations()
        .filter(
          (animation) =>
            animation.effect?.getComputedTiming().iterations !== Infinity,
        )
        .map((animation) => animation.finished.catch(() => {})),
    );
  });
  return page.screenshot({ ...options, animations: "disabled" });
}

test("portal renders sign-in, registration and reset views", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  // Avoid connecting to campaign services during local UI verification.
  await page.route("**/npm/@supabase/**", (route) =>
    route.fulfill({ body: "" }),
  );
  await page.goto("/");
  await expect(page.locator("#auth-heading")).toHaveText("Sign in");
  await page.locator("#auth-mode").click();
  await expect(page.locator("#name-label")).toBeVisible();
  await page.locator("#reset-password").click();
  await expect(page.locator("#auth-heading")).toHaveText("Reset your password");
  await capture(page, { path: "test-results/portal.png" });
  expect(errors).toEqual([]);
});

test("game initializes and navigates all primary views", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/game.html");
  await expect(page.locator("html")).toHaveAttribute("data-app-ready", "true");
  for (const view of [
    "dice",
    "characters",
    "compendium",
    "shop",
    "bank",
    "contracts",
    "shipyard",
    "rulebook",
  ]) {
    await page.evaluate((hash) => {
      location.hash = hash;
    }, view);
    await expect(page.locator("#" + view + "-view")).toBeVisible();
  }
  const brokenImages = await page
    .locator("img")
    .evaluateAll((images) =>
      images
        .filter(
          (image) =>
            image.complete &&
            image.naturalWidth === 0 &&
            image.getAttribute("src"),
        )
        .map((image) => image.getAttribute("src")),
    );
  expect(brokenImages).toEqual([]);
  await page.evaluate(async () => {
    await Promise.all(
      document
        .getAnimations()
        .filter(
          (animation) =>
            animation.effect?.getComputedTiming().iterations !== Infinity,
        )
        .map((animation) => animation.finished.catch(() => {})),
    );
  });
  await capture(page, { path: "test-results/game.png" });
  expect(errors).toEqual([]);
});

test("atlas renders catalogue, search, zoom and docking", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/atlas/");
  await expect(page.locator("html")).toHaveAttribute("data-app-ready", "true");
  await expect(page.locator("#count")).toHaveText("80 / 80 systems");
  await page.locator("#plus").click();
  await expect(page.locator("#zoom-level")).toHaveText("135%");
  await page.locator("#fit").click();
  await expect(page.locator("#zoom-level")).toHaveText("100%");
  await page.locator("#search").fill("Tynar");
  await expect(page.locator("#results")).toContainText("Tynar");
  await page.getByRole("button", { name: /^Tynar System/ }).click();
  await expect(page.locator("#chartTitle")).toContainText("Tynar");
  await page.locator("#backchart").click();
  await page.locator("#search").fill("");
  await page.locator("#dock-register").click();
  await expect(page.locator(".workspace")).toHaveClass(/register-left/);
  await page.locator("#galaxy-select").selectOption("1");
  await expect(page.locator("#chartTitle")).toContainText("Ilyon");
  await capture(page, { path: "test-results/atlas.png" });
  expect(errors).toEqual([]);
});

test("dice rolls and character saves survive reload", async ({ page }) => {
  await page.goto("/game.html#dice");
  await expect(page.locator("html")).toHaveAttribute("data-app-ready", "true");
  await page.getByRole("button", { name: "Roll d100", exact: true }).click();
  await expect(page.locator("#roll-history")).not.toContainText(
    "No rolls yet.",
  );
  await page.evaluate(() => {
    location.hash = "characters";
  });
  await page.locator("#new-crew").click();await completeCreator(page);
  await page.locator("#profile-name").fill("Nova Test");
  await page.locator("#profile-name").press("Tab");
  await expect(page.locator("#profiles")).toContainText("Nova Test");
  await expect(
    page.locator('#profiles button[aria-pressed="true"]'),
  ).toBeVisible();
  const saved = await page.evaluate(() =>
    JSON.parse(localStorage.getItem("astari-gemini-d100-sheets-v1") || "{}"),
  );
  expect(saved.characters).toHaveLength(1);
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-app-ready", "true");
  await expect(
    page.locator('#profiles button[aria-pressed="true"]'),
  ).toBeVisible();
  expect(
    await page.evaluate(
      () =>
        JSON.parse(localStorage.getItem("astari-gemini-d100-sheets-v1") || "{}")
          .selectedId,
    ),
  ).toBe(saved.selectedId);
});

test("mobile game and atlas remain usable with reduced motion", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/game.html#dice");
  await expect(page.locator("#dice-view")).toBeVisible();
  await page.getByRole("button", { name: "Roll d100", exact: true }).click();
  await expect(page.locator("#roll-history")).not.toContainText(
    "No rolls yet.",
  );
  await capture(page, { path: "test-results/game-mobile.png" });
  await page.goto("/atlas/");
  await expect(page.locator("#count")).toHaveText("80 / 80 systems");
  await expect(page.locator("#nav-toggle")).toHaveAttribute(
    "aria-expanded",
    "false",
  );
  await page.locator("#nav-toggle").click();
  await page.locator("#plus").click();
  await expect(page.locator("#zoom-level")).toHaveText("135%");
  await page.locator("#nav-close").click();
  await capture(page, { path: "test-results/atlas-mobile.png" });
  await page.locator("#nav-toggle").click();
  await page.locator("#depth-view").click();
  await expect(page.locator("#space-view canvas")).toBeVisible();
  await page.locator("#search").fill("Tynar");
  await page.getByRole("button", { name: /^Tynar System/ }).click();
  await expect(page.locator("#orbit-motion")).toHaveText("Orbits live");
  await page.locator("#dossier-close").click();
  await capture(page, { path: "test-results/atlas-mobile-3d.png" });
});

test("Antari unlock adds Atos, Aratos and Aivanar to the atlas", async ({
  page,
}) => {
  // Supply a decrypted test catalogue; the real sector code and seal are unchanged.
  await page.addInitScript(() => {
    const payload = {
      systems: [
        ...[
          ["Thesuun", 300, 100],
          ["Ithren", 600, 100],
          ["Sovael", 750, 360],
          ["Eneth", 600, 620],
          ["Veythar", 300, 620],
          ["Lumareth", 150, 360],
          ["Abode Sector", 860, 560],
        ].map(([id, x, y]) => ({
          id,
          x,
          y,
          f: 4,
          sub: 0,
          role: "Antari system",
          worlds: [
            [
              id + " I",
              "Temperate",
              "",
              "",
              "",
              "temperate",
              "../logo.svg",
              "Colony",
            ],
          ],
        })),
      ],
      lanes: [
        ["Thesuun", "Ithren", false],
        ["Ithren", "Sovael", false],
        ["Sovael", "Eneth", false],
        ["Eneth", "Veythar", false],
        ["Veythar", "Lumareth", false],
        ["Lumareth", "Thesuun", false],
        ["Sovael", "Abode Sector", false],
      ],
      approach: null,
    };
    Object.defineProperty(crypto.subtle, "decrypt", {
      value: async () =>
        new TextEncoder().encode(JSON.stringify(payload)).buffer,
    });
  });
  await page.goto("/atlas/");
  await page.locator("#search").fill("Atos");
  await expect(page.locator("#results")).toContainText("No matching records.");
  await page.locator("#search").fill("");
  await page.locator("#keybox summary").click();
  await page.locator("#phrase").fill("TEST-SECTOR-FIXTURE");
  await page.locator("#unlock button").click();
  await expect(page.locator("#notice")).toContainText("Access granted");
  await expect(page.locator("#plot")).toContainText("Atos");
  await expect(page.locator("#plot line")).toHaveCount(12);
  await capture(page, { path: "test-results/antari-layout.png" });
  await page.locator("#depth-view").click();
  await expect(page.locator("#space-view")).toBeVisible();
  await expect(page.locator(".space-label", { hasText: "Atos" })).toBeVisible();
  await capture(page, { path: "test-results/antari-3d.png" });
  await page.locator("#search").fill("Aratos");
  await page.locator("#results button").click();
  await expect(page.locator("#panel")).toContainText("Antari home system");
  await expect(page.locator("#panel")).toContainText("Antari homeworld");
  await expect(page.locator("#panel")).toContainText("System primaryAtos");
  await expect(page.locator("#field")).toContainText("Aratos");
  await expect(page.locator("#field")).toContainText("Aivanar");
  await expect(
    page.getByRole("button", { name: "Select Aratos", exact: true }),
  ).toBeVisible();
  await expect(
    page.getByRole("button", { name: "Select Aivanar", exact: true }),
  ).toBeVisible();
  await expect(page.locator("#orbit-motion")).toHaveText("Orbits live");
  await capture(page, { path: "test-results/atos-3d.png" });
  await page.locator('#panel [data-act="planet"][data-v="1"]').click();
  await expect(page.locator("#panel")).toContainText("Antari military planet");
});

test("3D atlas supports camera controls, search navigation and returning to the 2D chart", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/atlas/");
  await page.locator("#depth-view").click();
  await expect(page.locator("#space-view canvas")).toBeVisible();
  await expect(page.locator("#depth-view")).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  const canvas = page.locator("#space-view canvas");
  const before = await canvas.screenshot();
  const box = (await canvas.boundingBox())!;
  await page.mouse.move(box.x + box.width * 0.5, box.y + box.height * 0.6);
  await page.mouse.down();
  await page.mouse.move(box.x + box.width * 0.7, box.y + box.height * 0.4, {
    steps: 15,
  });
  await page.mouse.up();
  expect(Buffer.compare(before, await canvas.screenshot())).not.toBe(0);
  await page.locator("#space-plus").click();
  await page.locator("#space-fit").click();
  await page.locator("#search").fill("Tynar");
  await page.getByRole("button", { name: /^Tynar System/ }).click();
  await expect(page.locator("#space-hud")).toContainText("Select a planet");
  await expect(page.locator(".space-labels button")).toHaveCount(
    (await page.locator("#field .orb-body").count()) + 1,
  );
  await page.locator("#depth-view").click();
  await expect(page.locator("#space-view")).toBeHidden();
  await expect(page.locator("#field")).toBeVisible();
  expect(errors).toEqual([]);
});

test("atlas keeps the 2D chart usable when WebGL is unavailable", async ({
  page,
}) => {
  await page.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (
      kind: string,
      ...args: unknown[]
    ) {
      if (kind === "webgl2") return null;
      return Reflect.apply(original, this, [kind, ...args]);
    } as typeof original;
  });
  await page.goto("/atlas/");
  await page.locator("#depth-view").click();
  await expect(page.locator("#space-status")).toContainText(
    "Enable graphics acceleration",
  );
  await expect(page.locator("#depth-view")).toHaveAttribute(
    "aria-pressed",
    "false",
  );
  await expect(page.locator("#map")).toBeVisible();
  await page.locator("#plus").click();
  await expect(page.locator("#zoom-level")).toHaveText("135%");
});
