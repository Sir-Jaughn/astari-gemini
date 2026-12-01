export default function ShopView() {
  return (
    <section
      className={"tool-view"}
      id={"shop-view"}
      aria-labelledby={"store-title"}
      hidden
    >
      <div className={"tool-heading"}>
        <div>
          <p className="eyebrow">SUPPLY EXCHANGE</p>
          <h1 id={"store-title"}>{"Equipment shop"}</h1>
          <p className="page-description">
            Find the right tools for your next deployment.
          </p>
          <p id={"store-account"}></p>
        </div>
        <a href={"#bank"} className={"button"}>
          {"Wallet & Bank"}
        </a>
      </div>
      <div className={"ag-library"}>
        <aside className={"ag-collections"}>
          <h2>{"Collections"}</h2>
          <nav id={"store-shelves"} aria-label={"Shop collections"}></nav>
        </aside>
        <div className={"ag-results"}>
          <div className={"compendium-tools input-grid"}>
            <label>
              {"Search inventory"}
              <input
                id={"store-search"}
                type={"search"}
                placeholder={"Item name or purpose"}
              />
            </label>
            <label>
              {"Department"}
              <select id={"store-dept"}></select>
            </label>
            <label>
              {"Grade"}
              <select id={"store-grade"}>
                <option value={""}>{"Stock grade"}</option>
                <option>{"Crude"}</option>
                <option>{"Regular"}</option>
                <option>{"Rare"}</option>
                <option>{"Industrial"}</option>
                <option>{"Military"}</option>
              </select>
            </label>
            <label>
              {"Purchase with"}
              <select id={"shop-payment"}>
                <option value={"cash"}>{"Wallet"}</option>
                <option value={"card"}>{"Bank card"}</option>
              </select>
            </label>
          </div>
          <p id={"shop-status"} role={"status"}></p>
          <p id={"store-count"}></p>
          <div id={"store-items"} className={"compendium-grid"}></div>
          <div className={"ag-pages"}>
            <button type={"button"} id={"store-prev"}>
              {"Previous"}
            </button>
            <span id={"store-page"}></span>
            <button type={"button"} id={"store-more"}>
              {"Next"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
