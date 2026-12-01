import * as THREE from "three";

/** Some integrated GPUs reject multisampled contexts but can render without AA. */
export function createAtlasRenderer() {
  let failure: unknown;
  for (const antialias of [true, false]) {
    const canvas = document.createElement("canvas");
    try {
      const renderer = new THREE.WebGLRenderer({
        canvas,
        antialias,
        alpha: false,
        powerPreference: antialias ? "default" : "low-power",
      });
      renderer.setPixelRatio(
        antialias ? Math.min(devicePixelRatio || 1, 1.5) : 1,
      );
      return renderer;
    } catch (error) {
      failure = error;
      // Release a partially initialized context before trying another one.
      canvas
        .getContext("webgl2")
        ?.getExtension("WEBGL_lose_context")
        ?.loseContext();
    }
  }
  console.warn("Atlas WebGL2 context creation failed", failure);
  throw new Error("ATLAS_WEBGL_UNAVAILABLE");
}
