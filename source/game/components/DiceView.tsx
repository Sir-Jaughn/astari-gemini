export default function DiceView() {
  return (
    <section
      id={"dice-view"}
      className={"tool-view"}
      aria-labelledby={"dice-title"}
      hidden
    >
      {"\n      "}
      <div className={"tool-heading"}>
        {"\n        "}
        <div>
          <p className={"eyebrow"}>{"TABLE TOOLS"}</p>
          <h1 id={"dice-title"}>{"D100 dice roller"}</h1>
          <p className="page-description">Set your test. Make your move. Know the outcome.</p>
        </div>
        {"\n        "}
        <a className={"text-link"} href={"#tests"}>
          {"Read the d100 rules "}
          <span aria-hidden={"true"}>{"→"}</span>
        </a>
        {"\n      "}
      </div>
      {"\n      \n      "}
      <div className={"dice-grid"}>
        {"\n        "}
        <form className={"panel dice-panel"} id={"dice-form"}>
          {"\n          "}
          <div className={"panel-title"}>
            <div>
              <h2>{"Set the test"}</h2>
              <p id={"dice-context"}>
                {"Roll at or below your target number."}
              </p>
            </div>
            <output id={"target-preview"} className={"target"}></output>
          </div>
          {"\n          "}
          <div className={"input-grid"}>
            {"\n            "}
            <label className={"full"}>
              {"Roll rules "}
              <select name={"rules"}>
                <option value={"gemini"}>{"Astari Gemini"}</option>
                <option value={"ep2"}>{"Eclipse Phase 2e"}</option>
              </select>
            </label>
            {"\n            "}
            <label>
              {"Attribute "}
              <input
                id={"dice-attribute"}
                name={"attribute"}
                type={"number"}
                min={"0"}
                max={"100"}
                defaultValue={"45"}
                required
              />
            </label>
            {"\n            "}
            <label>
              {"Skill training "}
              <select
                id={"dice-training"}
                name={"training"}
                defaultValue={"15"}
              >
                {"\n              "}
                <option value={"0"}>{"Untrained (+0)"}</option>
                <option value={"15"}>{"Trained (+15)"}</option>
                <option value={"25"}>{"Expert (+25)"}</option>
                <option value={"35"}>{"Master (+35)"}</option>
                {"\n            "}
              </select>
            </label>
            {"\n            "}
            <label className={"full"}>
              {"Difficulty "}
              <select name={"difficulty"} defaultValue={"0"}>
                {"\n              "}
                <option value={"20"}>{"Favorable (+20)"}</option>
                <option value={"0"}>{"Standard (+0)"}</option>
                <option value={"-10"}>{"Pressured (−10)"}</option>
                <option value={"-20"}>{"Hard (−20)"}</option>
                <option value={"-30"}>{"Extreme (−30)"}</option>
                {"\n            "}
              </select>
            </label>
            {"\n            "}
            <label>
              {"Bonuses "}
              <input
                name={"bonuses"}
                type={"number"}
                min={"0"}
                max={"300"}
                defaultValue={"0"}
                required
              />
            </label>
            {"\n            "}
            <label>
              {"Penalties "}
              <input
                name={"penalties"}
                type={"number"}
                min={"0"}
                max={"300"}
                defaultValue={"0"}
                required
              />
            </label>
            {"\n            "}
            <label>
              {"Bonus dice "}
              <select name={"bonusDice"}>
                <option value={"0"}>{"0"}</option>
                <option value={"1"}>{"1"}</option>
                <option value={"2"}>{"2"}</option>
              </select>
            </label>
            {"\n            "}
            <label>
              {"Penalty dice "}
              <select name={"penaltyDice"}>
                <option value={"0"}>{"0"}</option>
                <option value={"1"}>{"1"}</option>
                <option value={"2"}>{"2"}</option>
              </select>
            </label>
            {"\n          "}
          </div>
          {"\n          "}
          <p className={"hint"} id={"dice-rules-hint"}>
            {
              "Enter penalties as positive numbers. Situational bonuses are capped at +30."
            }
          </p>
          {"\n          "}
          <div className={"dice-options"}>
            {"\n            "}
            <label className={"check"}>
              <input type={"checkbox"} name={"opposed"} id={"dice-opposed"} />
              {" Opposed test"}
            </label>
            {"\n            "}
            <label className={"check"}>
              <input
                type={"checkbox"}
                name={"damageEnabled"}
                id={"dice-damage"}
              />
              {" Calculate hit damage"}
            </label>
            {"\n          "}
          </div>
          {"\n          "}
          <fieldset
            id={"opponent-fields"}
            className={"sub-panel"}
            hidden
            disabled
          >
            {"\n            "}
            <legend>{"Defender"}</legend>
            {"\n            "}
            <label>
              {"Defender target number "}
              <input
                name={"defender"}
                type={"number"}
                min={"5"}
                max={"95"}
                defaultValue={"55"}
                required
              />
            </label>
            {"\n          "}
          </fieldset>
          {"\n          "}
          <fieldset
            id={"damage-fields"}
            className={"sub-panel"}
            hidden
            disabled
          >
            {"\n            "}
            <legend>{"Damage"}</legend>
            {"\n            "}
            <div className={"input-grid"}>
              {"\n              "}
              <label className={"full"}>
                {"Weapon or damaging ability "}
                <select id={"weapon-select"}>
                  <option value={""}>{"Custom attack"}</option>
                </select>
              </label>
              {"\n              "}
              <label>
                {"Damage dice"}
                <input
                  name={"damageDice"}
                  required
                  pattern={
                    "(?:[1-9]|1[0-9]|20)d(?:4|6|8|10|12|20)(?:[+\\-][0-9]{1,2})?"
                  }
                  title={"For example 1d8 or 2d6+1"}
                  defaultValue={"1d10"}
                />
              </label>
              <label>
                {"Damage type"}
                <select name={"damageType"} defaultValue={"Piercing"}>
                  <option>{"Blunt"}</option>
                  <option>{"Piercing"}</option>
                  <option>{"Slashing"}</option>
                  <option>{"Burning"}</option>
                  <option>{"Acid"}</option>
                  <option>{"Lightning"}</option>
                  <option>{"Cold"}</option>
                  <option>{"Force"}</option>
                  <option>{"Neural"}</option>
                  <option>{"Digital"}</option>
                  <option>{"Plasma"}</option>
                  <option>{"Ion"}</option>
                  <option>{"Gravitic"}</option>
                </select>
              </label>
              <input type={"hidden"} name={"base"} defaultValue={"5"} />
              {"\n              "}
              <label>
                {"Damage bonus "}
                <input
                  name={"damageBonus"}
                  type={"number"}
                  min={"-100"}
                  max={"100"}
                  defaultValue={"0"}
                  required
                />
              </label>
              {"\n              "}
              <label>
                {"Target Armor "}
                <input
                  name={"armor"}
                  type={"number"}
                  min={"0"}
                  max={"999"}
                  defaultValue={"1"}
                  required
                />
              </label>
              {"\n              "}
              <label>
                {"Pierce "}
                <input
                  name={"pierce"}
                  type={"number"}
                  min={"0"}
                  max={"50"}
                  defaultValue={"0"}
                  required
                />
              </label>
              {"\n              "}
              <label>
                {"Armor construction"}
                <select name={"construction"}>
                  <option>{"Standard"}</option>
                  <option>{"Weave"}</option>
                  <option>{"Plate"}</option>
                  <option>{"Thermal"}</option>
                  <option>{"Insulated"}</option>
                </select>
              </label>
              <label>
                {"Covering shield"}
                <select name={"mechanism"}>
                  <option value={""}>{"None / outside arc"}</option>
                  <option>{"Kinetic"}</option>
                  <option>{"Energy"}</option>
                </select>
              </label>
              <label>
                {"Shield pool left"}
                <input
                  type={"number"}
                  name={"pool"}
                  min={"0"}
                  max={"999"}
                  defaultValue={"0"}
                />
              </label>
              <label className={"check"}>
                <input name={"innateDefense"} type={"checkbox"} />
                {" Target Armor is innate mental protection"}
              </label>
              <label className={"check"}>
                <input name={"matchedAmmo"} type={"checkbox"} />
                {" Loaded counter-ammunition matches construction"}
              </label>
              <input name={"neural"} type={"hidden"} />
              <label>
                {"Degrees on confirmed hit"}
                <input
                  name={"confirmedDegrees"}
                  type={"number"}
                  min={"1"}
                  max={"3"}
                  defaultValue={"1"}
                />
              </label>
              <button type={"button"} id={"confirmed-damage"}>
                {"Roll damage for a confirmed hit"}
              </button>
              {"\n            "}
            </div>
            {"\n          "}
          </fieldset>
          {"\n          "}
          <button type={"submit"} className={"button primary roll-button"}>
            {"Roll d100"}
          </button>
          {"\n        "}
        </form>
        {"\n        "}
        <div className={"dice-side"}>
          {"\n          "}
          <section
            id={"roll-result"}
            className={"panel result-panel"}
            aria-label={"Roll result"}
            aria-live={"polite"}
            aria-atomic={"true"}
          >
            {"\n            "}
            <p className={"eyebrow"}>{"D100 RESULT"}</p>
            <div className={"roll-number"}>{"—"}</div>
            <p className={"muted"}>
              {"The result and degrees of success appear here."}
            </p>
            {"\n          "}
          </section>
          {"\n          "}
          <section
            className={"panel history-panel"}
            aria-labelledby={"history-title"}
          >
            <h2 id={"history-title"}>{"Recent rolls"}</h2>
            <ol id={"roll-history"}>
              <li className={"muted"}>{"No rolls yet."}</li>
            </ol>
          </section>
          {"\n        "}
        </div>
        {"\n      "}
      </div>
      {"\n    "}
    </section>
  );
}
