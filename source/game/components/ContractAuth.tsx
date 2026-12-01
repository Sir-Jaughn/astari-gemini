export default function ContractAuth() {
  return (
    <dialog id={"contract-auth"}>
      <form id={"contract-auth-form"}>
        <div className={"contract-section-head"}>
          <h2>{"Admin"}</h2>
          <button id={"contract-auth-close"} type={"button"}>
            {"Cancel"}
          </button>
        </div>
        <p id={"contract-auth-desc"}></p>
        <label>
          {"Admin passphrase"}
          <input
            name={"password"}
            type={"password"}
            minLength={10}
            required
            autoComplete={"current-password"}
          />
        </label>
        <p id={"contract-auth-status"} role={"status"}></p>
        <button
          type={"submit"}
          className={"button primary"}
          id={"contract-auth-submit"}
        >
          {"Unlock"}
        </button>
      </form>
    </dialog>
  );
}
