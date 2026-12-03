export default function CompendiumView() {
  return (
    <section
      id={"compendium-view"}
      className={"tool-view"}
      aria-labelledby={"compendium-title"}
      hidden
    >
      {"\n      "}
      <div className="archive-hero">
        <div><span className="archive-kicker">OSIRIS / REFERENCE CODEX</span>
          <h1 id="compendium-title">Compendium</h1>
          <h2 className="archive-subtitle">Every tool. Every technique.<br /><em>One field advantage.</em></h2>
          <p>Explore equipment, recovery technology, operator disciplines and AI systems. Open any record for its effect, requirements and steps.</p>
          <div className="archive-shortcuts">{[['Medical','Field medicine'],['ability','Operator abilities'],['program','AI programs']].map(([key,label])=><button key={key} type="button" onClick={()=>document.querySelector<HTMLButtonElement>('#collection-list [data-shelf="'+key+'"]')?.click()}>{label}<span aria-hidden="true">↗</span></button>)}</div>
        </div>
        <div className="archive-orbit" aria-hidden="true"><span /><span /><span /><b>AG<br /><small>FIELD CODEX</small></b></div>
        <div className="archive-index-status"><span id="archive-active">All entries</span><strong id="archive-total">Connecting archive</strong><small>SEARCHABLE / FIELD READY</small></div>
      </div>
      {"\n      "}
      <div className={"ag-library"}>
        <aside className={"ag-collections"}>
          <h2>{"Collections"}</h2>
          <nav id={"collection-list"} aria-label={"Compendium shelves"}></nav>
        </aside>
        <div className={"ag-results"}>
          <div className={"input-grid compendium-tools"}>
            {"\n        "}
            <label>
              {"Search "}
              <input
                type={"search"}
                id={"compendium-search"}
                placeholder={
                  "Search names, damage types, skills or descriptions"
                }
              />
            </label>
            {"\n        "}
            <label hidden>
              {"Category "}
              <select id={"compendium-category"}>
                <option value={""}>{"All categories"}</option>
                {"\n          "}
                <option value={"operator-skills"}>{"Operator Skills"}</option>
                <option value={"ai-skills"}>{"AI Skills"}</option>
                {"\n          "}
                <option value={"ability"}>{"Operator Abilities"}</option>
                <option value={"program"}>{"AI Programs"}</option>
                <option value={"equipment"}>{"Equipment"}</option>
                <option value={"ship-module"}>{"Ship Modules"}</option>
                {"\n        "}
                <option value={"enemy"}>{"Enemies"}</option>
              </select>
            </label>
            {"\n        "}
            <label>
              {"Skill situation "}
              <select id={"compendium-intent"}>
                <option value={""}>{"Any situation"}</option>
                <option>{"Rescue"}</option>
                <option>{"Investigation"}</option>
                <option>{"Negotiation"}</option>
                <option>{"Maneuver"}</option>
                <option>{"Combat"}</option>
                <option>{"Systems"}</option>
                <option>{"Anomalies"}</option>
              </select>
            </label>
            {"\n        "}
            <label>
              {"Grade "}
              <select id={"compendium-grade"}>
                <option value={""}>{"All grades"}</option>
                <option>{"Crude"}</option>
                <option>{"Regular"}</option>
                <option>{"Rare"}</option>
                <option>{"Industrial"}</option>
                <option>{"Military"}</option>
                <option>{"Archeo-tech"}</option>
              </select>
            </label>
            <label id={"compendium-native-label"} hidden>
              <input type={"checkbox"} id={"compendium-native"} />
              {"Stock grade only"}
            </label>
            <label id={"enemy-faction-label"} hidden>
              {"Faction"}
              <select id={"enemy-faction"}>
                <option value={""}>{"All factions"}</option>
                <option>{"Agiaphon"}</option>
                <option>{"Antari"}</option>
                <option>{"Kordovahns"}</option>
                <option>{"Solmar"}</option>
                <option>{"Tynareth Republic"}</option>
                <option>{"Vodyani"}</option>
                <option>{"Yivo-Thain"}</option>
              </select>
            </label>
            <label id={"enemy-kind-label"} hidden>
              {"Unit type"}
              <select id={"enemy-kind"}>
                <option value={""}>{"All unit types"}</option>
                <option>{"Battleship"}</option>
                <option>{"Exosuit"}</option>
                <option>{"Hovercraft"}</option>
                <option>{"Mech"}</option>
                <option>{"Soldier"}</option>
                <option>{"Tank"}</option>
                <option>{"Transport ship"}</option>
              </select>
            </label>
            <label hidden id={"facet-label"}>
              {"Refine shelf"}
              <select id={"compendium-facet"}></select>
            </label>
            <label>
              {"Department"}
              <select id={"compendium-department"}></select>
            </label>
            {"\n      "}
          </div>
          {"\n      "}
          <button
            className={"button small"}
            id={"enemy-book-pdf"}
            type={"button"}
            hidden
          >
            {"Download filtered enemies (PDF)"}
          </button>
          <p id={"enemy-export-status"} role={"status"}></p>
          <details id={"enemy-rules"} hidden>
            <summary>{"Running an enemy"}</summary>
            <p>
              {
                "Roll d100 at or below the attack TN to hit. Roll the listed damage dice, add degrees beyond the first and apply protection. Attacks have Pierce 0 unless a rule grants more. Reduce Vitality for a soldier or exosuit pilot and Hull for a vehicle. Security is the difficulty tier for interacting with its systems. Use the threat points with the encounter budget in the rulebook."
              }
            </p>
            <p>
              {
                "Battleships and transports use ship combat. One band of movement changes relative range by one step (Engaged, Near, Far, Distant). Their attack dice measure damage to ship Hull. For a boarding party, use personal-scale enemies aboard the vessel."
              }
            </p>
          </details>
          <div className={"catalog-count-row"}>
            <p id={"compendium-count"} className={"hint"} role={"status"} aria-live="polite" aria-atomic="true"></p>
            <button
              id={"catalog-reset"}
              type={"button"}
              className={"button small"}
              hidden
            >
              {"Clear filters"}
            </button>
          </div>
          {"\n      "}
          <div className={"compendium-grid"} id={"compendium-entries"}></div>
          <div className={"ag-pages"}>
            <button type={"button"} id={"library-prev"}>
              {"Previous"}
            </button>
            <span id={"library-page"}></span>
            <button id={"market-more"} type={"button"}>
              {"Next"}
            </button>
          </div>
        </div>
      </div>
      {"\n    "}
    </section>
  );
}
