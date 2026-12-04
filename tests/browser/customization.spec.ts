import { completeCreator } from './creator-helper';
import { test, expect, type Page } from "@playwright/test";
import { mockCampaign } from "./mock-campaign";

async function portraitFile(page: Page) {
  const data = await page.evaluate(() => { const canvas = document.createElement('canvas'); canvas.width = canvas.height = 64; const context = canvas.getContext('2d')!; context.fillStyle = '#af83ff'; context.fillRect(0,0,64,64); return canvas.toDataURL('image/png').split(',')[1]; });
  return { name: 'portrait.png', mimeType: 'image/png', buffer: Buffer.from(data, 'base64') };
}

test("character portrait and frame persist after reload and can be removed", async ({ page }) => {
  await page.goto("/game.html#characters");
  await page.locator("#new-overseer").click();await completeCreator(page);
  await page.locator(".appearance-controls summary").click();
  await page.locator("[data-character-accent]").selectOption("violet");
  await page.locator(".appearance-controls summary").click();
  await page.locator("[data-character-frame]").selectOption("round");
  await page.locator("[data-profile-portrait]").setInputFiles(await portraitFile(page));
  await expect(page.locator(".portrait-input img")).toBeVisible();
  const appearance = (await page.locator(".character-customization").boundingBox())!;
  const identity = (await page.locator(".identity-copy").boundingBox())!;
  expect(appearance.x + appearance.width).toBeLessThanOrEqual(identity.x);
  await page.reload();
  await expect(page.locator("#sheet-content")).toHaveAttribute("data-accent", "violet");
  await expect(page.locator("#sheet-content")).toHaveAttribute("data-portrait-frame", "round");
  await expect(page.locator(".portrait-input img")).toBeVisible();
  await page.locator(".appearance-controls summary").click();
  await page.locator("[data-remove-portrait]").click();
  await expect(page.locator(".portrait-input img")).toHaveCount(0);
  await page.screenshot({ path: "test-results/character-customization.png" });
  await page.setViewportSize({width:390,height:844});
  await page.locator(".appearance-controls summary").click();
  await expect(page.locator("[data-character-frame]")).toBeVisible();
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(390);
  await page.screenshot({path:"test-results/character-customization-mobile.png"});
});

test("Tarn renders its recorded belt and a rocky Willowmere in 3D", async ({page})=>{
  const errors:string[]=[];
  page.on("pageerror",error=>errors.push(error.message));
  await page.goto("/atlas/");
  await page.locator("#search").fill("Tarn");
  await page.getByRole("button",{name:/^Tarn System/}).click();
  await page.locator("#depth-view").click();
  await expect(page.locator("#space-view canvas")).toBeVisible();
  await expect(page.locator("#space-view").getByText("Tarn debris belt",{exact:true})).toBeAttached();
  const willowmere=page.getByRole("button",{name:"Select Willowmere",exact:true});
  await willowmere.focus();
  await willowmere.press("Enter");
  await expect(page.locator("#panel")).toContainText("Quarry world");
  await page.screenshot({path:"test-results/tarn-worlds-and-belt.png"});
  expect(errors).toEqual([]);
});

