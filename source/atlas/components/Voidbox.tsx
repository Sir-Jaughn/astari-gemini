export default function Voidbox() {
  return (
    <details className={"key"} id={"voidbox"}>
      <summary>{"Vodyani space access code"}</summary>
      <form id={"vunlock"}>
        <label hidden htmlFor={"vphrase"}>
          {"Vodyani code"}
        </label>
        <input
          id={"vphrase"}
          type={"password"}
          required
          placeholder={"Enter Vodyani code"}
        />
        <button>{"Unlock"}</button>
      </form>
      <div id={"vnotice"} className={"notice"} role={"status"}></div>
    </details>
  );
}
