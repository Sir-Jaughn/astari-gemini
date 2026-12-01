/** Presentation-only navigation around the retained game controller. */
export function initializeGameChrome() {
  const nav = document.getElementById("app-navigation")!,
    toggle = document.getElementById("app-nav-toggle")!;
  const media = matchMedia("(max-width: 900px)");
  let open = false;
  function drawer(value: boolean, focus = false) {
    open = value;
    document.body.classList.toggle("nav-expanded", value);
    toggle.setAttribute("aria-expanded", String(value));
    nav.inert = media.matches && !value;
    if (media.matches) nav.setAttribute("aria-hidden", String(!value));
    else nav.removeAttribute("aria-hidden");
    if (focus) toggle.focus();
  }
  function route() {
    document.getElementById("current-section")!.textContent = document.title
      .split(" | ")[0]
      .replace(/ \|.*/, "");
    if (media.matches) drawer(false);
  }
  toggle.onclick = () => drawer(!open);
  document.getElementById("app-nav-close")!.onclick = () => drawer(false, true);
  document.getElementById("nav-scrim")!.onclick = () => drawer(false, true);
  document.addEventListener(
    "keydown",
    (event) => {
      if (event.key === "Escape" && open) {
        event.preventDefault();
        event.stopImmediatePropagation();
        drawer(false, true);
      }
    },
    true,
  );
  window.addEventListener("astari-route-change", route);
  media.addEventListener("change", () => drawer(false));
  document.getElementById("workspace-session")!.textContent =
    window.parent === window ? "Local workspace" : "Campaign workspace";
  route();
  drawer(false);
}
