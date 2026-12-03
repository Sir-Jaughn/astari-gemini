/** Presentation-only navigation around the retained game controller. */
export function initializeGameChrome() {
  const nav = document.getElementById("app-navigation")!,
    toggle = document.getElementById("app-nav-toggle")!;
  const media = matchMedia("(max-width: 900px)");
  const main = document.getElementById("main-content")!;
  const topLine = document.querySelector<HTMLElement>(".workspace-topline")!;
  let open = false;
  function drawer(value: boolean, focus = false) {
    open = value;
    document.body.classList.toggle("nav-expanded", value);
    toggle.setAttribute("aria-expanded", String(value));
    nav.inert = media.matches && !value;
    main.inert = topLine.inert = media.matches && value;
    if (media.matches) nav.setAttribute("aria-hidden", String(!value));
    else nav.removeAttribute("aria-hidden");
    if (focus) toggle.focus();
    else if (media.matches && value) requestAnimationFrame(() => {
      // Wait for visibility and the slide-in transition before moving focus.
      void Promise.all(nav.getAnimations().map(animation=>animation.finished.catch(()=>{}))).then(()=>{
        if (open) document.getElementById("app-nav-close")!.focus();
      });
    });
  }
  function route() {
    document.getElementById("current-section")!.textContent = document.title
      .split(" | ")[0]
      .replace(/ \|.*/, "");
    if (media.matches) {
      const wasOpen = open;
      drawer(false);
      if (wasOpen) {
        const heading = main.querySelector<HTMLElement>('.tool-view:not([hidden]) h1, .article:not([hidden]) h1');
        if (heading) { heading.tabIndex = -1; heading.focus({preventScroll:true}); }
        else main.focus({preventScroll:true});
      }
    }
  }
  toggle.onclick = () => drawer(!open);
  document.getElementById("app-nav-close")!.onclick = () => drawer(false, true);
  document.getElementById("nav-scrim")!.onclick = () => drawer(false, true);
  nav.addEventListener('click',event=>{
    const link=(event.target as Element).closest<HTMLAnchorElement>('a[data-view-link]');
    if (media.matches && open && link?.hash === location.hash) route();
  });
  document.addEventListener(
    "keydown",
    (event) => {
      if (event.key === "Tab" && open && media.matches) {
        const controls = [...nav.querySelectorAll<HTMLElement>('a[href],button:not([disabled]),input,select,summary')].filter(element=>element.getClientRects().length>0);
        const first = controls[0], last = controls[controls.length-1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
      }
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
