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
          <div className={"controls"}>
            <label className={"gal-pick"}>
              {"Galaxy "}
              <select aria-label={"Choose galaxy"} id={"galaxy-select"}>
                <option value={"0"}>{"Astari Gemini"}</option>
                <option value={"1"}>{"Ilyon Cloud"}</option>
                <option value={"2"}>{"Vesper Crown"}</option>
              </select>
            </label>
            <button
              type={"button"}
              id={"orbit-motion"}
              className={"layer"}
              hidden
            >
              {"Pause orbits"}
            </button>
            <button id={"backchart"} className={"layer"} hidden>
              {"Back to sector"}
            </button>
            <button className={"layer"} data-act={"skyindex"} data-v={"0"}>
              {"Deep sky"}
            </button>
            <button className={"layer"} data-act={"void"} data-v={"0"}>
              {"The Void"}
            </button>
            <button className={"layer"} data-act={"gangs"} data-v={"0"}>
              {"Syndicates"}
            </button>
            <button className={"layer"} hidden id={"layer"}></button>
            <button
              type={"button"}
              id={"map-style"}
              className={"layer"}
              aria-pressed={"false"}
              title={
                "Switch between star symbols and miniature orbital systems"
              }
            >
              {"System icons"}
            </button>
            <button id={"minus"} aria-label={"Zoom out"}>
              {"−"}
            </button>
            <span
              id={"zoom-level"}
              className={"zoom-level"}
              aria-live={"polite"}
            >
              {"100%"}
            </span>
            <button id={"plus"} aria-label={"Zoom in"}>
              {"+"}
            </button>
            <button id={"fit"} aria-label={"Fit map"}>
              {"Fit"}
            </button>
          </div>
        </div>
        <div className={"maparea"}>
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
            {...{hidden: true}}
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
      <aside className={"card aside"}>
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
        </div>
        <div id={"panel"} className={"panel"} aria-live={"polite"}></div>
      </aside>
    </div>
  );
}
