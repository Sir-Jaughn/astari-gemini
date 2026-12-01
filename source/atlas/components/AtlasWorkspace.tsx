export default function AtlasWorkspace() {
  return (
    <div className={"workspace"}>
      <section className={"card chart"}>
        <div className={"topline"}>
          <div className={"chart-heading"}>
            <span className={"online-dot"} aria-hidden={"true"}></span>
            <b className={"mono"} id={"chartTitle"}>
              {"Known galaxy"}
            </b>
          </div>
        </div>
        <div className={"maparea"}>
          <div
            id="space-loading"
            className="space-loading"
            role="status"
            hidden
          >
            <span className="uplink-orbit" aria-hidden="true">
              ✦
            </span>
            <span>INITIALIZING SPATIAL VIEW</span>
          </div>
          <div id="space-view" className="space-view" hidden></div>
          <div id="space-hud" className="space-hud" hidden>
            <span className="space-kicker">SPATIAL ATLAS</span>
            <span id="space-caption">
              Drag to orbit · Scroll to zoom · Right-drag to pan
            </span>
            <small>Schematic positions · Not to scale</small>
          </div>
          <div id="space-tools" className="space-tools" hidden>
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
          <p
            id="space-status"
            className="space-status"
            role="status"
            hidden
          ></p>
          <div className={"map-corner"} aria-hidden={"true"}>
            <span>{"✦"}</span>
            {" STELLAR CARTOGRAPHY"}
            <br />
            <small>{"ASTARI NAVIGATION NETWORK"}</small>
          </div>
          <canvas id={"sky"} aria-hidden={"true"}></canvas>
          <svg
            viewBox={"0 0 1020 620"}
            id={"map"}
            aria-label={"Interactive system chart"}
          >
            <g id={"plot"}></g>
          </svg>
          <svg
            {...{ hidden: true }}
            id={"field"}
            viewBox={"0 0 1000 620"}
            aria-label={"Orbital diagram"}
          ></svg>
        </div>
        <div className={"bottomline"}>
          <div className={"legend"} id={"galaxy-legend"}>
            <span>
              <i></i>
              {"Jump lane"}
            </span>
            <span>
              <i className={"dash"}></i>
              {"War front crossing"}
            </span>
            <span>{"⊞ Orbital port"}</span>
            <span>{"◎ Faction seat"}</span>
            <span>{"◇ Unverified contact"}</span>
          </div>
          <span className={"readout muted"} id={"count"}></span>
        </div>
      </section>
      <aside
        className={"card aside"}
        id="atlas-dossier"
        aria-label="System dossier"
      >
        <div className={"topline"}>
          <div className={"register-heading"}>
            <span className={"register-icon"} aria-hidden={"true"}>
              {"▤"}
            </span>
            <b className={"mono"}>{"System dossier"}</b>
          </div>
          <button
            type={"button"}
            id={"dock-register"}
            title={"Move the field register to the other side"}
          >
            {"Dock left"}
          </button>
          <button id={"index"} className={"layer"}>
            {"Browse index"}
          </button>
          <button type="button" id="dossier-close" aria-label="Hide dossier">
            ×
          </button>
        </div>
        <div id={"panel"} className={"panel"} aria-live={"polite"}></div>
      </aside>
    </div>
  );
}
