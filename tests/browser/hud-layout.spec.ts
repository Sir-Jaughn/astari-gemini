import { test, expect } from '@playwright/test';
import { mockCampaign } from './mock-campaign';

test.use({ reducedMotion: 'reduce' });

test('desktop field guide keeps its index beside the content and above the fold', async ({ page }) => {
  await page.goto('/game.html');
  await expect(page.locator('#app-boot')).toBeHidden();
  const index = (await page.locator('.book-index').boundingBox())!;
  const hero = (await page.locator('.hero').boundingBox())!;
  expect(index.x + index.width).toBeLessThan(hero.x);
  expect(Math.abs(index.y - hero.y)).toBeLessThan(2);
  expect(hero.height).toBeLessThan(400);
  await expect(page.locator('.orbital-display')).toBeVisible();
  await page.locator('#book-contents a[href="#combat"]').click();
  await expect(page.locator('.article:not([hidden])')).toContainText('Combat');
  await expect(page.locator('#book-contents')).toBeVisible();
});

test('shop instructions expand independently without stretching adjacent cards', async ({ page }) => {
  await page.goto('/game.html#shop');
  const cards = page.locator('#store-items .compendium-entry');
  await expect(cards.first()).toBeVisible();
  const adjacent = (await cards.nth(1).boundingBox())!;
  const original = (await cards.first().boundingBox())!;
  await cards.first().locator('.store-details>summary').click();
  await expect(cards.first().locator('.rules-effect')).toBeVisible();
  expect((await cards.first().boundingBox())!.height).toBeGreaterThan(original.height);
  expect((await cards.nth(1).boundingBox())!.height).toBe(adjacent.height);
  await expect(cards.first().getByRole('button', { name: /Buy/ })).toBeVisible();
  await page.screenshot({ path: 'test-results/hud-shop-expanded.png' });
});

test('mobile contents, navigation, and shop fit the viewport', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/game.html');
  await expect(page.locator('#book-contents')).toBeHidden();
  await page.locator('#index-toggle').click();
  await expect(page.locator('#book-contents')).toBeVisible();
  await page.locator('#book-contents a[href="#tests"]').click();
  await expect(page.locator('.article:not([hidden])')).toBeVisible();
  await page.locator('#app-nav-toggle').click();
  await page.locator('.top-nav [data-view-link="shop"]').click();
  await expect(page.locator('#app-navigation')).toBeHidden();
  await expect(page.locator('#store-items article').first()).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
  await page.screenshot({ path: 'test-results/hud-shop-mobile.png' });
});

test('portal music popover stays within desktop and mobile edges', async ({ page }) => {
  await mockCampaign(page);
  await page.goto('/');
  await expect(page.locator('#game')).toBeVisible();
  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: 844 });
    await page.getByLabel('Music settings').click();
    const panel = (await page.locator('.audio-popover').boundingBox())!;
    expect(panel.x).toBeGreaterThanOrEqual(0);
    expect(panel.x + panel.width).toBeLessThanOrEqual(width);
    await expect(page.getByRole('button', { name: 'Turn music on', exact: true })).toBeVisible();
    await page.screenshot({ path: `test-results/hud-audio-${width}.png` });
    await page.keyboard.press('Escape');
  }
});
