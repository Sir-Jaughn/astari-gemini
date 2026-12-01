import { useEffect } from "react";

/** Animate revealed views without changing routing, focus, or layout. */
export function installPageMotion(): () => void {
  const preference = matchMedia("(prefers-reduced-motion: reduce)");
  const running = new Set<Animation>();
  function reveal(element: HTMLElement) {
    if (
      preference.matches ||
      element.hidden ||
      !element.getClientRects().length
    )
      return;
    const animation = element.animate(
      [
        { opacity: 0, transform: "translateY(7px)" },
        { opacity: 1, transform: "translateY(0)" },
      ],
      { duration: 180, easing: "ease-out" },
    );
    running.add(animation);
    void animation.finished
      .catch(() => {})
      .finally(() => running.delete(animation));
  }
  const observer = new MutationObserver((records) => {
    for (const record of records) {
      const element = record.target;
      if (
        element instanceof HTMLElement &&
        element.matches('section[id$="-view"], .access, .waiting, .admin-panel')
      )
        reveal(element);
    }
  });
  observer.observe(document.getElementById("root")!, {
    subtree: true,
    attributes: true,
    attributeFilter: ["hidden"],
  });
  const cancel = () => {
    for (const animation of running) animation.cancel();
  };
  preference.addEventListener("change", cancel);
  return () => {
    observer.disconnect();
    preference.removeEventListener("change", cancel);
    cancel();
  };
}

export function usePageMotion() {
  useEffect(installPageMotion, []);
}
