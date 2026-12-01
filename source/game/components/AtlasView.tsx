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
        src={"atlas/index.html?v=0.35.9"}
      ></iframe>
    </section>
  );
}
