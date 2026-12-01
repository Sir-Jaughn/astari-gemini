import Masthead from "./Masthead";
import Filters from "./Filters";
import AtlasWorkspace from "./AtlasWorkspace";
import Keybox from "./Keybox";
import Voidbox from "./Voidbox";
import AtlasControls from "./AtlasControls";
export default function Main() {
  return (
    <main className={"layout"}>
      <AtlasWorkspace />
      <aside
        className="nav-console"
        id="atlas-nav"
        aria-label="Atlas navigation"
      >
        <div className="nav-top">
          <div className="console-heading">
            <span className="console-mark" aria-hidden="true">
              ✦
            </span>
            <span>NAVIGATION CONSOLE</span>
            <button type="button" id="nav-close" aria-label="Hide navigation">
              ×
            </button>
          </div>
          <Masthead />
        </div>
        <div className="nav-scroll">
          <section className="console-section">
            <h2>Chart controls</h2>
            <AtlasControls />
          </section>
          <section className="console-section faction-section">
            <h2>Allegiances</h2>
            <Filters />
          </section>
          <section className="console-section access-section">
            <h2>Restricted charts</h2>
            <Keybox />
            <Voidbox />
          </section>
        </div>
        <button type="button" id="exit-atlas" className="return-workspace">
          ← Return to rulebook
        </button>
        <div className="console-footnote">
          <span className="online-dot" aria-hidden="true" />
          ASTARI NAVIGATION NETWORK
        </div>
      </aside>
      <button
        type="button"
        id="atlas-back-button"
        className="atlas-back-button"
        aria-label="Back to rulebook"
      >
        ← Back
      </button>
      <div className="atlas-commandbar">
        <button
          type="button"
          id="nav-toggle"
          className="atlas-launcher nav-launcher"
          aria-controls="atlas-nav"
          aria-expanded="true"
        >
          ✦ Navigation
        </button>
        <div
          id="space-tools"
          className="space-tools"
          hidden
          aria-label="3D camera controls"
        >
          <button type="button" id="space-minus" aria-label="Zoom out in 3D">
            −
          </button>
          <button type="button" id="space-plus" aria-label="Zoom in in 3D">
            +
          </button>
          <button type="button" id="space-fit">
            Reset camera
          </button>
        </div>
        <button
          type="button"
          id="dossier-toggle"
          className="atlas-launcher dossier-launcher"
          aria-controls="atlas-dossier"
          aria-expanded="true"
        >
          System dossier
        </button>
      </div>
    </main>
  );
}
