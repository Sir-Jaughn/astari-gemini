import { test, expect } from "@playwright/test";
import { mockCampaign } from "./mock-campaign";

test("admin directory shows email and selected account details and supports email search", async ({
  page,
}) => {
  await mockCampaign(page, true);
  await page.goto("/");
  await expect(page.locator("#game")).toBeVisible();
  await page.locator(".account-menu summary").click();
  await page.locator("#open-admin").click();
  await expect(page.locator(".member-email")).toHaveText("ui@example.invalid");
  await page.getByText("Account details", { exact: true }).click();
  await expect(page.locator(".member-details")).toContainText("Last sign-in");
  await expect(page.locator(".member-details")).toContainText(
    "Email confirmed",
  );
  await expect(page.locator(".member-details")).toContainText(
    "Passwords are private",
  );
  await expect(page.locator('#admin-panel input[type="password"]')).toHaveCount(
    0,
  );
  await page
    .getByPlaceholder("Display name or email")
    .fill("ui@example.invalid");
  await expect(page.locator(".member-row")).toHaveCount(1);
  await page
    .getByPlaceholder("Display name or email")
    .fill("no-match@example.invalid");
  await expect(page.locator(".member-row")).toHaveCount(0);
});

test("expired reset links show a fresh request form and clear error URL fragments", async ({
  page,
}) => {
  await mockCampaign(page);
  await page.goto(
    "/#error=access_denied&error_code=otp_expired&error_description=Email+link+is+invalid+or+has+expired",
  );
  await expect(page.locator("#auth-heading")).toHaveText("Reset your password");
  await expect(page.locator("#auth-notice")).toContainText("expired");
  await expect(page).not.toHaveURL(/otp_expired/);
  await page.locator("#auth-email").fill("ui@example.invalid");
  await page.locator("#auth-submit").click();
  const requests = await page.evaluate(() => (window as any).testResetRequests);
  expect(requests).toEqual([
    {
      email: "ui@example.invalid",
      redirectTo: "http://127.0.0.1:5500/?recovery=1",
    },
  ]);
});

test("a verified recovery session updates the password and returns to sign-in", async ({
  page,
}) => {
  await mockCampaign(page);
  await page.goto("/?recovery=1#access_token=browser-test-token&type=recovery");
  await expect(page.locator("#auth-heading")).toHaveText(
    "Choose a new password",
  );
  await page.locator('[name="password"]').fill("Mock-only-password-123");
  await page.locator('[name="confirmPassword"]').fill("Mock-only-password-123");
  await page.locator("#auth-submit").click();
  await expect(page.locator("#auth-heading")).toHaveText("Sign in");
  await expect(page.locator("#auth-notice")).toContainText("Password updated");
  await expect(page).not.toHaveURL(/access_token|recovery=/);
  expect(
    await page.evaluate(() => (window as any).testPasswordUpdates.length),
  ).toBe(1);
});
