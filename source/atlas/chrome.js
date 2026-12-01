/** Floating atlas panels. Map data and access gates stay in the existing controller. */
export function initializeAtlasChrome() {
  const layout = document.querySelector(".layout");
  const nav = document.getElementById("atlas-nav"),
    dossier = document.getElementById("atlas-dossier");
  const navButton = document.getElementById("nav-toggle"),
    dossierButton = document.getElementById("dossier-toggle");
  const mobile = matchMedia("(max-width: 800px)");
  let navOpen = !mobile.matches,
    dossierOpen = !mobile.matches;
  function update() {
    layout.classList.toggle("nav-open", navOpen);
    layout.classList.toggle("dossier-open", dossierOpen);
    nav.inert = !navOpen;
    dossier.inert = !dossierOpen;
    nav.setAttribute("aria-hidden", String(!navOpen));
    dossier.setAttribute("aria-hidden", String(!dossierOpen));
    navButton.setAttribute("aria-expanded", String(navOpen));
    dossierButton.setAttribute("aria-expanded", String(dossierOpen));
    document.dispatchEvent(new Event("astari-atlas-panels"));
  }
  function toggleNav(value) {
    navOpen = value;
    if (value && mobile.matches) dossierOpen = false;
    update();
  }
  function toggleDossier(value) {
    dossierOpen = value;
    if (value && mobile.matches) navOpen = false;
    update();
  }
  navButton.onclick = () => toggleNav(!navOpen);
  dossierButton.onclick = () => toggleDossier(!dossierOpen);
  document.getElementById("nav-close").onclick = () => {
    toggleNav(false);
    navButton.focus();
  };
  document.getElementById("dossier-close").onclick = () => {
    toggleDossier(false);
    dossierButton.focus();
  };
  document.addEventListener("astari-atlas-select", () => toggleDossier(true));
  mobile.addEventListener("change", () => {
    navOpen = dossierOpen = !mobile.matches;
    update();
  });
  document.addEventListener(
    "keydown",
    (event) => {
      if (
        event.key !== "Escape" ||
        !mobile.matches ||
        (!navOpen && !dossierOpen)
      )
        return;
      event.stopImmediatePropagation();
      event.preventDefault();
      navOpen = dossierOpen = false;
      update();
      navButton.focus();
    },
    true,
  );
  update();
}