test("Void keeps its gate and shows an animated black hole and broken worlds after unlock", async ({ page }) => {
  test.setTimeout(60000);
  const errors: string[] = [];
  page.on("pageerror", error => errors.push(error.message));
  page.on("console", message => { if (message.type() === "error") errors.push(message.text()); });
  await page.goto("/atlas/");
  await page.getByRole("button", { name: "The Void", exact: true }).click();
  await expect(page.locator("#depth-view")).toBeHidden();
  await expect(page.locator("#panel")).toContainText("Enter a Vodyani access code");
  // Supply a test-only decrypted payload; no production code or access codes change.
  await page.evaluate(() => {
    Object.defineProperty(crypto.subtle, "decrypt", { value: async () => new TextEncoder().encode(JSON.stringify({ name: "The Void", entity: "Central singularity", lore: "Test survey", plate: "../logo.svg", phenomena: [["Tidal ruins", "Shattered worlds"]] })).buffer });
  });
  await page.getByRole("button", { name: "Enter Vodyani code" }).click();
  await page.locator("#vphrase").fill("TEST-FIXTURE");
  await page.locator("#vunlock button").click();
  await expect(page.locator("#field")).toContainText("CENTRAL SINGULARITY");
  await expect(page.locator(".void-accretion")).toHaveCSS("animation-name", "void-accretion");
  await page.locator("#voidbox summary").click();
  await page.locator("#depth-view").click();
  await expect(page.locator("#space-view canvas")).toBeVisible();
  await expect(page.locator("#space-caption")).toContainText("Animated singularity");
  await page.locator("#nav-close").click();
  await page.locator("#dossier-close").click();
  await expect(page.locator("#atlas-nav")).toBeHidden();
  await expect(page.locator("#atlas-dossier")).toBeHidden();
  const canvas=page.locator("#space-view canvas");
  await page.bringToFront();
  const before=await canvas.screenshot();
  await expect.poll(async()=>Buffer.compare(before,await canvas.screenshot()),{timeout:15000}).not.toBe(0);
  await page.screenshot({ path: "test-results/void-black-hole.png" });
  await page.locator("#space-plus").click();
  await page.locator("#space-fit").click();
  await page.emulateMedia({reducedMotion:"reduce"});
  // Finish the camera transition before comparing frames with the animation paused.
  await page.waitForTimeout(650);
  const paused=await canvas.screenshot();
  await page.waitForTimeout(200);
  expect(Buffer.compare(paused,await canvas.screenshot())).toBe(0);
  await page.emulateMedia({reducedMotion:"no-preference"});
  await expect.poll(async()=>Buffer.compare(paused,await canvas.screenshot()),{timeout:15000}).not.toBe(0);
  await page.setViewportSize({width:390,height:844});
  await page.locator("#space-fit").click();
  await expect(canvas).toBeVisible();
  await page.screenshot({path:"test-results/void-black-hole-mobile.png"});
  await page.locator("#atlas-back-button").click();
  await expect(page.locator("#space-caption")).toContainText("Select a star");
  await expect(canvas).toBeVisible();
  expect(errors).toEqual([]);
});

test("account picture editor validates files and persists the user's style", async ({ page }) => {
  await mockCampaign(page);
  await page.goto("/");
  await page.getByLabel("Account menu").click();
  await page.getByRole("button", { name: "Customize profile" }).click();
  const editor = page.getByRole("dialog", { name: "Make it yours." });
  await expect(editor).toBeVisible();
  await editor.locator('input[type="file"]').setInputFiles({ name: "bad.txt", mimeType: "text/plain", buffer: Buffer.from("invalid") });
  await expect(editor.getByRole("status")).toContainText("Choose a PNG");
  await editor.locator('input[type="file"]').setInputFiles(await portraitFile(page));
  await expect(editor.getByAltText("Profile picture preview")).toBeVisible();
  await editor.getByRole("button", { name: "Rose", exact: true }).click();
  await editor.getByRole("button", { name: "Close profile editor" }).click();
  await page.reload();
  await page.getByLabel("Account menu").click();
  await page.getByRole("button", { name: "Customize profile" }).click();
  await expect(editor.getByAltText("Profile picture preview")).toBeVisible();
  await expect(editor.getByRole("button", { name: "Rose", exact: true })).toHaveAttribute("aria-pressed", "true");
  await page.screenshot({ path: "test-results/account-customization.png" });
  await page.setViewportSize({width:390,height:844});
  await expect(editor).toBeVisible();
  const box=(await editor.boundingBox())!;
  expect(box.x).toBeGreaterThanOrEqual(0);
  expect(box.x+box.width).toBeLessThanOrEqual(390);
});
