import {
  finishBoot,
  installPageMotion,
  require_client,
  require_react_dom
} from "./chunk-5XQINEFU.js";
import {
  __toESM
} from "./chunk-NWFXF4UX.js";

// source/shared/mount.tsx
var import_client = __toESM(require_client(), 1);
var import_react_dom = __toESM(require_react_dom(), 1);
function mountControllerPage(layout, initialize) {
  const host = document.getElementById("root");
  if (!host) throw new Error("Missing application mount point");
  const root = (0, import_client.createRoot)(host);
  try {
    (0, import_react_dom.flushSync)(() => root.render(layout));
    initialize();
    installPageMotion();
    window.dispatchEvent(new Event("astari-ready"));
    finishBoot();
  } catch (error) {
    document.getElementById("app-boot")?.remove();
    console.error("Astari Gemini failed to start", error);
    const alert = document.createElement("div");
    alert.setAttribute("role", "alert");
    alert.className = "startup-error";
    alert.textContent = "The interface could not finish loading. Reload the page to try again.";
    host.prepend(alert);
  }
}

export {
  mountControllerPage
};
