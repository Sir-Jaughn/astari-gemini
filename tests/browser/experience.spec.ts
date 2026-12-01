import { test, expect } from "@playwright/test";

test("atlas fills the viewport and floating panels can be collapsed", async ({
  page,
}) => {
  await page.goto("/atlas/");
  await expect(page.locator("html")).toHaveAttribute("data-app-ready", "true");
  const map = await page.locator(".maparea").boundingBox();
  expect(map).toEqual({ x: 0, y: 0, width: 1440, height: 1000 });
  expect(await page.evaluate(() => document.documentElement.scrollHeight)).toBe(
    1000,
  );
  await page.locator("#nav-close").click();
  await expect(page.locator("#atlas-nav")).toBeHidden();
  expect(
    await page.locator("#atlas-nav").evaluate((element) => element.inert),
  ).toBe(true);
  await page.locator("#dossier-close").click();
  await expect(page.locator("#atlas-dossier")).toBeHidden();
  await page.locator("#nav-toggle").click();
  await expect(page.locator("#search")).toBeVisible();
  await page.locator("#dossier-toggle").click();
  await expect(page.locator("#atlas-dossier")).toBeVisible();
  await page.screenshot({
    path: "test-results/atlas-fullscreen.png",
    animations: "disabled",
  });
});

test("startup and 3D loading indicators follow real asset loading", async ({
  page,
}) => {
  let releaseApp = () => {},
    releaseSpace = () => {};
  let appRequested = false,
    spaceRequested = false;
  await page.route("**/atlas/app.js", (route) => {
    appRequested = true;
    releaseApp = () => {
      void route.continue();
    };
  });
  await page.goto("/atlas/", { waitUntil: "commit" });
  await expect(page.locator("#app-boot")).toBeVisible();
  await expect(page.locator("#app-boot")).toContainText("ESTABLISHING UPLINK");
  await expect.poll(() => appRequested).toBe(true);
  releaseApp();
  await expect(page.locator("html")).toHaveAttribute("data-app-ready", "true");
  await expect(page.locator("#app-boot")).toBeHidden();
  await page.route("**/space-view-*.js", (route) => {
    spaceRequested = true;
    releaseSpace = () => {
      void route.continue();
    };
  });
  await page.locator("#depth-view").click();
  await expect(page.locator("#space-loading")).toBeVisible();
  await expect(page.locator("#depth-view")).toBeDisabled();
  await expect.poll(() => spaceRequested).toBe(true);
  releaseSpace();
  await expect(page.locator("#space-view canvas")).toBeVisible();
  await expect(page.locator("#space-loading")).toBeHidden();
  await expect(page.locator("#depth-view")).toBeEnabled();
});

test("embedded atlas becomes full-screen and restores campaign controls on return", async ({
  page,
}) => {
  const mock = `
    const user={id:'ui-test-user',email:'ui@example.invalid',user_metadata:{display_name:'UI Test'}};
    const member={user_id:user.id,display_name:'UI Test',status:'active'};
    const ok=data=>({data,error:null});
    window.supabase={createClient:()=>({
      auth:{getSession:async()=>ok({session:{user}}),getUser:async()=>ok({user}),onAuthStateChange(){},signOut:async()=>ok({})},
      rpc:async name=>ok(name==='astari_is_admin'?false:true),
      from(table){const query={select(){return query},eq(){return query},maybeSingle:async()=>ok(table==='astari_members'?member:null),single:async()=>ok(table==='astari_contract_board'?{revision:0,payload:{missions:[],art:{}}}:member),then(resolve,reject){return Promise.resolve(ok([])).then(resolve,reject)}};return query;}
    })};`;
  await page.route("**/npm/@supabase/**", (route) =>
    route.fulfill({ contentType: "application/javascript", body: mock }),
  );
  await page.goto("/");
  await expect(page.locator("#game")).toBeVisible();
  const game = page.frameLocator("#game");
  await game
    .locator(".top-nav")
    .getByRole("link", { name: "Galaxy Atlas", exact: true })
    .click();
  const atlas = game.frameLocator("#galaxy-chart");
  await expect(atlas.locator("html")).toHaveAttribute("data-app-ready", "true");
  await expect(page.locator(".portal-header")).toBeHidden();
  await expect(page.locator(".workspace-tools")).toBeHidden();
  await expect(game.locator("#atlas-loading")).toBeHidden();
  expect(await page.locator("#game").boundingBox()).toEqual({
    x: 0,
    y: 0,
    width: 1440,
    height: 1000,
  });
  await expect(page.locator("html")).not.toHaveAttribute(
    "data-transitioning",
    "true",
  );
  await expect(game.locator("html")).not.toHaveAttribute(
    "data-transitioning",
    "true",
  );
  await page.screenshot({
    path: "test-results/portal-immersive-atlas.png",
    animations: "disabled",
  });
  await atlas.locator("#exit-atlas").click();
  await expect(game.locator("#rulebook-view")).toBeVisible();
  await expect(page.locator(".portal-header")).toBeVisible();
  await expect(page.locator(".workspace-tools")).toBeVisible();
});
