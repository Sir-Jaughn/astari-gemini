import { test, expect } from "@playwright/test";
import { mockCampaign } from "./mock-campaign";

async function openAccounts(page: import("@playwright/test").Page) {
  await mockCampaign(page, true);
  await page.goto("/");
  await expect(page.locator("#game")).toBeVisible();
  await page.evaluate(() => (window as any).testAccountDirectory.push({
    user_id: "22222222-2222-4222-8222-222222222222", display_name: "Campaign User", email: "player@example.test",
    status: "active", is_admin: false, has_membership: true, character_count: 2,
  }));
  await page.locator(".account-menu summary").click();
  await page.locator("#open-admin").click();
  await expect(page.locator(".member-row")).toHaveCount(2);
}

test("admin saves details, downloads them, and sets a replacement password", async ({ page }) => {
  await openAccounts(page);
  await page.locator(".member-row").filter({ hasText: "Campaign User" }).getByRole("button", { name: "Manage account" }).click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  await dialog.getByLabel("Display name", { exact: true }).fill("Updated User");
  await dialog.getByLabel("Email", { exact: true }).fill("updated@example.test");
  await dialog.getByRole("button", { name: "Save account details", exact: true }).click();
  await expect(dialog.getByRole("status")).toHaveText("Account details saved.");
  await expect(page.locator(".member-row").filter({ hasText: "Updated User" })).toContainText("updated@example.test");
  const downloaded = page.waitForEvent("download");
  await dialog.getByRole("button", { name: "Download account details", exact: true }).click();
  expect((await downloaded).suggestedFilename()).toMatch(/^Astari-Gemini-account-.*\.json$/);
  await dialog.getByLabel("New password", { exact: true }).fill("mock-new-password");
  await dialog.getByLabel("Confirm new password", { exact: true }).fill("mock-wrong-password");
  await dialog.getByRole("button", { name: "Update password", exact: true }).click();
  await expect(dialog.getByRole("alert")).toContainText("do not match");
  expect(await page.evaluate(() => (window as any).testAccountRequests.length)).toBe(1);
  await dialog.getByLabel("Confirm new password", { exact: true }).fill("mock-new-password");
  await dialog.getByRole("button", { name: "Update password", exact: true }).click();
  await expect(dialog.getByRole("status")).toContainText("New password saved");
  await expect(dialog.getByLabel("New password", { exact: true })).toHaveValue("");
  await expect(dialog.getByLabel("Confirm new password", { exact: true })).toHaveValue("");
  await page.screenshot({ path: "test-results/admin-account-manager.png" });
});

test("deletion requires typed email and removes the account from the list", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await openAccounts(page);
  await page.locator(".member-row").filter({ hasText: "Campaign User" }).getByRole("button", { name: "Manage account" }).click();
  const dialog = page.getByRole("dialog");
  const bounds = (await dialog.boundingBox())!;
  expect(bounds.x).toBeGreaterThanOrEqual(0);
  expect(bounds.x + bounds.width).toBeLessThanOrEqual(390);
  await dialog.getByRole("button", { name: "Delete account", exact: true }).click();
  const remove = dialog.getByRole("button", { name: "Permanently delete account", exact: true });
  await expect(remove).toBeDisabled();
  await dialog.getByLabel("Type player@example.test to confirm").fill("wrong@example.test");
  await expect(remove).toBeDisabled();
  await dialog.getByLabel("Type player@example.test to confirm").fill("player@example.test");
  await remove.click();
  await expect(dialog).toHaveCount(0);
  await expect(page.locator(".member-row")).toHaveCount(1);
  await page.getByRole("button", { name: "Manage account" }).click();
  await expect(page.getByRole("dialog")).toContainText("protected from deletion");
  await expect(page.getByRole("dialog").getByRole("button", { name: "Delete account", exact: true })).toHaveCount(0);
});

test("server errors preserve edits and ordinary users have no account manager", async ({ page }) => {
  await openAccounts(page);
  await page.evaluate(() => { (window as any).testAccountFailure = true; });
  await page.locator(".member-row").filter({ hasText: "Campaign User" }).getByRole("button", { name: "Manage account" }).click();
  const dialog = page.getByRole("dialog");
  await dialog.getByLabel("Email", { exact: true }).fill("used@example.test");
  await dialog.getByRole("button", { name: "Save account details", exact: true }).click();
  await expect(dialog.getByRole("alert")).toHaveText("Email already registered.");
  await expect(dialog.getByLabel("Email", { exact: true })).toHaveValue("used@example.test");
  await mockCampaign(page, false);
  await page.reload();
  await expect(page.locator("#game")).toBeVisible();
  await expect(page.getByRole("button", { name: "Manage account" })).toHaveCount(0);
});
