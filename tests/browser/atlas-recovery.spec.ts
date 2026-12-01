import { test, expect } from "@playwright/test";

test("3D retries without antialiasing when the GPU rejects multisampling", async ({
  page,
}) => {
  await page.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext;
    (HTMLCanvasElement.prototype as any).getContext = function (
      kind: string,
      options: any,
    ) {
      if (kind === "webgl2" && options?.antialias) return null;
      return original.call(this, kind as any, options);
    };
  });
  await page.goto("/atlas/");
  await page.locator("#depth-view").click();
  await expect(page.locator("#space-view canvas")).toBeVisible();
  await expect(page.locator("#space-status")).toBeHidden();
  expect(
    await page
      .locator("#space-view canvas")
      .evaluate(
        (canvas: HTMLCanvasElement) =>
          canvas.getContext("webgl2")?.getContextAttributes()?.antialias,
      ),
  ).toBe(false);
});

test("blocked WebGL gets specific guidance and can retry after graphics return", async ({
  page,
}) => {
  await page.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext;
    (window as any).blockGraphics = true;
    (HTMLCanvasElement.prototype as any).getContext = function (
      kind: string,
      ...args: any[]
    ) {
      if (kind === "webgl2" && (window as any).blockGraphics) return null;
      return (original as any).call(this, kind, ...args);
    };
  });
  await page.goto("/atlas/");
  await page.locator("#depth-view").click();
  await expect(page.locator("#space-status")).toContainText(
    "Enable graphics acceleration",
  );
  await expect(page.locator("#space-view canvas")).toHaveCount(0);
  await expect(page.locator("#map")).toBeVisible();
  await page.evaluate(() => {
    (window as any).blockGraphics = false;
  });
  await page.locator("#space-retry").click();
  await expect(page.locator("#space-view canvas")).toBeVisible();
  await expect(page.locator("#space-status")).toBeHidden();
});

test("missing 3D files are reported as a loading failure", async ({ page }) => {
  await page.route("**/space-view-*.js", (route) => route.abort());
  await page.goto("/atlas/");
  await page.locator("#depth-view").click();
  await expect(page.locator("#space-status")).toContainText(
    "3D files could not load",
  );
  await expect(page.locator("#space-reload")).toBeVisible();
  await page.locator("#space-dismiss").click();
  await expect(page.locator("#space-status")).toBeHidden();
  await expect(page.locator("#map")).toBeVisible();
});

test("a lost graphics context returns to 2D and can reconnect", async ({
  page,
}) => {
  await page.goto("/atlas/");
  await page.locator("#depth-view").click();
  const canvas = page.locator("#space-view canvas");
  await expect(canvas).toBeVisible();
  await canvas.evaluate((element: HTMLCanvasElement) =>
    element
      .getContext("webgl2")!
      .getExtension("WEBGL_lose_context")!
      .loseContext(),
  );
  await expect(page.locator("#space-status")).toContainText(
    "graphics connection was interrupted",
  );
  await page.locator("#space-retry").click();
  await expect(canvas).toBeVisible();
  await expect(page.locator("#space-status")).toBeHidden();
  await expect(canvas).toHaveCount(1);
});
