export default function ContractsView() {
  return (
    <section
      id={"contracts-view"}
      className={"tool-view"}
      hidden
      aria-labelledby={"contract-title"}
    >
      {"\n  "}
      <div className={"contract-banner"}>
        <img id={"contract-banner-art"} alt={""} aria-hidden={"true"} />
        {"\n    "}
        <div>
          <p className={"eyebrow"}>{"ASTARI GEMINI"}</p>
          <h1 id={"contract-title"}>{"Contract network"}</h1>
          <p>
            {
              "Find available missions by contractor or location. Select a contract to read its briefing."
            }
          </p>
        </div>
        {"\n    "}
        <div className={"contract-banner-actions"}>
          <a className={"button"} href={"#atlas"}>
            {"Galaxy Atlas"}
          </a>
          <button id={"contract-admin"} type={"button"} disabled>
            {"Admin access"}
          </button>
        </div>
        {"\n  "}
      </div>
      {"\n  "}
      <div
        id={"contract-notice"}
        role={"status"}
        className={"contract-notice"}
      ></div>
      {"\n  "}
      <div
        className={"contract-roster"}
        id={"contract-roster"}
        aria-label={"Mission contractors"}
      ></div>
      {"\n  "}
      <div className={"contract-toolbar"}>
        {"\n    "}
        <label>
          {"Search contracts"}
          <input
            id={"contract-search"}
            type={"search"}
            placeholder={"Title, system, planet…"}
          />
        </label>
        {"\n    "}
        <label>
          {"Status"}
          <select id={"contract-status-filter"}>
            <option value={"Open"}>{"Available"}</option>
            <option value={"accepted"}>{"Accepted by me"}</option>
            <option value={""}>{"All published"}</option>
          </select>
        </label>
        {"\n    "}
        <button id={"contract-all"} type={"button"}>
          {"All contractors"}
        </button>
        {"\n    "}
        <button id={"contract-import"} type={"button"}>
          {"Import mission board"}
        </button>
        <input
          id={"contract-file"}
          type={"file"}
          accept={".json,application/json"}
          hidden
        />
        {"\n  "}
      </div>
      {"\n  "}
      <div id={"contract-list"} className={"contract-list"}></div>
      {"\n  "}
      <section
        id={"contract-editor"}
        className={"panel contract-editor"}
        hidden
      >
        {"\n    "}
        <div className={"contract-section-head"}>
          <h2>{"Admin publishing"}</h2>
          <div>
            <button type={"button"} id={"contract-export"}>
              {"Export signed board"}
            </button>
            <button type={"button"} id={"contract-lock"}>
              {"Lock admin"}
            </button>
          </div>
        </div>
        {"\n    "}
        <p id={"contract-publisher"} className={"hint"}></p>
        <form id={"contract-form"} className={"contract-form"}>
          {"\n      "}
          <h3 id={"contract-form-title"}>{"New mission"}</h3>
          {"\n      "}
          <input type={"hidden"} name={"id"} />
          {"\n      "}
          <label>
            {"Mission title"}
            <input name={"title"} maxLength={120} required />
          </label>
          {"\n      "}
          <label>
            {"Contractor"}
            <select name={"contractor"} required></select>
          </label>
          {"\n      "}
          <label>
            {"Star system"}
            <select name={"system"} required></select>
          </label>
          {"\n      "}
          <label>
            {"Planet"}
            <select name={"planet"}>
              <option value={""}>{"System-wide"}</option>
            </select>
          </label>
          {"\n      "}
          <label>
            {"Difficulty"}
            <select name={"difficulty"}>
              <option>{"Routine"}</option>
              <option>{"Standard"}</option>
              <option>{"High"}</option>
              <option>{"Critical"}</option>
            </select>
          </label>
          {"\n      "}
          <label>
            {"Reward (Cr)"}
            <input
              name={"reward"}
              type={"number"}
              min={"0"}
              max={"999999999"}
              step={"1"}
              defaultValue={"0"}
              required
            />
          </label>
          {"\n      "}
          <label>
            {"Mission type"}
            <input
              name={"type"}
              maxLength={80}
              placeholder={"Survey, recovery, escort…"}
            />
          </label>
          {"\n      "}
          <label>
            {"Status"}
            <select name={"status"}>
              <option>{"Open"}</option>
              <option>{"Closed"}</option>
              <option>{"Completed"}</option>
            </select>
          </label>
          {"\n      "}
          <label className={"contract-wide"}>
            {"Briefing"}
            <textarea
              name={"briefing"}
              rows={4}
              maxLength={6000}
              required
              defaultValue={""}
            ></textarea>
          </label>
          {"\n      "}
          <label className={"contract-wide"}>
            {"Objectives (one per line)"}
            <textarea
              name={"objectives"}
              rows={3}
              maxLength={3000}
              defaultValue={""}
            ></textarea>
          </label>
          {"\n      "}
          <label className={"contract-wide"}>
            {"Additional rewards or requirements"}
            <textarea
              name={"extras"}
              rows={2}
              maxLength={2000}
              defaultValue={""}
            ></textarea>
          </label>
          {"\n      "}
          <div className={"contract-wide contract-buttons"}>
            <button className={"button primary"} type={"submit"}>
              {"Publish mission"}
            </button>
            <button id={"contract-new"} type={"button"}>
              {"Clear form"}
            </button>
          </div>
          {"\n    "}
        </form>
        {"\n    "}
        <details className={"contract-art-settings"}>
          <summary>{"Campaign artwork"}</summary>
          <p>
            {
              "Choose the title artwork or page backdrop. Artwork is included in the signed mission board."
            }
          </p>
          <div id={"contract-art-inputs"}></div>
        </details>
        {"\n  "}
      </section>
      {"\n"}
    </section>
  );
}
