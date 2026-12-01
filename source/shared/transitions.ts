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
let contentSequence = 0,
  contentAnimation: Animation | undefined;

/** Fade the game content without snapshotting its fixed rail and nested atlas iframe. */
function transitionGameContent(update: () => void) {
  const host = document.getElementById("main-content");
  if (!host) {
    update();
    return;
  }
  const sequence = ++contentSequence;
  const opacity = getComputedStyle(host).opacity;
  contentAnimation?.cancel();
  document.documentElement.dataset.transitioning = "true";
  const out = host.animate([{ opacity }, { opacity: 0 }], {
    duration: 110,
    easing: "ease-out",
    fill: "forwards",
  });
  contentAnimation = out;
  void out.finished
    .catch(() => {})
    .then(() => {
      if (sequence !== contentSequence) return;
      updating = true;
      try {
        update();
      } catch (error) {
        console.error("Workspace navigation failed", error);
      } finally {
        updating = false;
        out.cancel();
      }
      const incoming = host.animate([{ opacity: 0 }, { opacity: 1 }], {
        duration: 220,
        easing: "cubic-bezier(.2,.8,.2,1)",
      });
      contentAnimation = incoming;
      return incoming.finished
        .catch(() => {})
        .finally(() => {
          if (sequence === contentSequence) {
            contentAnimation = undefined;
            delete document.documentElement.dataset.transitioning;
          }
        });
    });
}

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
  if (document.body.classList.contains("game-shell")) {
    transitionGameContent(update);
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
