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
  await page.route("**/space-view-*.js*", (route) => route.abort());
  await page.goto("/atlas/");
  await page.locator("#depth-view").click();
  await expect(page.locator("#space-status")).toContainText(
    "3D files could not load",
  );
  await expect(page.locator("#space-reload")).toBeVisible();
  const notice = (await page.locator("#space-status").boundingBox())!;
  const title = (await page.locator(".chart>.topline").boundingBox())!;
  expect(notice.y + notice.height).toBeLessThanOrEqual(title.y);
  await page.locator("#space-dismiss").click();
  await expect(page.locator("#space-status")).toBeHidden();
  await expect(page.locator("#map")).toBeVisible();
});

test("an outdated page recovers the current 3D bundle automatically", async ({ page }) => {
  const requests: string[] = [];
  await page.route("**/space-view-*.js*", route => {
    requests.push(route.request().url());
    return new URL(route.request().url()).searchParams.has("retry")
      ? route.continue()
      : route.fulfill({ status: 404, body: "Previous deployment removed this file" });
  });
  await page.goto("/atlas/");
  await page.locator("#depth-view").click();
  await expect(page.locator("#space-view canvas")).toBeVisible();
  await expect(page.locator("#space-status")).toBeHidden();
  expect(requests.some(url => new URL(url).searchParams.has("retry"))).toBe(true);
});

test("Retry 3D recovers after a failed download without reloading the atlas", async ({ page }) => {
  let offline = true;
  const retries: string[] = [];
  await page.route("**/space-view-*.js*", route => {
    if (new URL(route.request().url()).searchParams.has("retry")) retries.push(route.request().url());
    return offline || !new URL(route.request().url()).searchParams.has("retry") ? route.abort() : route.continue();
  });
  await page.goto("/atlas/");
  await page.locator("#search").fill("Tarn");
  await page.getByRole("button", { name: /^Tarn System/ }).click();
  await page.locator("#depth-view").click();
  await expect(page.locator("#space-status")).toContainText("3D files could not load");
  offline = false;
  await page.locator("#space-retry").click();
  await expect(page.locator("#space-view canvas")).toBeVisible();
  await expect(page.locator("#space-status")).toBeHidden();
  await expect(page.locator("#space-hud")).toContainText("Select a planet");
  expect(new Set(retries).size).toBeGreaterThanOrEqual(2);
});

test("recovery only imports a 3D bundle inside this site's asset directory", async ({ page }) => {
  let externalRequest = false;
  page.on("request", request => { if (request.url().startsWith("https://example.invalid/")) externalRequest = true; });
  await page.route("**/space-view-*.js*", route => route.abort());
  await page.route("**/assets/atlas-3d.json*", route => route.fulfill({ contentType: "application/json", body: JSON.stringify({entry: "https://example.invalid/unsafe.js"}) }));
  await page.goto("/atlas/");
  await page.locator("#depth-view").click();
  await expect(page.locator("#space-status")).toContainText("3D files could not load");
  await expect(page.locator("#map")).toBeVisible();
  expect(externalRequest).toBe(false);
});

test("3D recovery works under the GitHub Pages repository subpath", async ({ page }) => {
  const recoveryUrls: string[] = [];
  await page.route("**/astari-gemini/**", async route => {
    const requested = new URL(route.request().url());
    if (/\/space-view-[A-Z0-9]{8}\.js$/.test(requested.pathname)) {
      if (!requested.searchParams.has("retry")) return route.fulfill({ status: 404, body: "Old bundle" });
      recoveryUrls.push(requested.href);
    }
    const upstream = new URL(requested);
    upstream.pathname = upstream.pathname.replace(/^\/astari-gemini/, "");
    const response = await route.fetch({ url: upstream.href });
    await route.fulfill({ response });
  });
  await page.goto("/astari-gemini/atlas/");
  await page.locator("#depth-view").click();
  await expect(page.locator("#space-view canvas")).toBeVisible();
  expect(recoveryUrls.length).toBeGreaterThan(0);
  expect(recoveryUrls.every(url => new URL(url).pathname.startsWith("/astari-gemini/assets/chunks/"))).toBe(true);
  expect((await page.request.get("/assets/chunks/space-view-7LSUOQB5.js")).ok()).toBe(true);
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
