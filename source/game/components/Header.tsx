import SessionControls from "../../shared/SessionControls";
import Icon, { type IconName } from "../../shared/Icon";
const groups: {
  label: string;
  items: { id: string; name: string; icon: IconName }[];
}[] = [
  {
    label: "CAMPAIGN",
    items: [
      { id: "rulebook", name: "Rulebook", icon: "book" },
      { id: "dice", name: "Dice roller", icon: "dice" },
      { id: "characters", name: "Characters", icon: "crew" },
      { id: "contracts", name: "Contracts", icon: "contracts" },
    ],
  },
  {
    label: "OPERATIONS",
    items: [
      { id: "shipyard", name: "Shipyard", icon: "ship" },
      { id: "bank", name: "Wallet & Bank", icon: "bank" },
      { id: "shop", name: "Equipment shop", icon: "shop" },
    ],
  },
  {
    label: "DISCOVER",
    items: [
      { id: "compendium", name: "Compendium", icon: "library" },
      { id: "atlas", name: "Galaxy Atlas", icon: "orbit" },
    ],
  },
];
export default function Header() {
  return (
    <>
      <div id="nav-scrim" className="nav-scrim" aria-hidden="true" />
      <header className="topbar" id="app-navigation">
        <div className="top-inner">
          <div className="nav-brand-row">
            <a className="brand" href="#rulebook">
              <img
                className="ag-gemini-brand"
                alt=""
                src="assets/images/a1874b92224764efb260.svg"
              />
              <span>
                <strong>Astari Gemini</strong>
                <small>THE OSIRIS CAMPAIGN</small>
              </span>
            </a>
            <button
              type="button"
              id="app-nav-close"
              className="icon-button"
              aria-label="Close navigation"
            >
              <Icon name="close" />
            </button>
          </div>
          <button
            type="button"
            id="search-open"
            aria-label="Search campaign"
            aria-keyshortcuts="/ Control+k Meta+k"
            className="search-button"
          >
            <Icon name="search" size={16} />
            <span>Search anything</span>
            <kbd>/</kbd>
          </button>
          <nav className="top-nav" aria-label="Tools">
            {groups.map((group) => (
              <div className="nav-group" key={group.label}>
                <p className="nav-group-label">{group.label}</p>
                {group.items.map((item) => (
                  <a
                    key={item.id}
                    href={"#" + item.id}
                    data-view-link={item.id}
                    aria-current={item.id === "rulebook" ? "page" : undefined}
                  >
                    <Icon name={item.icon} />
                    <span>{item.name}</span>
                    <span className="nav-active-dot" aria-hidden="true" />
                  </a>
                ))}
              </div>
            ))}
          </nav>
          <button
            type="button"
            data-open-fleet=""
            data-legacy-services=""
            hidden
          >
            Fleet services
          </button>
          <label className="tool-switch">
            <span className="visually-hidden">Open a tool</span>
            <select id="mobile-tool">
              {groups
                .flatMap((group) => group.items)
                .map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.name}
                  </option>
                ))}
            </select>
          </label>
          <div className="nav-footer">
            <span className="session-orbit" aria-hidden="true" />
            <div>
              <strong>D100 SYSTEM · v0.36.0</strong>
              <span>Ready for your next chapter.</span>
            </div>
          </div>
        </div>
      </header>
      <div className="workspace-topline">
        <button
          type="button"
          id="app-nav-toggle"
          className="icon-button"
          aria-label="Open navigation"
          aria-controls="app-navigation"
          aria-expanded="false"
        >
          <Icon name="menu" />
        </button>
        <div className="workspace-breadcrumb">
          <span>Workspace</span>
          <span aria-hidden="true">/</span>
          <strong id="current-section">Rulebook</strong>
        </div>
        <SessionControls />
        <span className="workspace-session">
          <i aria-hidden="true" />
          <span id="workspace-session">Local workspace</span>
        </span>
      </div>
    </>
  );
}
