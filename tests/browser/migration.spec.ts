import { test, expect } from "@playwright/test";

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
  await page.screenshot({ path: "test-results/portal.png" });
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
    await Promise.all(document.getAnimations().filter(animation => animation.effect?.getComputedTiming().iterations !== Infinity).map(animation => animation.finished.catch(() => {})));
  });
  await page.screenshot({ path: "test-results/game.png" });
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
  await page.getByRole('button', {name: /^Tynar System/}).click();
  await expect(page.locator('#chartTitle')).toContainText('Tynar');
  await page.locator('#backchart').click();
  await page.locator('#search').fill('');
  await page.locator("#dock-register").click();
  await expect(page.locator(".workspace")).toHaveClass(/register-left/);
  await page.locator("#galaxy-select").selectOption("1");
  await expect(page.locator("#chartTitle")).toContainText("Ilyon");
  await page.screenshot({ path: "test-results/atlas.png" });
  expect(errors).toEqual([]);
});

test('dice rolls and character saves survive reload', async ({page}) => {
  await page.goto('/game.html#dice');
  await expect(page.locator('html')).toHaveAttribute('data-app-ready', 'true');
  await page.getByRole('button', {name: 'Roll d100', exact: true}).click();
  await expect(page.locator('#roll-history')).not.toContainText('No rolls yet.');
  await page.evaluate(() => {location.hash = 'characters';});
  await page.locator('#new-crew').click();
  await expect(page.locator('#profiles button[aria-pressed="true"]')).toBeVisible();
  const saved = await page.evaluate(() => JSON.parse(localStorage.getItem('astari-gemini-d100-sheets-v1') || '{}'));
  expect(saved.characters).toHaveLength(1);
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-app-ready', 'true');
  await expect(page.locator('#profiles button[aria-pressed="true"]')).toBeVisible();
  expect(await page.evaluate(() => JSON.parse(localStorage.getItem('astari-gemini-d100-sheets-v1') || '{}').selectedId)).toBe(saved.selectedId);
});

test('mobile game and atlas remain usable with reduced motion', async ({page}) => {
  await page.setViewportSize({width: 390, height: 844});
  await page.emulateMedia({reducedMotion: 'reduce'});
  await page.goto('/game.html#dice');
  await expect(page.locator('#dice-view')).toBeVisible();
  await page.getByRole('button', {name: 'Roll d100', exact: true}).click();
  await expect(page.locator('#roll-history')).not.toContainText('No rolls yet.');
  await page.screenshot({path: 'test-results/game-mobile.png'});
  await page.goto('/atlas/');
  await expect(page.locator('#count')).toHaveText('80 / 80 systems');
  await page.locator('#plus').click();
  await expect(page.locator('#zoom-level')).toHaveText('135%');
  await page.screenshot({path: 'test-results/atlas-mobile.png'});
});

test('Antari unlock adds Atos, Aratos and Aivanar to the atlas', async ({page}) => {
  // Supply a decrypted test catalogue; the real sector code and seal are unchanged.
  await page.addInitScript(() => {
    const payload = {
      systems: [
        {id:'Sovael', f:4, sub:0, x:400, y:300, cap:true, worlds:[['Prior world','Temperate','','','','temperate','../logo.svg','Colony']]},
        {id:'Thesuun', f:4, sub:0, x:200, y:100, worlds:[['Other world','Temperate','','','','temperate','../logo.svg','Colony']]},
      ], lanes:[['Sovael','Thesuun',false]], approach:null,
    };
    Object.defineProperty(crypto.subtle, 'decrypt', {value: async () => new TextEncoder().encode(JSON.stringify(payload)).buffer});
  });
  await page.goto('/atlas/');
  await page.locator('#search').fill('Atos');
  await expect(page.locator('#results')).toContainText('No matching records.');
  await page.locator('#search').fill('');
  await page.locator('#keybox summary').click();
  await page.locator('#phrase').fill('TEST-SECTOR-FIXTURE');
  await page.locator('#unlock button').click();
  await expect(page.locator('#notice')).toContainText('Access granted');
  await expect(page.locator('#plot')).toContainText('Atos');
  await page.locator('#search').fill('Aratos');
  await page.locator('#results button').click();
  await expect(page.locator('#panel')).toContainText('Antari home system');
  await expect(page.locator('#panel')).toContainText('Antari homeworld');
  await expect(page.locator('#panel')).toContainText('System primaryAtos');
  await expect(page.locator('#field')).toContainText('Aratos');
  await expect(page.locator('#field')).toContainText('Aivanar');
  await page.locator('#panel [data-act="planet"][data-v="1"]').click();
  await expect(page.locator('#panel')).toContainText('Antari military planet');
});
