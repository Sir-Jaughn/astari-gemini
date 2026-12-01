import { createRoot } from "react-dom/client";
import { flushSync } from "react-dom";
import type { ReactNode } from "react";
import { installPageMotion } from "./motion";
import { finishBoot } from "./transitions";
/** Commit the stable React shell before the existing controller reads its IDs. */
export function mountControllerPage(layout: ReactNode, initialize: () => void) {
  const host = document.getElementById("root");
  if (!host) throw new Error("Missing application mount point");
  const root = createRoot(host);
  try {
    flushSync(() => root.render(layout));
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
    alert.textContent =
      "The interface could not finish loading. Reload the page to try again.";
    host.prepend(alert);
  }
}
