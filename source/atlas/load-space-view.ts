/** Recover when an open Atlas still references a chunk from an earlier deployment. */
export async function loadSpaceView() {
  try {
    return await import("./space-view");
  } catch {
    const manifestUrl = new URL("../assets/atlas-3d.json", import.meta.url);
    // A new URL also avoids the browser's cached rejection of a failed module import.
    manifestUrl.searchParams.set("refresh", String(Date.now()));
    const response = await fetch(manifestUrl, { cache: "no-store" });
    if (!response.ok) throw new Error("ATLAS_MODULE_LOAD_FAILED");
    const manifest: unknown = await response.json();
    const entry = (manifest as { entry?: unknown } | null)?.entry;
    if (typeof entry !== "string" || !/^chunks\/space-view-[A-Z0-9]{8}\.js$/.test(entry))
      throw new Error("ATLAS_MODULE_LOAD_FAILED");
    const moduleUrl = new URL(entry, manifestUrl);
    moduleUrl.searchParams.set("retry", crypto.randomUUID());
    const module = await import(moduleUrl.href) as typeof import("./space-view");
    if (typeof module.createSpaceView !== "function")
      throw new Error("ATLAS_MODULE_LOAD_FAILED");
    return module;
  }
}
