export default function WeaponDialog() {
  return (
    <dialog id={"weapon-dialog"} aria-labelledby={"weapon-title"}>
      {"\n    "}
      <form id={"weapon-form"}>
        {"\n      "}
        <div className={"dialog-head"}>
          <h2 id={"weapon-title"}>{"Create weapon"}</h2>
          <button
            className={"button small"}
            id={"weapon-cancel"}
            type={"button"}
          >
            {"Cancel"}
          </button>
        </div>
        {"\n      "}
        <div className={"input-grid"}>
          {"\n        "}
          <label className={"full"}>
            {"Weapon name "}
            <input name={"name"} required maxLength={90} />
          </label>
          {"\n        "}
          <label>
            {"Quality "}
            <select name={"quality"}>
              <option>{"Crude"}</option>
              <option>{"Regular"}</option>
              <option>{"Rare"}</option>
              <option>{"Industrial"}</option>
              <option>{"Military"}</option>
              <option>{"Archeo-tech"}</option>
            </select>
          </label>
          <label>
            {"Value (Cr)"}
            <input type={"number"} name={"cost"} min={"0"} max={"999999"} />
          </label>
          <label>
            {"Attack skill "}
            <select name={"skill"} required></select>
          </label>
          {"\n        "}
          <label>
            {"Range "}
            <input name={"range"} maxLength={50} placeholder={"Near"} />
          </label>
          {"\n        "}
          <label className={"full"}>
            {"Effect in play"}
            <textarea
              name={"description"}
              maxLength={4000}
              rows={2}
              defaultValue={""}
            ></textarea>
          </label>
          {"\n        "}
          <label>
            {"Traits"}
            <input name={"tags"} maxLength={300} placeholder={"Burst, Smart"} />
          </label>
          {"\n        "}
          <label>
            {"Requirement"}
            <input
              name={"requirement"}
              maxLength={4000}
              placeholder={"Optional"}
            />
          </label>
          {"\n        "}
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
          {"\n        "}
          <label>
            {"Pierce "}
            <input
              name={"pierce"}
              type={"number"}
              min={"0"}
              max={"20"}
              required
            />
          </label>
          {"\n      "}
        </div>
        {"\n      "}
        <div className={"weapon-art-editor"}>
          {"\n        "}
          <div className={"weapon-artwork"}>
            <span aria-hidden={"true"}>{"◇"}</span>
            <img
              id={"weapon-preview"}
              alt={"Weapon artwork preview"}
              referrerPolicy={"no-referrer"}
              hidden
            />
          </div>
          {"\n        "}
          <div>
            {"\n          "}
            <label>
              {"Artwork URL or Foundry path "}
              <input
                name={"imageURL"}
                type={"text"}
                inputMode={"url"}
                maxLength={8192}
                placeholder={"https://…/weapon.webp"}
                spellCheck={"false"}
              />
            </label>
            {"\n          "}
            <div className={"weapon-dialog-actions"}>
              {"\n            "}
              <button
                type={"button"}
                className={"button small"}
                id={"weapon-pick-file"}
              >
                {"Choose image file"}
              </button>
              {"\n            "}
              <button
                type={"button"}
                className={"button small"}
                id={"weapon-clear-art"}
              >
                {"Clear artwork"}
              </button>
              {"\n          "}
            </div>
            {"\n          "}
            <input
              type={"file"}
              id={"weapon-image-file"}
              accept={
                "image/png,image/jpeg,image/webp,image/avif,image/gif,image/bmp"
              }
              hidden
            />
            {"\n          "}
            <p className={"hint"} id={"weapon-art-status"} role={"status"}></p>
            {"\n        "}
          </div>
          {"\n      "}
        </div>
        {"\n      "}
        <div className={"weapon-save-actions"}>
          {"\n        "}
          <button
            className={"button small danger"}
            type={"button"}
            id={"weapon-delete"}
            hidden
          >
            {"Remove weapon"}
          </button>
          {"\n        "}
          <button
            className={"button primary"}
            type={"submit"}
            id={"weapon-save"}
          >
            {"Save weapon"}
          </button>
          {"\n      "}
        </div>
        {"\n    "}
      </form>
      {"\n  "}
    </dialog>
  );
}
