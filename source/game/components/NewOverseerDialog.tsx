export default function NewOverseerDialog() {
  return (
    <dialog
      className={"ag-fleet"}
      id={"new-overseer-dialog"}
      aria-labelledby={"new-overseer-title"}
    >
      <form id={"new-overseer-form"}>
        <h2 id={"new-overseer-title"}>{"New Overseer"}</h2>
        <label>
          {"Character name "}
          <input
            name={"pcName"}
            defaultValue={"New Overseer"}
            maxLength={90}
            required
          />
        </label>
        {"\n"}
        <p>
          {
            "Coordinate surveillance, device access and guidance from the ship. Choose the Operator or AI sheet for this character."
          }
        </p>
        <label>
          {"Overseer type "}
          <select name={"pcType"}>
            <option value={"crew"}>{"Operator · Vitality and Focus"}</option>
            <option value={"ai"}>{"AI · Integrity and Bandwidth"}</option>
          </select>
        </label>
        <label>
          {"Body or form "}
          <input
            name={"pcForm"}
            list={"ag-new-forms"}
            placeholder={"Choose or enter a form"}
            maxLength={70}
          />
        </label>
        {"\n"}
        <datalist id={"ag-new-forms"}>
          <option>{"Person"}</option>
          <option>{"AI"}</option>
          <option>{"Robot"}</option>
          <option>{"Android"}</option>
          <option>{"Cyborg"}</option>
        </datalist>
        {"\n"}
        <p>{"Any character form can use either sheet."}</p>
        <button type={"submit"}>{"Create Overseer"}</button>
        <button type={"button"} id={"cancel-overseer"}>
          {"← Back to characters"}
        </button>
      </form>
    </dialog>
  );
}
