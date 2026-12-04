import { expect, type Page, type FrameLocator } from '@playwright/test';

/** Complete the new explicit review before exercising legacy sheet controls. */
export async function completeCreator(scope: Page | FrameLocator, all = true) {
  await scope.locator('[data-creator-step="4"]').click();
  await scope.locator('[data-creator-commit]').click();
  await expect(scope.locator('.command-dashboard')).toBeVisible();
  if (all) await scope.locator('[data-command-tab="All"]').click();
}
