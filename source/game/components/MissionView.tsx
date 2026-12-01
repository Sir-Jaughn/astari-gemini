export default function MissionView() {
  return (
    <section
      id={"mission-view"}
      className={"tool-view"}
      hidden
      aria-labelledby={"mission-title"}
    >
      <div className={"tool-heading"}>
        {"\n       "}
        <div>
          <p className={"eyebrow"}>{"GM Command"}</p>
          <h1 id={"mission-title"}>{"Mission display"}</h1>
        </div>
      </div>
      {"\n       "}
      <div id={"mission-console"} className={"mission-grid"}></div>
    </section>
  );
}
