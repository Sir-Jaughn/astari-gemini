export default function Keybox() {
  return (
    <details className={"key"} id={"keybox"}>
      <summary>{"Antari space access code"}</summary>
      <form id={"unlock"}>
        <label hidden htmlFor={"phrase"}>
          {"Route key"}
        </label>
        <input
          id={"phrase"}
          type={"password"}
          placeholder={"Enter Antari code"}
          required
        />
        <button>{"Unlock"}</button>
      </form>
      <div id={"notice"} className={"notice"} role={"status"}></div>
    </details>
  );
}
