export default function StatDialog() {
  return (
    <dialog id={"stat-dialog"} aria-labelledby={"stat-title"}>
      {"\n    "}
      <form id={"stat-form"}>
        {"\n      "}
        <div className={"dialog-head"}>
          <h2 id={"stat-title"}>{"Edit Stats"}</h2>
          <button className={"button small"} id={"stat-cancel"} type={"button"}>
            {"Cancel"}
          </button>
        </div>
        {"\n      "}
        <p className={"hint"}>
          {
            "Leave a maximum blank for class-based values. A blank current value keeps the existing value and adds any increase in its maximum."
          }
        </p>
        {"\n      "}
        <div id={"stat-fields"}></div>
        {"\n      "}
        <div className={"weapon-save-actions"}>
          <button className={"button primary"} type={"submit"}>
            {"Save stats"}
          </button>
        </div>
        {"\n    "}
      </form>
      {"\n  "}
    </dialog>
  );
}
