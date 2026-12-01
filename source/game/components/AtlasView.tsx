export default function AtlasView() {
  return (
    <section id={"atlas-view"} aria-label={"Astari Gemini Galaxy Atlas"} hidden>
      <div className={"atlas-exitbar"}>
        <button
          type={"button"}
          id={"atlas-back"}
          aria-label={"Back to previous page"}
        >
          <span aria-hidden={"true"}>{"←"}</span>
          {" Back"}
        </button>
      </div>
      <iframe
        id={"galaxy-chart"}
        loading={"eager"}
        title={"Interactive Astari Gemini Galaxy Atlas"}
        src={"atlas/index.html?v=0.36.0"}
      ></iframe>
      <div id="atlas-loading" className="frame-loading" role="status">
        <span className="uplink-orbit" aria-hidden="true">
          ✦
        </span>
        <span>CHARTING KNOWN SPACE</span>
        <div className="uplink-track" aria-hidden="true" />
        <small>Loading the navigation archive</small>
      </div>
    </section>
  );
}
