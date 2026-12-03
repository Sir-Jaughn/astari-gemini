import { test, expect } from "@playwright/test";

// Synthetic unlocked snapshots exercise the real renderer without exposing sector codes.
for (const realm of ["void", "antari"] as const) {
  test(`${realm} scenery renders and animates without graphics errors`, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", error => errors.push(error.message));
    page.on("console", message => { if (message.type() === "error") errors.push(message.text()); });
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.goto("/atlas/");
    await expect(page.locator("html")).toHaveAttribute("data-app-ready", "true");
    await page.evaluate(async realm => {
      const { entry } = await fetch("/assets/atlas-3d.json").then(response => response.json());
      const { createSpaceView } = await import("/assets/" + entry);
      document.getElementById("atlas-nav")?.setAttribute("aria-hidden", "true");
      document.getElementById("atlas-dossier")?.setAttribute("aria-hidden", "true");
      const host = document.createElement("div");
      host.id = "realm-preview";
      host.style.cssText = "position:fixed;inset:0;z-index:9999;background:#030811";
      document.body.append(host);
      const view = createSpaceView(host, { onSystem() {}, onPlanet() {}, onError(error: Error) { throw error; } });
      const names = ["Thesuun", "Ithren", "Sovael", "Eneth", "Veythar", "Lumareth", "Atos", "Abode Sector"];
      const systems = names.map((id, i) => {
        const a = -Math.PI * 2 / 3 + i * Math.PI / 3;
        return { id, x: i < 6 ? Math.cos(a) * 300 : i === 6 ? 0 : 690,
          y: i < 6 ? Math.sin(a) * 300 : 0, faction: 4, capital: i === 6,
          selected: false, dim: false, color: "#b695fc", starColor: "#ffe5a0" };
      });
      const lanes = names.slice(0, 6).flatMap((id, i) => [["Atos", id, false], [id, names[(i + 1) % 6], false]]);
      view.setScene({ void: realm === "void", antari: realm === "antari", galactic: false,
        systems: realm === "antari" ? systems : [], lanes, local: null, nebulae: [], motion: true });
      view.setVisible(true);
      (window as any).realmView = view;
    }, realm);
    const canvas = page.locator("#realm-preview canvas");
    await page.bringToFront();
    await expect(canvas).toBeVisible();
    if (realm === "antari") {
      await expect(page.getByRole("button", { name: "Open Atos orbital chart", exact: true })).toBeVisible();
      await expect(page.getByRole("button", { name: "Open Abode Sector orbital chart", exact: true })).toBeVisible();
    }
    const before = await canvas.screenshot();
    expect(errors).toEqual([]);
    await expect.poll(async () => Buffer.compare(before, await canvas.screenshot()), {timeout:15000}).not.toBe(0);
    await page.screenshot({ path: `test-results/${realm}-dimensional-scenery.png` });
    await page.evaluate(() => (window as any).realmView.dispose());
    expect(errors).toEqual([]);
  });
}
