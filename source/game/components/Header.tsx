export default function Header() {
  return (
    <header className={"topbar"}>
      {"\n    "}
      <div className={"top-inner"}>
        {"\n      "}
        <a className={"brand"} href={"#rulebook"}>
          {"\n        "}
          <img
            className={"ag-gemini-brand"}
            alt={""}
            src={"assets/images/a1874b92224764efb260.svg"}
          />
          {"\n        "}
          <span>
            <strong>{"Astari Gemini"}</strong>
            <small>{"D100 · v0.35.6"}</small>
          </span>
          {"\n      "}
        </a>
        {"\n      "}
        <nav className={"top-nav"} aria-label={"Tools"}>
          {"\n        "}
          <a
            href={"#rulebook"}
            data-view-link={"rulebook"}
            aria-current={"page"}
          >
            {"Rulebook"}
          </a>
          {"\n        "}
          <a href={"#dice"} data-view-link={"dice"}>
            {"Dice roller"}
          </a>
          {"\n        "}
          <a href={"#characters"} data-view-link={"characters"}>
            {"Characters"}
          </a>
          {"\n        "}
          <a href={"#shipyard"} data-view-link={"shipyard"}>
            {"Shipyard"}
          </a>
          <button
            type={"button"}
            data-open-fleet={""}
            data-legacy-services={""}
            hidden
          >
            {"Fleet services"}
          </button>
          <a href={"#bank"} data-view-link={"bank"}>
            {"Wallet & Bank"}
          </a>
          {"\n        "}
          <a href={"#shop"} data-view-link={"shop"}>
            {"Shop"}
          </a>
          <a href={"#compendium"} data-view-link={"compendium"}>
            {"Compendium"}
          </a>
          {"\n        "}
          <a href={"#atlas"} data-view-link={"atlas"}>
            {"Galaxy Atlas"}
          </a>
          <a href={"#contracts"} data-view-link={"contracts"}>
            {"Contracts"}
          </a>
          {"\n      "}
        </nav>
        <label className={"tool-switch"}>
          <span className={"visually-hidden"}>{"Open a tool"}</span>
          <select id={"mobile-tool"}>
            <option value={"rulebook"}>{"Rulebook"}</option>
            <option value={"dice"}>{"Dice roller"}</option>
            <option value={"characters"}>{"Characters"}</option>
            <option value={"shipyard"}>{"Shipyard"}</option>
            <option value={"bank"}>{"Wallet & Bank"}</option>
            <option value={"shop"}>{"Shop"}</option>
            <option value={"compendium"}>{"Compendium"}</option>
            <option value={"atlas"}>{"Galaxy Atlas"}</option>
            <option value={"contracts"}>{"Contracts"}</option>
          </select>
        </label>
        {"\n      "}
        <button
          type={"button"}
          id={"search-open"}
          aria-label={"Search rules"}
          className={"search-button"}
        >
          <span className={"glass"} aria-hidden={"true"}></span>
          {" Search rules "}
          <kbd>{"/"}</kbd>
        </button>
        {"\n    "}
      </div>
      {"\n  "}
    </header>
  );
}
