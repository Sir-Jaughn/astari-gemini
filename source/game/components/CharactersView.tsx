export default function CharactersView() {
  return (
    <section
      id={"characters-view"}
      className={"tool-view"}
      aria-labelledby={"characters-title"}
      hidden
    >
      {"\n      "}
      <div className={"tool-heading"}>
        {"\n        "}
        <div>
          <p className={"eyebrow"}>{"TABLE TOOLS"}</p>
          <h1 id={"characters-title"}>{"Character sheets"}</h1>
        </div>
        {"\n        "}
        <div className={"sheet-tools"}>
          {"\n          "}
          <button
            type={"button"}
            className={"button small"}
            id={"import-button"}
          >
            {"Import"}
          </button>
          {"\n          "}
          <label className={"check"}>
            <input type={"checkbox"} id={"include-art"} />
            {" Include artwork in JSON"}
          </label>
          <button
            type={"button"}
            className={"button small"}
            id={"export-button"}
            disabled
          >
            {"Export JSON"}
          </button>
          <button className={"button small"} id={"sheet-pdf"} type={"button"}>
            {"Download PDF"}
          </button>
          {"\n          "}
          <input
            type={"file"}
            id={"import-input"}
            accept={".json,application/json"}
            hidden
          />
          {"\n        "}
        </div>
        {"\n      "}
      </div>
      {"\n      "}
      <div className={"sheet-grid"}>
        {"\n        "}
        <aside className={"panel profiles"} aria-label={"Saved characters"}>
          {"\n          "}
          <h2>{"Profiles"}</h2>
          {"\n          "}
          <div className={"profile-add"}>
            <button type={"button"} className={"button small"} id={"new-crew"}>
              {"New Operator"}
            </button>
            <button type={"button"} className={"button small"} id={"new-ai"}>
              {"New AI"}
            </button>
            <button
              type={"button"}
              className={"button small"}
              id={"new-overseer"}
            >
              {"New Overseer"}
            </button>
          </div>
          {"\n          "}
          <div id={"profiles"} className={"profile-list"}></div>
          {"\n          "}
          <div className={"sample-actions"}>
            {"\n            "}
            <button type={"button"} className={"link-button"} id={"load-lio"}>
              {"Load Lio"}
            </button>
            {"\n            "}
            <button type={"button"} className={"link-button"} id={"load-mica"}>
              {"Load Mica"}
            </button>
            {"\n          "}
          </div>
          {"\n          "}
          <p className={"hint"} id={"storage-status"}>
            {"Characters save in this browser."}
          </p>
          {"\n        "}
        </aside>
        {"\n        "}
        <section
          className={"panel sheet-panel"}
          id={"sheet-panel"}
          aria-label={"Character sheet"}
        >
          {"\n          "}
          <div id={"sheet-content"}>
            <h2>{"No character selected"}</h2>
            <p className={"muted"}>
              {
                "Choose New Operator, New AI, or New Overseer above, or load a ready-to-play profile from the starter mission."
              }
            </p>
          </div>
          {"\n        "}
        </section>
        {"\n      "}
      </div>
      {"\n      "}
      <p id={"sheet-status"} className={"tool-status"} role={"status"}></p>
      {"\n    "}
    </section>
  );
}
