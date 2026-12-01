type Transition = {
  finished: Promise<void>;
  ready: Promise<void>;
  updateCallbackDone: Promise<void>;
  skipTransition: () => void;
};
type TransitionDocument = Document & {
  startViewTransition?: (update: () => void) => Transition;
};
let current: Transition | undefined;
let updating = false;

/** Capture the outgoing view before an atomic UI change; cancel stale navigation. */
export function transitionView(update: () => void) {
  const doc = document as TransitionDocument;
  if (
    updating ||
    !doc.startViewTransition ||
    document.hidden ||
    matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    update();
    return;
  }
  current?.skipTransition();
  document.documentElement.dataset.transitioning = "true";
  current = doc.startViewTransition(() => {
    updating = true;
    try {
      update();
    } finally {
      updating = false;
    }
  });
  const active = current;
  // Rapid navigation can legitimately skip a snapshot before it becomes ready.
  void active.ready.catch(() => {});
  void active.updateCallbackDone.catch((error) =>
    console.error("Interface transition failed", error),
  );
  void active.finished
    .catch(() => {})
    .finally(() => {
      if (current === active) {
        current = undefined;
        delete document.documentElement.dataset.transitioning;
      }
    });
}

export function finishBoot() {
  document.documentElement.dataset.appReady = "true";
  const boot = document.getElementById("app-boot");
  if (!boot) return;
  boot.classList.add("is-ready");
  boot.setAttribute("aria-hidden", "true");
  boot.addEventListener("transitionend", () => boot.remove(), { once: true });
  window.setTimeout(() => boot.remove(), 650);
}
