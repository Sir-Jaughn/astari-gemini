export default function SearchDialog() {
  return (
    <dialog id={"search-dialog"} aria-labelledby={"search-title"}>
      {"\n    "}
      <div className={"dialog-head"}>
        <h2 id={"search-title"}>{"Search the campaign"}</h2>
        <button id={"search-close"} className={"button small"} type={"button"}>
          {"Close"}
        </button>
      </div>
      {"\n    "}
      <label className={"visually-hidden"} htmlFor={"search-query"}>
        {"Search rules, equipment and abilities"}
      </label>
      {"\n    "}
      <input
        id={"search-query"}
        type={"search"}
        placeholder={"Try Regen-50, Technomancer or First Aid"}
        autoComplete={"off"}
      />
      {"\n    "}
      <p id={"search-count"} className={"hint"} role={"status"}></p>
      {"\n    "}
      <div id={"search-results"}></div>
      {"\n  "}
    </dialog>
  );
}
